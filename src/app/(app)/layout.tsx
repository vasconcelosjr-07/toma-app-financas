import Link from "next/link";
import { redirect } from "next/navigation";
import { LayoutDashboard, ListPlus, LogOut, Wallet } from "lucide-react";
import { criarClienteServidor } from "@/lib/supabase/server";
import { sair } from "@/app/(auth)/acoes";
import { Button } from "@/components/ui/button";
import { BotaoTema } from "@/components/botao-tema";

export default async function LayoutApp({
  children,
}: {
  children: React.ReactNode;
}) {
  const supabase = await criarClienteServidor();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect("/login");
  }

  return (
    <div className="flex min-h-screen flex-1 flex-col bg-muted/30">
      <header className="sticky top-0 z-40 w-full border-b bg-background">
        <div className="mx-auto flex h-16 w-full max-w-6xl items-center justify-between px-4 sm:px-6">
          <div className="flex items-center gap-6">
            <Link href="/dashboard" className="flex items-center gap-2">
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-emerald-600 text-white">
                <Wallet className="h-5 w-5" />
              </span>
              <span className="text-xl font-semibold tracking-tight">Toma</span>
            </Link>
            <nav className="hidden items-center gap-1 sm:flex">
              <NavLink href="/dashboard" icone={<LayoutDashboard className="h-4 w-4" />}>
                Dashboard
              </NavLink>
              <NavLink href="/transacoes" icone={<ListPlus className="h-4 w-4" />}>
                Transações
              </NavLink>
            </nav>
          </div>
          <div className="flex items-center gap-2">
            <span className="hidden text-sm text-muted-foreground sm:inline">
              {user.email}
            </span>
            <BotaoTema />
            <form action={sair}>
              <Button type="submit" variant="ghost" size="sm" className="gap-1.5">
                <LogOut className="h-4 w-4" />
                Sair
              </Button>
            </form>
          </div>
        </div>
        <nav className="flex items-center gap-1 border-t px-2 py-1 sm:hidden">
          <NavLink href="/dashboard" icone={<LayoutDashboard className="h-4 w-4" />}>
            Dashboard
          </NavLink>
          <NavLink href="/transacoes" icone={<ListPlus className="h-4 w-4" />}>
            Transações
          </NavLink>
        </nav>
      </header>
      <main className="flex flex-1 flex-col">
        <div className="mx-auto w-full max-w-6xl flex-1 px-4 py-6 sm:px-6 sm:py-10">
          {children}
        </div>
      </main>
    </div>
  );
}

function NavLink({
  href,
  icone,
  children,
}: {
  href: string;
  icone: React.ReactNode;
  children: React.ReactNode;
}) {
  return (
    <Link
      href={href}
      className="inline-flex items-center gap-2 rounded-md px-3 py-1.5 text-sm font-medium text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
    >
      {icone}
      {children}
    </Link>
  );
}
