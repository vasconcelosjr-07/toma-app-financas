"use server";

import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { criarClienteServidor } from "@/lib/supabase/server";

type ResultadoAcao = { erro: string } | undefined;

function traduzirErro(mensagem: string | undefined): string {
  if (!mensagem) return "Algo deu errado. Tente novamente.";
  const m = mensagem.toLowerCase();
  if (m.includes("invalid login credentials")) return "E-mail ou senha incorretos.";
  if (m.includes("user already registered")) return "Este e-mail já está cadastrado.";
  if (m.includes("email not confirmed")) return "Confirme seu e-mail antes de entrar.";
  if (m.includes("password should be at least"))
    return "A senha deve ter pelo menos 6 caracteres.";
  if (m.includes("invalid email")) return "E-mail inválido.";
  return mensagem;
}

export async function entrar(
  _estadoAnterior: ResultadoAcao,
  formData: FormData,
): Promise<ResultadoAcao> {
  const email = String(formData.get("email") ?? "").trim();
  const senha = String(formData.get("senha") ?? "");
  const redirecionar = String(formData.get("redirecionar") ?? "/dashboard");

  if (!email || !senha) {
    return { erro: "Preencha e-mail e senha." };
  }

  const supabase = await criarClienteServidor();
  const { error } = await supabase.auth.signInWithPassword({
    email,
    password: senha,
  });

  if (error) return { erro: traduzirErro(error.message) };

  revalidatePath("/", "layout");
  redirect(redirecionar);
}

export async function cadastrar(
  _estadoAnterior: ResultadoAcao,
  formData: FormData,
): Promise<ResultadoAcao> {
  const email = String(formData.get("email") ?? "").trim();
  const senha = String(formData.get("senha") ?? "");
  const confirmacao = String(formData.get("confirmacao") ?? "");

  if (!email || !senha) return { erro: "Preencha e-mail e senha." };
  if (senha.length < 6)
    return { erro: "A senha deve ter pelo menos 6 caracteres." };
  if (senha !== confirmacao) return { erro: "As senhas não conferem." };

  const supabase = await criarClienteServidor();
  const { data, error } = await supabase.auth.signUp({
    email,
    password: senha,
  });

  if (error) return { erro: traduzirErro(error.message) };

  // Se o Supabase exigir confirmação de e-mail, não há sessão criada.
  // Redireciona para a página de verificação com o e-mail (codificado).
  if (!data.session) {
    redirect(`/cadastro/verificar?email=${encodeURIComponent(email)}`);
  }

  revalidatePath("/", "layout");
  redirect("/dashboard");
}

export async function sair() {
  const supabase = await criarClienteServidor();
  await supabase.auth.signOut();
  revalidatePath("/", "layout");
  redirect("/login");
}
