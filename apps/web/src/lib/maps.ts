import { createHash } from "node:crypto";

export type GeoPoint = { lat: number; lng: number };

const API = "https://maps.googleapis.com/maps/api/distancematrix/json";
const RETRY_DELAYS = [500, 2000]; // 3 percobaan total, backoff 500ms → 2s (TECH-SPEC)

/** Jarak dalam km antar dua titik (haversine, Bumi ~6371km). */
export function haversineKm(a: GeoPoint, b: GeoPoint): number {
  const R = 6371;
  const dLat = ((b.lat - a.lat) * Math.PI) / 180;
  const dLng = ((b.lng - a.lng) * Math.PI) / 180;
  const s =
    Math.sin(dLat / 2) ** 2 +
    Math.cos((a.lat * Math.PI) / 180) * Math.cos((b.lat * Math.PI) / 180) * Math.sin(dLng / 2) ** 2;
  return 2 * R * Math.asin(Math.sqrt(s));
}

/** Total jarak rute (km) via Distance Matrix. Retry 3x, fallback haversine×1.4. */
export async function routeDistanceKm(points: GeoPoint[]): Promise<{ distanceKm: number; source: "maps" | "fallback" }> {
  const fallback = () => {
    let km = 0;
    for (let i = 1; i < points.length; i++) km += haversineKm(points[i - 1], points[i]);
    return { distanceKm: km * 1.4, source: "fallback" as const };
  };

  const key = process.env.GOOGLE_MAPS_SERVER_KEY;
  if (!key || points.length < 2) return fallback();

  const origin = points.slice(0, -1).map((p) => `${p.lat},${p.lng}`).join("|");
  const dest = points.slice(1).map((p) => `${p.lat},${p.lng}`).join("|");
  const url = `${API}?origins=${encodeURIComponent(origin)}&destinations=${encodeURIComponent(dest)}&key=${key}`;

  for (let attempt = 0; attempt <= RETRY_DELAYS.length; attempt++) {
    try {
      const res = await fetch(url, { next: { revalidate: 0 }, signal: AbortSignal.timeout(10_000) });
      if (!res.ok) throw new Error(`Distance Matrix HTTP ${res.status}`);
      const json = (await res.json()) as {
        status: string;
        rows: { elements: { status: string; distance?: { value: number } }[] }[];
      };
      if (json.status !== "OK") throw new Error(`Distance Matrix ${json.status}`);

      let meters = 0;
      let okSegments = 0;
      for (const row of json.rows) {
        for (const el of row.elements) {
          if (el.status === "OK" && el.distance) {
            meters += el.distance.value;
            okSegments++;
          }
        }
      }
      if (okSegments < points.length - 1) throw new Error("Distance Matrix segment gagal");
      return { distanceKm: Math.round((meters / 1000) * 10) / 10, source: "maps" };
    } catch (err) {
      if (attempt === RETRY_DELAYS.length) {
        console.error("[maps] Distance Matrix gagal, fallback haversine×1.4", err);
        return fallback();
      }
      await new Promise((r) => setTimeout(r, RETRY_DELAYS[attempt]));
    }
  }
  return fallback();
}

export function routeHash(points: GeoPoint[]): string {
  return createHash("md5").update(JSON.stringify(points.map((p) => [p.lat, p.lng]))).digest("hex");
}