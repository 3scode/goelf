import { withApi, ok, getUser, parseJson, ApiError } from "@/lib/api/with-api";
import { supabaseAdmin } from "@/lib/supabase";
import { calcQuote, type QuoteBody } from "@/lib/quote";

type CreateBookingBody = QuoteBody & {
  pickup_time?: string | null;
  passenger_qty?: number;
  payment_method?: "online" | "cash";
};

const PACKAGES = new Set(["all_in", "non_all_in"]);

export const POST = withApi(async (req) => {
  const userId = await getUser(req);
  const body = await parseJson<CreateBookingBody>(req);

  if (!PACKAGES.has(body.package)) throw new ApiError("VALIDATION_ERROR", "package harus all_in / non_all_in");
  const points = body.points;
  if (!Array.isArray(points) || points.length < 2 || points.length > 6) {
    throw new ApiError("VALIDATION_ERROR", "Rute minimal 2 titik, maksimal 6 titik");
  }
  for (const p of points) {
    if (typeof p.lat !== "number" || typeof p.lng !== "number" || !Number.isFinite(p.lat) || !Number.isFinite(p.lng)) {
      throw new ApiError("VALIDATION_ERROR", "Koordinat titik tidak valid");
    }
  }
  const qty = body.passenger_qty ?? 1;
  if (qty < 1 || qty > 19) throw new ApiError("VALIDATION_ERROR", "Jumlah penumpang 1..19");
  if (body.pickup_time && Number.isNaN(Date.parse(body.pickup_time))) {
    throw new ApiError("VALIDATION_ERROR", "pickup_time tidak valid");
  }

  // Harga dari server — jangan trust client (AC T-06)
  const quote = await calcQuote(points, body.package);
  const b = quote.breakdown;

  const { data: booking, error } = await supabaseAdmin()
    .from("bookings")
    .insert({
      user_id: userId,
      package: body.package,
      subtotal: b.subtotal,
      fee_amount: b.fee_amount,
      grand_total: b.grand_total,
      total_km: quote.total_km,
      route: { points: points.map((p) => ({ lat: p.lat, lng: p.lng, title: p.title ?? "" })), distance_km: quote.total_km },
      pickup_time: body.pickup_time ?? null,
      passenger_qty: qty,
      payment_method: body.payment_method === "online" ? "mayar_qris" : "cash",
      status: "pending",
      payment_status: "unpaid",
    })
    .select("id")
    .single();
  if (error || !booking) throw new ApiError("INTERNAL_ERROR", "Gagal menyimpan booking");

  await supabaseAdmin().from("booking_points").insert(
    points.map((p, i) => ({ booking_id: booking.id, index: i, title: p.title ?? `Titik ${i + 1}`, lat: p.lat, lng: p.lng })),
  );

  return ok({ id: booking.id, ...quote }, { status: "pending" });
});