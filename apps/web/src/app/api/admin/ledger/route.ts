import { withApi, ok, requireAdmin, ApiError } from "@/lib/api/with-api";
import { supabaseAdmin } from "@/lib/supabase";

const round2 = (n: number) => Math.round(n * 100) / 100;

function csvEscape(v: unknown): string {
  const s = String(v ?? "");
  return /[",\n]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
}

export const GET = withApi(async (req) => {
  await requireAdmin(req);
  const url = new URL(req.url);
  const from = url.searchParams.get("from") ?? undefined;
  const to = url.searchParams.get("to") ?? undefined;
  const page = Math.max(1, Number(url.searchParams.get("page") ?? 1) || 1);
  const limit = Math.min(100, Math.max(1, Number(url.searchParams.get("limit") ?? 20) || 20));
  const wantCsv = url.searchParams.get("format") === "csv";

  // KPI: omset & fee dari booking completed; payout cash; total topup (T-22)
  const [completed, cashPayments, topups] = await Promise.all([
    supabaseAdmin().from("bookings").select("grand_total,fee_amount").eq("status", "completed"),
    supabaseAdmin().from("payments").select("amount").eq("method", "cash").eq("status", "success"),
    supabaseAdmin().from("deposit_logs").select("delta").eq("reason", "topup"),
  ]);
  const kpi = {
    omset: round2(completed.data?.reduce((s, b) => s + Number(b.grand_total), 0) ?? 0),
    fee_terkumpul: round2(completed.data?.reduce((s, b) => s + Number(b.fee_amount), 0) ?? 0),
    payout_cash: round2(cashPayments.data?.reduce((s, p) => s + Number(p.amount), 0) ?? 0),
    total_topup: round2(topups.data?.reduce((s, d) => s + Number(d.delta), 0) ?? 0),
  };

  let q = supabaseAdmin()
    .from("payments")
    .select("id,booking_id,amount,method,status,created_at,bookings(grand_total,fee_amount,status,created_at,profiles(full_name))")
    .order("created_at", { ascending: false });
  if (from) q = q.gte("created_at", from);
  if (to) q = q.lte("created_at", to);

  if (wantCsv) {
    const { data } = await q;
    const header = "tanggal,booking_id,metode,status,amount,grand_total,fee,status_booking,nama_customer";
    const rows = (data ?? []).map((p) => {
      // supabase-js mengetik relasi 1:1 sebagai array bila FK tak dikenal (TECH-SPEC: bookings N:1 payment)
      const bk = (Array.isArray(p.bookings) ? p.bookings[0] : p.bookings) as
        | { grand_total?: string; fee_amount?: string; status?: string; profiles?: { full_name?: string } }
        | null
        | undefined;
      return [
        p.created_at,
        p.booking_id,
        p.method,
        p.status,
        p.amount,
        bk?.grand_total ?? "",
        bk?.fee_amount ?? "",
        bk?.status ?? "",
        bk?.profiles?.full_name ?? "",
      ]
        .map(csvEscape)
        .join(",");
    });
    return new Response(`\uFEFF${header}\n${rows.join("\n")}`, {
      headers: { "Content-Type": "text/csv; charset=utf-8", "Content-Disposition": 'attachment; filename="goelf-ledger.csv"' },
    });
  }

  const { data, count, error } = await q.range((page - 1) * limit, page * limit - 1);
  if (error) throw new ApiError("INTERNAL_ERROR", "Gagal memuat ledger");
  return ok(data, { ...kpi, page, limit, total: count ?? 0, totalPages: Math.ceil((count ?? 0) / limit) });
});