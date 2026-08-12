import { withApi, ok, fail, requireAdmin, parseJson, ApiError } from "@/lib/api/with-api";
import { supabaseAdmin } from "@/lib/supabase";

type CreateDriverBody = {
  full_name: string;
  phone: string;
  plate: string;
  capacity: number;
  password: string;
};

export const POST = withApi(async (req) => {
  await requireAdmin(req);
  const body = await parseJson<CreateDriverBody>(req);

  if (!body.full_name?.trim() || !body.phone?.trim() || !body.plate?.trim()) {
    throw new ApiError("VALIDATION_ERROR", "nama, phone, plate wajib diisi");
  }
  if (body.capacity < 9 || body.capacity > 19) throw new ApiError("VALIDATION_ERROR", "kapasitas 9..19");
  if ((body.password ?? "").length < 8) throw new ApiError("VALIDATION_ERROR", "password minimal 8 karakter");

  // Login driver = phone + password (T-14); akun auth pakai email dummy ber-prefix phone
  const { data: authUser, error: authErr } = await supabaseAdmin().auth.admin.createUser({
    email: `${body.phone}@goelf.local`,
    password: body.password,
    email_confirm: true,
    user_metadata: { full_name: body.full_name },
  });
  if (authErr) {
    // 409 dari auth = sudah terdaftar
    return fail("VALIDATION_ERROR", "Nomor HP sudah terdaftar", 409);
  }

  const { error: profErr } = await supabaseAdmin().from("profiles").insert({
    id: authUser.user.id,
    full_name: body.full_name,
    role: "driver",
  });
  const { error: vehErr } = await supabaseAdmin().from("vehicles").insert({
    plate: body.plate,
    capacity: body.capacity,
  });
  const { error: drvErr } = await supabaseAdmin().from("drivers").insert({
    id: authUser.user.id,
    phone: body.phone,
    vehicle_plate: body.plate,
    deposit_balance: 0,
    status: "active",
  });
  if (profErr || vehErr || drvErr) {
    console.error("[admin/drivers] partial insert", { profErr, vehErr, drvErr });
    throw new ApiError("INTERNAL_ERROR", "Gagal membuat driver (periksa plat unik / kembalikan state)");
  }

  return ok({ id: authUser.user.id, full_name: body.full_name, phone: body.phone, plate: body.plate });
});