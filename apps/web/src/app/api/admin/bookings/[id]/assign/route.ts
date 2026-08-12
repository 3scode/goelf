import { withApi, ok, requireAdmin, parseJson, ApiError } from "@/lib/api/with-api";
import { supabaseAdmin } from "@/lib/supabase";

type AssignBody = { driver_id: string | null; reason?: string };

const ACTIVE_STATUSES = ["assigned", "dp_paid", "paid", "active"];
const CONFLICT_WINDOW_H = 3; // bentrok bila pickup_time dalam ±3 jam

export const PATCH = withApi(async (req, { params }) => {
  await requireAdmin(req);
  const { id } = await params;

  const body = await parseJson<AssignBody>(req);
  const { data: booking } = await supabaseAdmin()
    .from("bookings")
    .select("id,status,pickup_time")
    .eq("id", id)
    .single();
  if (!booking) throw new ApiError("NOT_FOUND", "Booking tidak ditemukan");

  // Unassign: kosongkan driver, kembali ke antrian
  if (!body.driver_id) {
    await supabaseAdmin()
      .from("bookings")
      .update({ driver_id: null, status: "pending" })
      .eq("id", id);
    return ok({ id, driver_id: null, status: "pending" });
  }

  const { data: driver } = await supabaseAdmin()
    .from("drivers")
    .select("id,status")
    .eq("id", body.driver_id)
    .single();
  if (!driver) throw new ApiError("NOT_FOUND", "Driver tidak ditemukan");
  if (driver.status !== "active") {
    throw new ApiError("DEPOSIT_LOCKED", "Driver locked/inactive — topup dulu atau pilih driver lain");
  }

  // Validasi bentrok jadwal (AC T-06 / T-19)
  if (booking.pickup_time) {
    const t = new Date(booking.pickup_time);
    const from = new Date(t.getTime() - CONFLICT_WINDOW_H * 3600_000).toISOString();
    const to = new Date(t.getTime() + CONFLICT_WINDOW_H * 3600_000).toISOString();
    const { data: clash } = await supabaseAdmin()
      .from("bookings")
      .select("id")
      .eq("driver_id", body.driver_id)
      .in("status", ACTIVE_STATUSES)
      .gte("pickup_time", from)
      .lte("pickup_time", to)
      .limit(1);
    if (clash?.length) {
      throw new ApiError("VALIDATION_ERROR", "Driver sudah punya task di jam itu (±3 jam)");
    }
  }

  const { data, error } = await supabaseAdmin()
    .from("bookings")
    .update({ driver_id: body.driver_id, status: "assigned" })
    .eq("id", id)
    .select("id,status,driver_id")
    .single();
  if (error) throw new ApiError("INTERNAL_ERROR", "Gagal assign driver");
  return ok(data);
});