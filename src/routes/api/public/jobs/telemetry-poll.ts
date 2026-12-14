import { createFileRoute } from "@tanstack/react-router";
import { authenticateCronRequest } from "@/lib/import-cron-auth.server";

// Every 15 minutes: read each linked inverter, store it and update alerts.
export const Route = createFileRoute("/api/public/jobs/telemetry-poll")({
  server: {
    handlers: {
      POST: async ({ request }) => {
        const authFailure = await authenticateCronRequest(request);
        if (authFailure) return authFailure;
        const { pollAll } = await import("@/lib/telemetry/poll.server");
        return Response.json(await pollAll());
      },
    },
  },
});
