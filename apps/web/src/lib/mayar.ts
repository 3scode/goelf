import { ApiError, verifyHmac } from "@/lib/api/with-api";

// Mayar API v2 (docs.mayar.id/api-reference-v2) — base: sandbox https://api.mayar.club/hl/v2
const BASE_URL = process.env.MAYAR_BASE_URL ?? "https://api.mayar.club/hl/v2";

export type MayarWebhookPayload = {
  event?: string;
  data?: {
    id?: string;
    transactionId?: string;
    status?: string;
    transactionStatus?: string;
    amount?: number;
  };
};

/** Buat payment request Mayar → { transactionId, link }. */
export async function createMayarPayment(params: {
  name: string;
  amount: number;
  email?: string;
  mobile?: string;
  description?: string;
  expiredAt?: string;
}) {
  const token = process.env.MAYAR_API_TOKEN;
  if (!token) throw new ApiError("PAYMENT_FAILED", "MAYAR_API_TOKEN belum diset", 500);

  const res = await fetch(`${BASE_URL}/payments/create`, {
    method: "POST",
    headers: { Authorization: `Bearer ${token}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      name: params.name,
      amount: Math.round(params.amount),
      email: params.email ?? null,
      mobile: params.mobile ?? null,
      description: params.description ?? "",
      expiredAt: params.expiredAt ?? new Date(Date.now() + 24 * 60 * 60 * 1000).toISOString(),
    }),
  });
  const json = (await res.json().catch(() => null)) as { statusCode?: number; messages?: string; data?: { id?: string; transactionId?: string; link?: string } } | null;

  if (!res.ok || json?.statusCode !== 200 || !json.data?.transactionId || !json.data.link) {
    console.error("[mayar] create gagal", { status: res.status, json });
    throw new ApiError("PAYMENT_FAILED", json?.messages ?? "Gagal membuat transaksi Mayar");
  }
  return { transactionId: json.data.transactionId, link: json.data.link };
}

/** Verifikasi signature webhook (HMAC-SHA256 raw body). */
export function verifyMayarWebhook(rawBody: string, signature: string | null): boolean {
  const secret = process.env.MAYAR_WEBHOOK_SECRET;
  if (!secret || !signature) return false;
  return verifyHmac(secret, rawBody, signature);
}

export function isPaidEvent(payload: MayarWebhookPayload): boolean {
  const status = (payload.data?.transactionStatus ?? payload.data?.status ?? "").toLowerCase();
  return (payload.event === "payment.received" || payload.event === "payment.success") && status === "paid";
}