import { createFileRoute } from "@tanstack/react-router";
import { z } from "zod/v4";

import { NewPayment } from "@/lib/api-schemas/finance";
import { apiHandlers, apiPost } from "@/lib/api-route";
import { paymentAction } from "@/lib/finance/mobile";
import {
  actorFromRequest,
  mutateFinance,
  todayInBrazil,
} from "@/lib/finance/mobile.server";

export const Route = createFileRoute("/api/public/finance/payments")({
  server: {
    handlers: apiHandlers(
      apiPost({
        name: "recordPayment",
        input: NewPayment,
        output: z.object({ paymentId: z.string(), revision: z.number().int() }),
        handler: async ({ input, supabase, userId, request }) => {
          const today = todayInBrazil();
          const { action, revision } = await mutateFinance(
            supabase,
            actorFromRequest(request, userId),
            (state) => paymentAction(state, input, today),
          );
          return { paymentId: action.payment.id, revision };
        },
      }),
    ),
  },
});
