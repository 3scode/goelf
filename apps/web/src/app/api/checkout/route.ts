import { withApi, ok, getUser, parseJson, ApiError } from "@/lib/api/with-api";
import { supabaseAdmin } from "@/lib/supabase";
import { createMayarPayment } from "@/lib/mayar";

type CheckoutBody = { booking_id: string; type: "dp" | "full" };

const DP_RATE = 0.3; // DP minimal 30% (TECH-SPEC BAG 4)
const round2 = (n: number) => Math.round(n * 100) / 100;

export const POST = withApi(async (req) => {
  const userId = await getUser(req);
  const body = await parseJson<CheckoutBody>(req);
  if (body.type !== "dp" && body.type !== "full") throw new ApiError("VALIDATION_ERROR", "type harus dp / full");

  const { data: booking, error } = await supabaseAdmin()
    .from("bookings")
    .select("id,user_id,grand_total,status,payment_status,payment_method")
    .eq("id", body.booking_id)
    .single();
  if (error || !booking) throw new ApiError("NOT_FOUND", "Booking tidak ditemukan");
  if (booking.user_id !== userId) throw new ApiError("FORBIDDEN", "Bukan booking milik Anda");
  if (booking.payment_method === "cash") throw new ApiError("VALIDATION_ERROR", "Booking cash tidak perlu checkout");
  if (booking.payment_status !== "unpaid") throw new ApiError("VALIDATION_ERROR", "Booking sudah dibayar");

  const amount = round2(body.type === "dp" ? booking.grand_total * DP_RATE : booking.grand_total);

  const mayar = await createMayarPayment({
    name: `GoElf — ${body.type === "dp" ? "Uang Muka" : "Pelunasan"} Booking`,
    amount,
    email: undefined,
    mobile: undefined,
    description: "Sewa elf rombongan GoElf",
  });

  // mayar_ref UNIQUE → idempotent terhadap duplikat POST dari client
  const { data: payment, error: payErr } = await supabaseAdmin()
    .from("payments")
    .insert({
      booking_id: booking.id,
      amount,
      method: "mayar_qris",
      status: "pending",
      mayar_ref: mayar.transactionId,
    })
    .select("id")
    .single();
  if (payErr) throw new ApiError("PAYMENT_FAILED", "Gagal menyimpan transaksi pembayaran");

  return ok({ payment_id: payment.id, payment_url: mayar.link, amount, type: body.type });
});