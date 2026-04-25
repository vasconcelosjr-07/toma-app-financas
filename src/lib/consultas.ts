import "server-only";
import { criarClienteServidor } from "@/lib/supabase/server";
import { intervaloDoMes } from "@/lib/formato";
import type { Transacao } from "@/lib/tipos";

export type FiltroTransacoes = {
  ano: number;
  mes: number;
  categoria?: string;
  busca?: string;
};

export async function consultarTransacoes(
  filtro: FiltroTransacoes,
): Promise<Transacao[]> {
  const supabase = await criarClienteServidor();
  const { inicio, fim } = intervaloDoMes(filtro.ano, filtro.mes);

  let query = supabase
    .from("transacoes")
    .select("*")
    .gte("data", inicio)
    .lte("data", fim)
    .order("data", { ascending: false })
    .order("created_at", { ascending: false });

  if (filtro.categoria) query = query.eq("categoria", filtro.categoria);
  if (filtro.busca) query = query.ilike("descricao", `%${filtro.busca}%`);

  const { data, error } = await query;
  if (error) {
    console.error("[consultarTransacoes]", error);
    return [];
  }
  return (data ?? []) as Transacao[];
}

export type ResumoMes = {
  totalReceitas: number;
  totalDespesas: number;
  saldo: number;
  porCategoria: { categoria: string; total: number }[];
  totalTransacoes: number;
};

export function calcularResumo(transacoes: Transacao[]): ResumoMes {
  let totalReceitas = 0;
  let totalDespesas = 0;
  const mapa = new Map<string, number>();

  for (const t of transacoes) {
    if (t.tipo === "receita") totalReceitas += Number(t.valor);
    else {
      totalDespesas += Number(t.valor);
      mapa.set(
        t.categoria,
        (mapa.get(t.categoria) ?? 0) + Number(t.valor),
      );
    }
  }

  const porCategoria = Array.from(mapa.entries())
    .map(([categoria, total]) => ({ categoria, total }))
    .sort((a, b) => b.total - a.total);

  return {
    totalReceitas,
    totalDespesas,
    saldo: totalReceitas - totalDespesas,
    porCategoria,
    totalTransacoes: transacoes.length,
  };
}

export function resolverFiltro(searchParams: {
  ano?: string;
  mes?: string;
  categoria?: string;
  busca?: string;
}): FiltroTransacoes {
  const agora = new Date();
  const anoNum = Number(searchParams.ano);
  const mesNum = Number(searchParams.mes);
  return {
    ano: Number.isFinite(anoNum) && anoNum >= 2000 ? anoNum : agora.getFullYear(),
    mes:
      Number.isFinite(mesNum) && mesNum >= 1 && mesNum <= 12
        ? mesNum
        : agora.getMonth() + 1,
    categoria: searchParams.categoria || undefined,
    busca: searchParams.busca?.trim() || undefined,
  };
}
