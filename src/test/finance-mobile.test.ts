import { describe, expect, it } from "vitest";

import {
  assignmentAction,
  buildOverview,
  buildPurchases,
  paymentAction,
  purchaseAction,
} from "@/lib/finance/mobile";
import { createEmptyFinanceState } from "@/lib/finance/mock";
import { applyAuditedAction } from "@/lib/finance/store";
import type { FinanceState } from "@/lib/finance/types";

const actor = { id: "u1", name: "Celular" };
const month = "2026-12";

const base = (): FinanceState => ({
  ...createEmptyFinanceState(),
  settings: { ...createEmptyFinanceState().settings, month },
  people: [
    { id: "p_arlete", name: "Arlete", limit: 0, active: true, cardIds: [] },
    { id: "p_joao", name: "João Cardoso", limit: 0, active: true, cardIds: [] },
  ],
  cards: [
    { id: "c1", name: "Itaú", issuer: "Itaú", last4: "1234", closingDay: 16, dueDay: 23, active: true },
  ],
});

describe("ações do aplicativo de celular", () => {
  it("lança R$ 100,00 em 2 vezes para a Arlete: R$ 50,00 no mês", () => {
    const state = base();
    const next = applyAuditedAction(
      state,
      purchaseAction(state, { description: "Shopee", amount: 100, installments: 2, personId: "p_arlete" }, "2026-12-25"),
      actor,
    );
    const overview = buildOverview(next, undefined, 1);
    expect(overview.people.find((p) => p.id === "p_arlete")?.total).toBe(50);
    const list = buildPurchases(next, {}, 1);
    expect(list.purchases).toHaveLength(1);
    expect(list.purchases[0]?.people).toEqual([{ personId: "p_arlete", name: "Arlete", amount: 50 }]);
    expect(next.auditLog?.length).toBe(1);
  });

  it("registra que João pagou R$ 1.000,00 da fatura dele", () => {
    let state = base();
    state = applyAuditedAction(
      state,
      purchaseAction(state, { description: "Mercado", amount: 1500, personId: "p_joao" }, "2026-12-25"),
      actor,
    );
    state = applyAuditedAction(state, paymentAction(state, { personId: "p_joao", amount: 1000 }, "2026-12-25"), actor);
    const joao = buildOverview(state, month, 2).people.find((p) => p.id === "p_joao");
    expect(joao).toMatchObject({ total: 1500, paid: 1000, remaining: 500 });
  });

  it("direciona e retira a pessoa de uma compra pendente", () => {
    let state = base();
    state = applyAuditedAction(state, purchaseAction(state, { description: "Farmácia", amount: 80 }, "2026-12-25"), actor);
    const id = buildPurchases(state, { status: "pendente" }, 1).purchases[0]!.id;
    expect(buildOverview(state, month, 1).pendingCount).toBe(1);
    state = applyAuditedAction(state, assignmentAction(state, { transactionIds: [id], personId: "p_arlete" }), actor);
    expect(buildOverview(state, month, 1).pendingCount).toBe(0);
    expect(buildPurchases(state, { personId: "p_arlete" }, 1).purchases).toHaveLength(1);
    state = applyAuditedAction(state, assignmentAction(state, { transactionIds: [id], personId: null }), actor);
    expect(buildOverview(state, month, 1).pendingCount).toBe(1);
  });

  it("recusa pessoa ou compra inexistente", () => {
    const state = base();
    expect(() => paymentAction(state, { personId: "x", amount: 10 }, "2026-12-25")).toThrow("Pessoa não encontrada");
    expect(() => assignmentAction(state, { transactionIds: ["nope"], personId: null })).toThrow("Compra não encontrada");
  });
});
