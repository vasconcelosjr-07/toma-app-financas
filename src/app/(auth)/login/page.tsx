import Link from "next/link";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { FormularioLogin } from "@/components/formulario-login";

type Props = {
  searchParams: Promise<{ redirecionar?: string; aviso?: string }>;
};

export default async function PaginaLogin({ searchParams }: Props) {
  const { redirecionar, aviso } = await searchParams;

  return (
    <Card className="w-full max-w-md">
      <CardHeader className="space-y-1">
        <CardTitle className="text-2xl">Entrar</CardTitle>
        <CardDescription>
          Bem-vindo de volta. Entre com seu e-mail e senha.
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        {aviso === "confirme-email" && (
          <div className="rounded-md border border-emerald-200 bg-emerald-50 p-3 text-sm text-emerald-800 dark:border-emerald-900 dark:bg-emerald-950/40 dark:text-emerald-300">
            Conta criada! Confirme seu e-mail e depois entre.
          </div>
        )}
        <FormularioLogin redirecionar={redirecionar ?? "/dashboard"} />
        <p className="text-center text-sm text-muted-foreground">
          Ainda não tem conta?{" "}
          <Link href="/cadastro" className="font-medium text-foreground hover:underline">
            Criar conta
          </Link>
        </p>
      </CardContent>
    </Card>
  );
}
