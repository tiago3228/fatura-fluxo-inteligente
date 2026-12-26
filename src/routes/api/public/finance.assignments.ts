import { createFileRoute } from "@tanstack/react-router";
import { z } from "zod/v4";

import { Assignment } from "@/lib/api-schemas/finance";
import { apiHandlers, apiPost } from "@/lib/api-route";
import { assignmentAction } from "@/lib/finance/mobile";
import { actorFromRequest, mutateFinance } from "@/lib/finance/mobile.server";

export const Route = createFileRoute("/api/public/finance/assignments")({
  server: {
    handlers: apiHandlers(
      apiPost({
        name: "assignPurchases",
        input: Assignment,
        output: z.object({ updated: z.number().int(), revision: z.number().int() }),
        handler: async ({ input, supabase, userId, request }) => {
          const { action, revision } = await mutateFinance(
            supabase,
            actorFromRequest(request, userId),
            (state) => assignmentAction(state, input),
          );
          return { updated: action.txIds.length, revision };
        },
      }),
    ),
  },
});
