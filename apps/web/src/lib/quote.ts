import { supabaseAdmin } from "@/lib/supabase";
import { routeDistanceKm, routeHash, type GeoPoint } from "@/lib/maps";
import { ApiError } from "@/lib/api/with-api";

export type Tariff = {
  id: string;
  name: string;
  base_rate: number;
  rate_per_km: number;
  fee_percent: number;
  solar_km_rate: number;
  is_active: boolean;
};

export type QuoteBody = {
  package: "all_in" | "non_all_in";
  points: (GeoPoint & { title?: string })[];
};

const CACHE_TTL_MS = 24 * 60 * 60 * 1000; // quote_cache 24 jam (TECH-SPEC)

export async function getActiveTariff(): Promise<Tariff> {
  const { data, error } = await supabaseAdmin()
    .from("tariffs")
    .select("*")
    .eq("is_active", true)
    .limit(1);
  if (error || !data?.[0]) throw new ApiError("INTERNAL_ERROR", "Tarif aktif tidak ditemukan");
  const t = data[0];
  return {
    id: t.id,
    name: t.name,
    base_rate: Number(t.base_rate),
    rate_per_km: Number(t.rate_per_km),
    fee_percent: Number(t.fee_percent),
    solar_km_rate: Number(t.solar_km_rate),
    is_active: t.is_active,
  };
}

async function getDistanceKm(points: GeoPoint[]): Promise<{ distanceKm: number; source: "maps" | "fallback" | "cache" }> {
  const hash = routeHash(points);
  const { data } = await supabaseAdmin().from("quote_cache").select("*").eq("route_hash", hash).single();
  if (data && Date.now() - new Date(data.created_at).getTime() < CACHE_TTL_MS) {
    return { distanceKm: Number(data.total_km), source: "cache" };
  }
  const { distanceKm, source } = await routeDistanceKm(points);
  if (source === "maps") {
    await supabaseAdmin().from("quote_cache").upsert({ route_hash: hash, total_km: distanceKm }, { onConflict: "route_hash" });
  }
  return { distanceKm, source };
}

/** Kalkulasi harga server: subtotal = base + km×rate + fuel(all-in) → fee% → grand (TECH-SPEC BAG 4). */
export async function calcQuote(points: GeoPoint[], pkg: "all_in" | "non_all_in") {
  const tariff = await getActiveTariff();
  const { distanceKm } = await getDistanceKm(points);

  const fuel = pkg === "all_in" ? distanceKm * tariff.solar_km_rate : 0;
  const subtotal = tariff.base_rate + distanceKm * tariff.rate_per_km + fuel;
  const feeAmount = (subtotal * tariff.fee_percent) / 100;
  const grandTotal = subtotal + feeAmount;

  return {
    tariff_id: tariff.id,
    tariff_name: tariff.name,
    package: pkg,
    total_km: distanceKm,
    breakdown: {
      base: tariff.base_rate,
      distance: distanceKm * tariff.rate_per_km,
      fuel,
      subtotal,
      fee_percent: tariff.fee_percent,
      fee_amount: feeAmount,
      grand_total: grandTotal,
    } as const,
  };
}