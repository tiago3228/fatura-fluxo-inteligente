import type { SupabaseClient } from "@supabase/supabase-js";

import { apiError } from "@/lib/api-route";
import type { Database, Json } from "@/integrations/supabase/types";

import { createEmptyFinanceState } from "./mock";
import { MobileActionError } from "./mobile";
import { applyAuditedAction, type Action } from "./store";
import type { FinanceState } from "./types";

type Client = SupabaseClient<Database>;
type Loaded = { workspaceId: string; state: FinanceState; revision: number };

const isState = (value: unknown): value is FinanceState =>
  !!value && typeof value === "object" && !Array.isArray(value);

/** Lê o mesmo documento compartilhado que o site usa, como a pessoa autenticada. */
export async function loadFinance(supabase: Client): Promise<Loaded> {
  const workspace = await supabase.rpc("ensure_user_workspace");
  if (workspace.error) throw workspace.error;
  if (typeof workspace.data !== "string") throw apiError(404, "Espaço da família não encontrado");
  const { data, error } = await supabase
    .from("workspace_state")
    .select("data, revision")
    .eq("workspace_id", workspace.data)
    .maybeSingle();
  if (error) throw error;
  if (!data) return { workspaceId: workspace.data, state: createEmptyFinanceState(), revision: 0 };
  if (!isState(data.data)) throw new Error("Estado salvo em formato inválido");
  return { workspaceId: workspace.data, state: data.data, revision: Number(data.revision) };
}

/** Nome exibido no histórico, lido do token já verificado pela rota. */
export function actorFromRequest(request: Request, userId: string) {
  let name = "Celular";
  try {
    const payload = (request.headers.get("authorization") ?? "").split(".")[1] ?? "";
    const claims = JSON.parse(
      atob(payload.replace(/-/g, "+").replace(/_/g, "/")),
    ) as { email?: unknown; user_metadata?: Record<string, unknown> };
    const meta = claims.user_metadata?.["full_name"] ?? claims.user_metadata?.["name"];
    if (typeof meta === "string" && meta.trim()) name = meta.trim();
    else if (typeof claims.email === "string" && claims.email.includes("@"))
      name = claims.email.split("@")[0] ?? name;
  } catch {
    /* mantém o nome padrão */
  }
  return { id: userId, name };
}

export const todayInBrazil = () =>
  new Intl.DateTimeFormat("en-CA", { timeZone: "America/Sao_Paulo" }).format(new Date());

/**
 * Aplica uma ação sobre a revisão mais recente e grava por comparação de revisão,
 * repetindo quando o site salvou no meio do caminho. Nunca sobrescreve dados mais novos.
 */
export async function mutateFinance<A extends Action>(
  supabase: Client,
  actor: { id: string; name: string },
  build: (state: FinanceState) => A,
): Promise<{ action: A; state: FinanceState; revision: number }> {
  for (let attempt = 0; attempt < 5; attempt++) {
    const loaded = await loadFinance(supabase);
    let action: A;
    try {
      action = build(loaded.state);
    } catch (error) {
      if (error instanceof MobileActionError) throw apiError(error.status, error.message);
      throw error;
    }
    const next = applyAuditedAction(loaded.state, action, actor);
    const { data, error } = await supabase.rpc("save_workspace_state", {
      p_workspace_id: loaded.workspaceId,
      p_expected_revision: loaded.revision,
      p_data: next as unknown as Json,
    });
    if (error) throw error;
    const row = Array.isArray(data) ? data[0] : data;
    if (row?.saved) return { action, state: next, revision: Number(row.revision) };
  }
  throw apiError(409, "Os dados mudaram ao mesmo tempo. Tente de novo.");
}
