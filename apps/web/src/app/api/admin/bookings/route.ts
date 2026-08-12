import { withApi, ok, requireAdmin, ApiError } from "@/lib/api/with-api";
import { supabaseAdmin } from "@/lib/supabase";

const STATUSES = new Set(["pending", "assigned", "dp_paid", "paid", "active", "completed", "cancelled"]);

export const GET = withApi(async (req) => {
  await requireAdmin(req);
  const url = new URL(req.url);
  const status = url.searchParams.get("status") ?? null;
  if (status && !STATUSES.has(status)) throw new ApiError("VALIDATION_ERROR", "status tidak valid");

  const page = Math.max(1, Number(url.searchParams.get("page") ?? 1) || 1);
  const limit = Math.min(100, Math.max(1, Number(url.searchParams.get("limit") ?? 20) || 20));

  let q = supabaseAdmin()
    .from("bookings")
    .select("*, profiles(full_name, avatar_url), drivers(phone, vehicle_plate, status, profiles(full_name))", { count: "exact" });
  if (status) q = q.eq("status", status);
  const { data, count, error } = await q.order("created_at", { ascending: false }).range((page - 1) * limit, page * limit - 1);
  if (error) throw new ApiError("INTERNAL_ERROR", "Gagal memuat daftar booking");

  return ok(data, { page, limit, total: count ?? 0, totalPages: Math.ceil((count ?? 0) / limit) });
});