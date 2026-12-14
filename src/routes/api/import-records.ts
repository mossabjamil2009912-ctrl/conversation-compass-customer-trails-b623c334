import { createFileRoute } from "@tanstack/react-router";
import { z } from "zod";

export const Route = createFileRoute("/api/import-records")({
  server: { handlers: { POST: async ({ request }) => {
    if (new URL(request.url).hostname !== "localhost") return new Response("Forbidden", { status: 403 });
    const { passwordMatches } = await import("@/lib/quote-access.server");
    if (!passwordMatches(request.headers.get("x-import-password") ?? "", process.env["DASHBOARD_PASSWORD"]))
      return new Response("Unauthorized", { status: 401 });
    const data = z.object({ table: z.enum(["catalogs", "catalog_items"]), rows: z.array(z.record(z.string(), z.unknown())).max(100) }).parse(await request.json());
    const { supabaseAdmin } = await import("@/lib/db.server");
    const { error } = await supabaseAdmin.from(data.table).upsert(data.rows as never);
    if (error) return Response.json({ error: error.message }, { status: 400 });
    return Response.json({ count: data.rows.length });
  } } },
});
