import { withApi, ok } from "@/lib/api/with-api";

export const GET = withApi(async () =>
  ok({
    status: "ok",
    service: "goelf-api",
    time: new Date().toISOString(),
  }),
);