"use server";

import { revalidatePath } from "next/cache";
import { criarClienteServidor } from "@/lib/supabase/server";
import { CATEGORIAS, type TipoTransacao } from "@/lib/categorias";

const IDS_CATEGORIAS = new Set(CATEGORIAS.map((c) => c.id));

type Resultado = { erro?: string; ok?: boolean };

function validarPayload(formData: FormData): { dados?: {
  descricao: string;
  valor: number;
  data: string;
  tipo: TipoTransacao;
  categoria: string;
}; erro?: string } {
  const descricao = String(formData.get("descricao") ?? "").trim();
  const valorTexto = String(formData.get("valor") ?? "").replace(",", ".");
  const data = String(formData.get("data") ?? "").trim();
  const tipo = String(formData.get("tipo") ?? "") as TipoTransacao;
  const categoria = String(formData.get("categoria") ?? "").trim();

  if (!descricao) return { erro: "Informe uma descrição." };
  if (descricao.length > 200) return { erro: "Descrição muito longa (máx 200)." };

  const valor = Number(valorTexto);
  if (!Number.isFinite(valor) || valor <= 0)
    return { erro: "Valor deve ser maior que zero." };

  if (!/^\d{4}-\d{2}-\d{2}$/.test(data)) return { erro: "Data inválida." };

  if (tipo !== "receita" && tipo !== "despesa")
    return { erro: "Tipo inválido." };

  if (!IDS_CATEGORIAS.has(categoria)) return { erro: "Categoria inválida." };

  return { dados: { descricao, valor, data, tipo, categoria } };
}

export async function criarTransacao(
  _estadoAnterior: Resultado | undefined,
  formData: FormData,
): Promise<Resultado> {
  const validacao = validarPayload(formData);
  if (validacao.erro) return { erro: validacao.erro };

  const supabase = await criarClienteServidor();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) return { erro: "Você precisa estar logado." };

  const { error } = await supabase
    .from("transacoes")
    .insert({ ...validacao.dados!, user_id: user.id });

  if (error) return { erro: "Não foi possível salvar. Tente novamente." };

  revalidatePath("/transacoes");
  revalidatePath("/dashboard");
  return { ok: true };
}

export async function atualizarTransacao(
  id: string,
  _estadoAnterior: Resultado | undefined,
  formData: FormData,
): Promise<Resultado> {
  if (!id) return { erro: "ID inválido." };
  const validacao = validarPayload(formData);
  if (validacao.erro) return { erro: validacao.erro };

  const supabase = await criarClienteServidor();
  const { error } = await supabase
    .from("transacoes")
    .update(validacao.dados!)
    .eq("id", id);

  if (error) return { erro: "Não foi possível atualizar." };

  revalidatePath("/transacoes");
  revalidatePath("/dashboard");
  return { ok: true };
}

export async function deletarTransacao(id: string): Promise<Resultado> {
  if (!id) return { erro: "ID inválido." };
  const supabase = await criarClienteServidor();
  const { error } = await supabase.from("transacoes").delete().eq("id", id);

  if (error) return { erro: "Não foi possível excluir." };

  revalidatePath("/transacoes");
  revalidatePath("/dashboard");
  return { ok: true };
}
