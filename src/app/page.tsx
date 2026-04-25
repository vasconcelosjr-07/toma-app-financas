import Link from "next/link";
import {
  ArrowRight,
  BarChart3,
  Filter,
  Lock,
  PieChart,
  Sparkles,
  Wallet,
} from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { BotaoTema } from "@/components/botao-tema";
import { cn } from "@/lib/utils";

export default function PaginaInicial() {
  return (
    <div className="flex flex-1 flex-col bg-background">
      <Cabecalho />
      <main className="flex flex-1 flex-col">
        <SecaoHero />
        <SecaoRecursos />
        <SecaoCTA />
      </main>
      <Rodape />
    </div>
  );
}

function Cabecalho() {
  return (
    <header className="sticky top-0 z-40 w-full border-b bg-background/80 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="mx-auto flex h-14 w-full max-w-6xl items-center justify-between gap-2 px-3 sm:h-16 sm:px-6">
        <Link href="/" className="flex shrink-0 items-center gap-2">
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-emerald-600 text-white">
            <Wallet className="h-5 w-5" />
          </span>
          <span className="text-lg font-semibold tracking-tight sm:text-xl">
            Toma
          </span>
        </Link>
        <nav className="flex items-center gap-1 sm:gap-2">
          <BotaoTema />
          <Link
            href="/login"
            className={cn(
              buttonVariants({ variant: "ghost", size: "sm" }),
              "hidden sm:inline-flex",
            )}
          >
            Entrar
          </Link>
          <Link
            href="/cadastro"
            className={cn(buttonVariants({ size: "sm" }))}
          >
            Criar conta
          </Link>
        </nav>
      </div>
    </header>
  );
}

function SecaoHero() {
  return (
    <section className="relative overflow-hidden">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(60%_60%_at_50%_0%,rgba(16,185,129,0.10),transparent_70%)]"
      />
      <div className="mx-auto flex w-full max-w-6xl flex-col items-center px-4 py-14 text-center sm:py-20 lg:py-28">
        <span className="mb-5 inline-flex max-w-full items-center gap-2 rounded-full border bg-background/60 px-3 py-1 text-xs text-muted-foreground sm:mb-6">
          <Sparkles className="h-3.5 w-3.5 shrink-0 text-emerald-600" />
          <span className="truncate">Simples, visual e em português</span>
        </span>
        <h1 className="max-w-3xl text-balance text-3xl font-semibold tracking-tight sm:text-5xl lg:text-6xl">
          Controle suas finanças com{" "}
          <span className="text-emerald-600">clareza</span>.
        </h1>
        <p className="mt-5 max-w-2xl text-pretty text-base text-muted-foreground sm:mt-6 sm:text-lg lg:text-xl">
          Registre receitas e despesas, organize por categoria e veja o seu
          saldo do mês de forma visual. Sem planilhas, sem complicação.
        </p>
        <div className="mt-8 flex w-full flex-col items-stretch gap-3 sm:mt-10 sm:w-auto sm:flex-row sm:items-center">
          <Link
            href="/cadastro"
            className={cn(
              buttonVariants({ size: "lg" }),
              "group h-11 w-full px-6 text-base sm:w-auto",
            )}
          >
            Começar agora
            <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-0.5" />
          </Link>
          <Link
            href="/login"
            className={cn(
              buttonVariants({ size: "lg", variant: "ghost" }),
              "h-11 w-full px-6 text-base sm:w-auto",
            )}
          >
            Já tenho conta
          </Link>
        </div>
      </div>
    </section>
  );
}

const recursos = [
  {
    icone: BarChart3,
    titulo: "Dashboard claro",
    descricao:
      "Veja receita total, despesa total e saldo do mês em cards de fácil leitura.",
  },
  {
    icone: PieChart,
    titulo: "Gráfico por categoria",
    descricao:
      "Entenda para onde está indo seu dinheiro com um gráfico de pizza interativo.",
  },
  {
    icone: Filter,
    titulo: "Busca e filtros",
    descricao:
      "Filtre por mês, categoria ou busque transações pela descrição em segundos.",
  },
  {
    icone: Lock,
    titulo: "Seus dados, seus",
    descricao:
      "Autenticação segura com Supabase. Cada usuário só vê suas próprias transações.",
  },
];

function SecaoRecursos() {
  return (
    <section className="border-t bg-muted/30">
      <div className="mx-auto w-full max-w-6xl px-4 py-14 sm:py-20 lg:py-24">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-balance text-2xl font-semibold tracking-tight sm:text-3xl lg:text-4xl">
            Tudo o que você precisa para se organizar
          </h2>
          <p className="mt-4 text-pretty text-sm text-muted-foreground sm:text-base">
            Um conjunto enxuto de funcionalidades, pensado para quem quer
            começar a controlar o dinheiro hoje mesmo.
          </p>
        </div>
        <div className="mt-10 grid grid-cols-1 gap-4 sm:mt-12 sm:grid-cols-2 sm:gap-6 lg:grid-cols-4">
          {recursos.map((r) => (
            <article
              key={r.titulo}
              className="rounded-xl border bg-background p-5 transition-shadow hover:shadow-sm sm:p-6"
            >
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-emerald-50 text-emerald-700 dark:bg-emerald-950/50 dark:text-emerald-400">
                <r.icone className="h-5 w-5" />
              </div>
              <h3 className="mt-4 font-medium">{r.titulo}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{r.descricao}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function SecaoCTA() {
  return (
    <section className="border-t">
      <div className="mx-auto w-full max-w-4xl px-4 py-14 text-center sm:py-20 lg:py-24">
        <h2 className="text-balance text-2xl font-semibold tracking-tight sm:text-3xl lg:text-4xl">
          Pronto para tomar controle do seu dinheiro?
        </h2>
        <p className="mt-4 text-pretty text-sm text-muted-foreground sm:text-base">
          Crie sua conta gratuita em segundos. Sem cartão de crédito.
        </p>
        <div className="mt-8 flex justify-center">
          <Link
            href="/cadastro"
            className={cn(
              buttonVariants({ size: "lg" }),
              "h-11 w-full px-6 text-base sm:w-auto",
            )}
          >
            Criar minha conta
            <ArrowRight className="ml-2 h-4 w-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}

function Rodape() {
  return (
    <footer className="border-t">
      <div className="mx-auto flex w-full max-w-6xl flex-col items-center justify-between gap-2 px-4 py-6 text-center text-xs text-muted-foreground sm:flex-row sm:py-8 sm:text-left sm:text-sm">
        <p>© {new Date().getFullYear()} Toma. Todos os direitos reservados.</p>
        <p>Feito com Next.js, Supabase e shadcn/ui.</p>
      </div>
    </footer>
  );
}
