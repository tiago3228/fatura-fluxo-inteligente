import { createFileRoute } from "@tanstack/react-router";
import { z } from "zod/v4";

import { Month, Overview } from "@/lib/api-schemas/finance";
import { apiGet, apiHandlers } from "@/lib/api-route";
import { buildOverview } from "@/lib/finance/mobile";
import { loadFinance } from "@/lib/finance/mobile.server";

export const Route = createFileRoute("/api/public/finance/overview")({
  server: {
    handlers: apiHandlers(
      apiGet({
        name: "getOverview",
        input: z.object({ month: Month.optional() }),
        output: Overview,
        handler: async ({ input, supabase }) => {
          const { state, revision } = await loadFinance(supabase);
          return buildOverview(state, input.month, revision);
        },
      }),
    ),
  },
});
