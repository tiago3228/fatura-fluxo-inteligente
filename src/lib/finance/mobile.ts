import {
  allocatedSum,
  availableMonths,
  invoiceHasFinancialData,
  monthInvoices,
  monthTxs,
  personMonthPaid,
  personMonthRemaining,
  personMonthTotal,
  splitEqually,
  txCard,
  txStatus,
} from "./calc";
import { round2, uid } from "./format";
import type { Action } from "./store";
import type { FinanceState } from "./types";

/** Visões e ações do aplicativo de celular, calculadas com as mesmas regras do site. */

export function buildOverview(state: FinanceState, monthInput: string | undefined, revision: number) {
  const month = monthInput ?? state.settings.month;
  const invoices = monthInvoices(state, month).filter((invoice) =>
    invoiceHasFinancialData(state, invoice),
  );
  const txs = monthTxs(state, month);
  const pending = txs.filter((tx) => txStatus(tx) === "pendente");
  return {
    month,
    months: availableMonths(state),
    revision,
    officialTotal: round2(invoices.reduce((sum, invoice) => sum + invoice.officialTotal, 0)),
    allocatedTotal: round2(
      txs.filter((tx) => tx.type !== "pagamento").reduce((sum, tx) => sum + allocatedSum(tx), 0),
    ),
    pendingCount: pending.length,
    pendingTotal: round2(pending.reduce((sum, tx) => sum + tx.amount, 0)),
    people: state.people
      .map((person) => ({
        id: person.id,
        name: person.name,
        active: person.active,
        total: personMonthTotal(state, person.id, month),
        paid: personMonthPaid(state, person.id, month),
        remaining: personMonthRemaining(state, person.id, month),
        limit: person.limit,
      }))
      .filter((person) => person.active || person.total !== 0 || person.paid !== 0)
      .sort((a, b) => b.total - a.total || a.name.localeCompare(b.name, "pt-BR")),
    invoices: invoices
      .map((invoice) => {
        const card = state.cards.find((item) => item.id === invoice.cardId);
        return {
          id: invoice.id,
          cardName: card?.name ?? "Cartão",
          last4: card?.last4 ?? "",
          dueDate: invoice.dueDate,
          officialTotal: invoice.officialTotal,
          status: invoice.status,
        };
      })
      .sort((a, b) => a.dueDate.localeCompare(b.dueDate)),
    cards: state.cards
      .filter((card) => card.active)
      .map((card) => ({ id: card.id, name: card.name, last4: card.last4 })),
  };
}

export function buildPurchases(
  state: FinanceState,
  filter: { month?: string; personId?: string; status?: string; q?: string },
  revision: number,
) {
  const month = filter.month ?? state.settings.month;
  const q = (filter.q ?? "").trim().toLowerCase();
  const names = new Map(state.people.map((person) => [person.id, person.name]));
  const txs = monthTxs(state, month).filter((tx) => {
    if (q && !tx.description.toLowerCase().includes(q)) return false;
    if (filter.status && txStatus(tx) !== filter.status) return false;
    if (filter.personId && !tx.allocations.some((a) => a.personId === filter.personId))
      return false;
    return true;
  });
  return {
    month,
    revision,
    total: round2(
      txs.filter((tx) => tx.type !== "pagamento").reduce((sum, tx) => sum + tx.amount, 0),
    ),
    purchases: [...txs]
      .sort((a, b) => b.date.localeCompare(a.date) || a.id.localeCompare(b.id))
      .map((tx) => ({
        id: tx.id,
        date: tx.date,
        description: tx.description,
        amount: tx.amount,
        type: tx.type,
        category: tx.category ?? null,
        cardLast4: txCard(state, tx)?.last4 ?? null,
        installment:
          tx.installmentNumber && tx.installmentTotal
            ? `${tx.installmentNumber}/${tx.installmentTotal}`
            : null,
        status: txStatus(tx),
        projected: tx.isProjected === true,
        people: tx.allocations.map((allocation) => ({
          personId: allocation.personId,
          name: names.get(allocation.personId) ?? "Pessoa removida",
          amount: allocation.amount,
        })),
      })),
  };
}

export class MobileActionError extends Error {
  constructor(
    readonly status: number,
    message: string,
  ) {
    super(message);
  }
}

const requirePerson = (state: FinanceState, personId: string) => {
  if (!state.people.some((person) => person.id === personId))
    throw new MobileActionError(404, "Pessoa não encontrada");
};

/** Compra lançada pelo celular: mesmo formato do assistente de voz do site. */
export function purchaseAction(
  state: FinanceState,
  input: {
    description: string;
    amount: number;
    installments?: number | undefined;
    cardId?: string | undefined;
    personId?: string | null | undefined;
    month?: string | undefined;
  },
  today: string,
): Extract<Action, { type: "upsertPlan" }> {
  const card = input.cardId
    ? state.cards.find((item) => item.id === input.cardId)
    : (state.cards.find((item) => item.active) ?? state.cards[0]);
  if (!card) throw new MobileActionError(404, "Cartão não encontrado");
  if (input.personId) requirePerson(state, input.personId);
  const amount = round2(input.amount);
  return {
    type: "upsertPlan",
    plan: {
      id: uid("pl"),
      description: input.description.trim(),
      cardId: card.id,
      purchaseDate: today,
      total: amount,
      amounts: splitEqually(amount, input.installments ?? 1),
      firstMonth: input.month ?? state.settings.month,
      shares: input.personId ? [{ personId: input.personId, pct: 100 }] : [],
    },
  };
}

export function paymentAction(
  state: FinanceState,
  input: { personId: string; amount: number; month?: string | undefined },
  today: string,
): Extract<Action, { type: "recordPersonPayment" }> {
  requirePerson(state, input.personId);
  const month = input.month ?? state.settings.month;
  return {
    type: "recordPersonPayment",
    payment: {
      id: uid("payment"),
      personId: input.personId,
      amount: round2(input.amount),
      paidAt: today,
      month,
      receiptId: uid("receipt"),
      receiptMonth: month,
    },
  };
}

export function assignmentAction(
  state: FinanceState,
  input: { transactionIds: string[]; personId: string | null },
): Extract<Action, { type: "allocate" | "unassign" }> {
  const known = new Set(state.transactions.map((tx) => tx.id));
  const txIds = input.transactionIds.filter((id) => known.has(id));
  if (txIds.length === 0) throw new MobileActionError(404, "Compra não encontrada");
  if (input.personId === null) return { type: "unassign", txIds };
  requirePerson(state, input.personId);
  return { type: "allocate", txIds, personId: input.personId };
}
