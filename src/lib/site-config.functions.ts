import { createServerFn } from "@tanstack/react-start";
import { supabaseAdmin } from "@/integrations/supabase/client.server";

const ADMIN_PASSWORD = "magadmin";

export const fetchSiteConfig = createServerFn({ method: "GET" }).handler(async () => {
  const { data, error } = await supabaseAdmin
    .from("site_config")
    .select("data")
    .eq("id", 1)
    .maybeSingle();
  if (error) throw new Error(error.message);
  return (data?.data as unknown) ?? null;
});

export const saveSiteConfigFn = createServerFn({ method: "POST" })
  .inputValidator((input: { password: string; config: unknown }) => input)
  .handler(async ({ data }) => {
    if (data.password !== ADMIN_PASSWORD) {
      throw new Error("Unauthorized");
    }
    const { error } = await supabaseAdmin
      .from("site_config")
      .upsert({ id: 1, data: data.config as never, updated_at: new Date().toISOString() });
    if (error) throw new Error(error.message);
    return { ok: true };
  });