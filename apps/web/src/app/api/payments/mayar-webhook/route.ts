import { withApi, ok, ApiError } from "@/lib/api/with-api";
import { supabaseAdmin } from "@/lib/supabase";
import { verifyMayarWebhook, isPaidEvent, type MayarWebhookPayload } from "@/lib/mayar";

// Webhook Mayar: verify signature → update payment → booking payment_status.
// Idempotent: update hanya payment berstatus 'pending'; duplikat tidak double-post (AC T-06).
export const POST = withApi(async (req) => {
  const rawBody = await req.text();
  const signature = req.headers.get("X-Mayar-Signature");
  if (!verifyMayarWebhook(rawBody, signature)) throw new ApiError("UNAUTHORIZED", "Signature webhook tidak valid");

  const payload = JSON.parse(rawBody) as MayarWebhookPayload;
  if (!isPaidEvent(payload)) return ok({ received: true, skipped: true }); // event lain (reminder/dll) diabaikan

  const txnId = payload.data?.transactionId ?? payload.data?.id;
  if (!txnId) throw new ApiError("VALIDATION_ERROR", "transactionId tidak ada di payload");

  // Grand total PIN dari booking, bukan dari body webhook (TECH-SPEC BAG 4)
  const { data: payment } = await supabaseAdmin()
    .from("payments")
    .select("id,booking_id,amount")
    .eq("mayar_ref", txnId)
    .single();
  if (!payment) return ok({ received: true, unknown: true });

  const { data: booking } = await supabaseAdmin()
    .from("bookings")
    .select("id,grand_total,payment_status,status")
    .eq("id", payment.booking_id)
    .single();
  if (!booking || booking.payment_status === "paid") return ok({ received: true, already: true });

  const isFull = Number(payment.amount) >= Number(booking.grand_total);

  // Idempotency: nol row terupdate bila payment sudah 'success'
  const { error } = await supabaseAdmin()
    .from("payments")
    .update({ status: "success" })
    .eq("id", payment.id)
    .eq("status", "pending");
  if (error) throw new ApiError("INTERNAL_ERROR", "Gagal update payment");

  await supabaseAdmin()
    .from("bookings")
    .update({
      payment_status: isFull ? "paid" : "dp_paid",
      status: isFull ? "paid" : booking.status === "pending" || booking.status === "assigned" ? "dp_paid" : booking.status,
    })
    .eq("id", booking.id);

  return ok({ received: true, booking_id: booking.id, dp_paid: !isFull, paid: isFull });
});