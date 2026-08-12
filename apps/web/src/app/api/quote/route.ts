import { withApi, ok, getUser, parseJson, ApiError } from "@/lib/api/with-api";
import { calcQuote, type QuoteBody } from "@/lib/quote";

const PACKAGES = new Set(["all_in", "non_all_in"]);

export const POST = withApi(async (req) => {
  await getUser(req); // wajib login (TECH-SPEC: auth customer)
  const body = await parseJson<QuoteBody>(req);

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

  const quote = await calcQuote(points, body.package);
  return ok(quote, { source: "quote" });
});