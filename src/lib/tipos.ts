import type { TipoTransacao } from "@/lib/categorias";

export type Transacao = {
  id: string;
  user_id: string;
  descricao: string;
  valor: number;
  data: string;
  tipo: TipoTransacao;
  categoria: string;
  created_at: string;
};

export type EntradaTransacao = {
  descricao: string;
  valor: number;
  data: string;
  tipo: TipoTransacao;
  categoria: string;
};
