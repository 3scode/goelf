import { createHmac, randomUUID, timingSafeEqual } from "node:crypto";
import { NextResponse } from "next/server";
import { supabaseAdmin, supabaseAnon } from "@/lib/supabase";

export class ApiError extends Error {
  code: string;
  status: number;

  constructor(code: keyof typeof ERROR_CODES, message: string, status?: number) {
    super(message);
    this.name = "ApiError";
    this.code = code;
    this.status = status ?? ERROR_CODES[code];
  }
}

// TECH-SPEC BAGIAN 3 — Error Codes
export const ERROR_CODES = {
  VALIDATION_ERROR: 422,
  NOT_FOUND: 404,
  UNAUTHORIZED: 401,
  FORBIDDEN: 403,
  DEPOSIT_LOCKED: 409,
  ROUTE_FAILED: 502,
  PAYMENT_FAILED: 402,
  INTERNAL_ERROR: 500,
  RATE_LIMITED: 429,
} as const;

type RouteParams = { params: Promise<Record<string, string>> };
type Handler = (req: Request, ctx: RouteParams) => Promise<Response>;

export const withApi = (handler: Handler) => async (req: Request, ctx: RouteParams) => {
  const traceId = randomUUID();
  try {
    const res = await handler(req, ctx);
    res.headers.set("X-Trace-Id", traceId);
    return res;
  } catch (err) {
    if (err instanceof ApiError) {
      return fail(err.code, err.message, err.status, { traceId });
    }
    console.error("[api] unexpected", err, { traceId });
    return fail("INTERNAL_ERROR", "Terjadi kesalahan internal", 500, { traceId });
  }
};

export function ok(data: unknown, meta?: unknown) {
  return NextResponse.json({ success: true, data, error: null, meta: meta ?? null });
}

export function fail(code: string, message: string, status?: number, meta?: unknown) {
  return NextResponse.json(
    { success: false, data: null, error: { code, message }, meta: meta ?? null },
    { status: status ?? (ERROR_CODES as Record<string, number>)[code] ?? 500 },
  );
}

export async function parseJson<T>(req: Request): Promise<T> {
  try {
    return (await req.json()) as T;
  } catch {
    throw new ApiError("VALIDATION_ERROR", "Body harus berupa JSON valid");
  }
}

/** Validasi Bearer JWT (supabase auth) → user id. */
export async function getUser(req: Request): Promise<string> {
  const token = req.headers.get("Authorization")?.replace(/^Bearer\s+/i, "");
  if (!token) throw new ApiError("UNAUTHORIZED", "Missing token");
  const { data, error } = await supabaseAnon().auth.getUser(token);
  if (error || !data.user) throw new ApiError("UNAUTHORIZED", "Token invalid/expired");
  return data.user.id;
}

/** Validasi admin via DB (bukan claim JWT). */
export async function requireAdmin(req: Request): Promise<string> {
  const userId = await getUser(req);
  const { data } = await supabaseAdmin().from("profiles").select("role").eq("id", userId).single();
  if (data?.role !== "admin") throw new ApiError("FORBIDDEN", "Role tidak punya akses");
  return userId;
}

/** Mayar webhook: HMAC-SHA256 hex dari raw body. */
export function verifyHmac(secret: string, rawBody: string, signature: string): boolean {
  try {
    const expected = createHmac("sha256", secret).update(rawBody).digest();
    const received = Buffer.from(signature.replace(/^sha256=/, ""), "hex");
    return received.length === expected.length && timingSafeEqual(received, expected);
  } catch {
    return false;
  }
}