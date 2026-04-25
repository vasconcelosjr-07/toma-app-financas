export type TipoTransacao = "receita" | "despesa";

export type Categoria = {
  id: string;
  nome: string;
  tipo: TipoTransacao | "ambos";
  cor: string;
};

export const CATEGORIAS: Categoria[] = [
  { id: "alimentacao", nome: "Alimentação", tipo: "despesa", cor: "#ef4444" },
  { id: "transporte", nome: "Transporte", tipo: "despesa", cor: "#f59e0b" },
  { id: "moradia", nome: "Moradia", tipo: "despesa", cor: "#8b5cf6" },
  { id: "lazer", nome: "Lazer", tipo: "despesa", cor: "#ec4899" },
  { id: "saude", nome: "Saúde", tipo: "despesa", cor: "#06b6d4" },
  { id: "educacao", nome: "Educação", tipo: "despesa", cor: "#3b82f6" },
  { id: "salario", nome: "Salário", tipo: "receita", cor: "#10b981" },
  { id: "freelance", nome: "Freelance", tipo: "receita", cor: "#14b8a6" },
  { id: "outros", nome: "Outros", tipo: "ambos", cor: "#64748b" },
];

const MAPA_CATEGORIAS = new Map(CATEGORIAS.map((c) => [c.id, c]));

export function buscarCategoria(id: string): Categoria | undefined {
  return MAPA_CATEGORIAS.get(id);
}

export function nomeCategoria(id: string): string {
  return MAPA_CATEGORIAS.get(id)?.nome ?? id;
}

export function corCategoria(id: string): string {
  return MAPA_CATEGORIAS.get(id)?.cor ?? "#64748b";
}

export function categoriasParaTipo(tipo: TipoTransacao): Categoria[] {
  return CATEGORIAS.filter((c) => c.tipo === tipo || c.tipo === "ambos");
}
