import { createFileRoute } from "@tanstack/react-router";
import { z } from "zod/v4";

import { NewPurchase, PurchaseFilter, PurchaseList } from "@/lib/api-schemas/finance";
import { apiGet, apiHandlers, apiPost } from "@/lib/api-route";
import { buildPurchases, purchaseAction } from "@/lib/finance/mobile";
import {
  actorFromRequest,
  loadFinance,
  mutateFinance,
  todayInBrazil,
} from "@/lib/finance/mobile.server";

export const Route = createFileRoute("/api/public/finance/purchases")({
  server: {
    handlers: apiHandlers(
      apiGet({
        name: "listPurchases",
        input: PurchaseFilter,
        output: PurchaseList,
        handler: async ({ input, supabase }) => {
          const { state, revision } = await loadFinance(supabase);
          return buildPurchases(state, input, revision);
        },
      }),
      apiPost({
        name: "createPurchase",
        input: NewPurchase,
        output: z.object({ planId: z.string(), revision: z.number().int() }),
        handler: async ({ input, supabase, userId, request }) => {
          const today = todayInBrazil();
          const { action, revision } = await mutateFinance(
            supabase,
            actorFromRequest(request, userId),
            (state) => purchaseAction(state, input, today),
          );
          return { planId: action.plan.id, revision };
        },
      }),
    ),
  },
});
