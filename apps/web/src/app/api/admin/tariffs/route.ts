import { withApi, ok, requireAdmin, parseJson, ApiError } from "@/lib/api/with-api";
import { supabaseAdmin } from "@/lib/supabase";

type TariffPatch = {
  name?: string;
  base_rate?: number;
  rate_per_km?: number;
  fee_percent?: number;
  solar_km_rate?: number;
};

export const GET = withApi(async (req) => {
  await requireAdmin(req);
  const { data } = await supabaseAdmin().from("tariffs").select("*").order("updated_at", { ascending: false }).limit(50);
  return ok(data, { active: data?.find((t) => t.is_active) ?? null });
});

// Simpan tarif baru nonaktifkan lama; berlaku untuk booking baru (TECH-SPEC BAG 4)
export const PATCH = withApi(async (req) => {
  await requireAdmin(req);
  const body = await parseJson<TariffPatch>(req);
  if (!body.name?.trim()) throw new ApiError("VALIDATION_ERROR", "name wajib diisi");
  if (typeof body.base_rate !== "number" || body.base_rate <= 0) throw new ApiError("VALIDATION_ERROR", "base_rate harus > 0");
  if (typeof body.rate_per_km !== "number" || body.rate_per_km <= 0) throw new ApiError("VALIDATION_ERROR", "rate_per_km harus > 0");
  if (typeof body.fee_percent !== "number" || body.fee_percent < 0 || body.fee_percent > 100) {
    throw new ApiError("VALIDATION_ERROR", "fee_percent 0..100");
  }

  await supabaseAdmin().from("tariffs").update({ is_active: false }).eq("is_active", true);

  const { data, error } = await supabaseAdmin()
    .from("tariffs")
    .insert({
      name: body.name,
      base_rate: body.base_rate,
      rate_per_km: body.rate_per_km,
      fee_percent: body.fee_percent,
      solar_km_rate: body.solar_km_rate ?? 0,
      is_active: true,
    })
    .select("*")
    .single();
  if (error) throw new ApiError("INTERNAL_ERROR", "Gagal menyimpan tarif");
  return ok(data);
});