import { z } from "zod/v4";

/** Contrato das operações que o aplicativo de celular chama. Não importa módulos de servidor. */
export const Month = z.string().regex(/^\d{4}-(0[1-9]|1[0-2])$/);

export const InvoiceStatus = z.enum(["conferida", "em_revisao", "inconsistente", "paga"]);
export const PurchaseStatus = z.enum(["pendente", "atribuida", "dividida", "nao_aplica"]);
export const PurchaseType = z.enum([
  "compra",
  "parcela",
  "pagamento",
  "credito",
  "estorno",
  "tarifa",
  "ajuste",
]);

export const Overview = z.object({
  month: Month,
  months: z.array(Month),
  revision: z.number().int(),
  officialTotal: z.number(),
  allocatedTotal: z.number(),
  pendingCount: z.number().int(),
  pendingTotal: z.number(),
  people: z.array(
    z.object({
      id: z.string(),
      name: z.string(),
      total: z.number(),
      paid: z.number(),
      remaining: z.number(),
      limit: z.number(),
    }),
  ),
  invoices: z.array(
    z.object({
      id: z.string(),
      cardName: z.string(),
      last4: z.string(),
      dueDate: z.string(),
      officialTotal: z.number(),
      status: InvoiceStatus,
    }),
  ),
  cards: z.array(z.object({ id: z.string(), name: z.string(), last4: z.string() })),
});

export const Purchase = z.object({
  id: z.string(),
  date: z.string(),
  description: z.string(),
  amount: z.number(),
  type: PurchaseType,
  category: z.string().nullable(),
  cardLast4: z.string().nullable(),
  installment: z.string().nullable(),
  status: PurchaseStatus,
  projected: z.boolean(),
  people: z.array(z.object({ personId: z.string(), name: z.string(), amount: z.number() })),
});

export const PurchaseList = z.object({
  month: Month,
  revision: z.number().int(),
  total: z.number(),
  purchases: z.array(Purchase),
});

export const PurchaseFilter = z.object({
  month: Month.optional(),
  personId: z.string().max(200).optional(),
  status: PurchaseStatus.optional(),
  q: z.string().max(200).optional(),
});

export const NewPurchase = z.object({
  description: z.string().trim().min(2).max(200),
  amount: z.number().positive().max(10_000_000),
  installments: z.number().int().min(1).max(48).optional(),
  cardId: z.string().max(200).optional(),
  personId: z.string().max(200).nullable().optional(),
  month: Month.optional(),
});

export const Assignment = z.object({
  transactionIds: z.array(z.string().max(400)).min(1).max(500),
  personId: z.string().max(200).nullable(),
});

export const NewPayment = z.object({
  personId: z.string().max(200),
  amount: z.number().positive().max(10_000_000),
  month: Month.optional(),
});
