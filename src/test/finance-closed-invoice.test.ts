import { describe, expect, it } from "vitest";
import { reducer } from "@/lib/finance/store";
import { createEmptyFinanceState } from "@/lib/finance/mock";
import type { FinanceState } from "@/lib/finance/types";

function closedDecember(): FinanceState {
  return {
    ...createEmptyFinanceState(),
    cards: [{ id: "card", name: "Itaú", issuer: "Itaú", last4: "7432", closingDay: 16, dueDay: 23, active: true }],
    people: [
      { id: "arlete", name: "Arlete", limit: 0, active: true, cardIds: ["card"] },
      { id: "joao", name: "João", limit: 0, active: true, cardIds: [] },
    ],
    invoices: [{ id: "december", cardId: "card", month: "2026-12", dueDate: "2026-12-23", officialTotal: 18246.49, source: "pdf", status: "conferida" }],
    transactions: [
      { id: "known", invoiceId: "december", date: "2025-12-22", description: "ITAUSHOP 12/18", amount: 103.27, type: "parcela", installmentNumber: 12, installmentTotal: 18, allocations: [{ personId: "arlete", amount: 51.64 }, { personId: "joao", amount: 51.63 }] },
      { id: "new", invoiceId: "december", date: "2026-12-13", description: "JoanaDarcBertoDaS", amount: 100, type: "compra", allocations: [] },
      { id: "credit", invoiceId: "december", date: "2026-11-14", description: "PETZ DIGITAL", amount: -340.68, type: "credito", allocations: [] },
    ],
  };
}

describe("fatura fechada de dezembro", () => {
  it("preserva a divisão reconhecida e não atribui compras novas ao titular ao reabrir", () => {
    const state = closedDecember();
    const result = reducer(state, { type: "hydrate", state });
    expect(result.transactions.find((t) => t.id === "known")?.allocations).toEqual(state.transactions[0]?.allocations);
    expect(result.transactions.find((t) => t.id === "new")?.allocations).toEqual([]);
    expect(result.transactions.find((t) => t.id === "credit")?.allocations).toEqual([]);
  });

  it("mantém total oficial, vencimento e estorno originais sem inserir previsões em dezembro", () => {
    const state = closedDecember();
    const result = reducer(state, { type: "hydrate", state });
    const invoice = result.invoices.find((i) => i.id === "december");
    expect(invoice?.officialTotal).toBe(18246.49);
    expect(invoice?.dueDate).toBe("2026-12-23");
    expect(result.transactions.find((t) => t.id === "credit")?.amount).toBe(-340.68);
    expect(result.transactions.filter((t) => t.invoiceId === "december")).toHaveLength(3);
    expect(result.transactions.some((t) => t.invoiceId === "december" && t.isProjected)).toBe(false);
  });
});