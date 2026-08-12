import { withApi, ok, requireAdmin, parseJson, ApiError } from "@/lib/api/with-api";
import { supabaseAdmin } from "@/lib/supabase";

type TopupBody = { amount: number; note?: string };

export const POST = withApi(async (req, ctx) => {
  await requireAdmin(req);
  const { id } = await ctx.params;
  const body = await parseJson<TopupBody>(req);
  if (typeof body.amount !== "number" || body.amount <= 0) throw new ApiError("VALIDATION_ERROR", "amount harus > 0");

  const { data, error } = await supabaseAdmin().rpc("topup_driver", {
    p_driver_id: id,
    p_amount: body.amount,
    p_note: body.note ?? null,
  });
  if (error) throw new ApiError("INTERNAL_ERROR", "Gagal topup");
  return ok({ driver_id: id, balance: Number(data) });
});