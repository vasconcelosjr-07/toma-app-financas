import Link from "next/link";
import { AlertCircle, Inbox, MailCheck } from "lucide-react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

type Props = {
  searchParams: Promise<{ email?: string }>;
};

export default async function PaginaVerificarEmail({ searchParams }: Props) {
  const { email } = await searchParams;

  return (
    <Card className="w-full max-w-md">
      <CardHeader className="items-center text-center">
        <div className="mb-2 flex h-14 w-14 items-center justify-center rounded-full bg-emerald-50 text-emerald-700 dark:bg-emerald-950/50 dark:text-emerald-400">
          <MailCheck className="h-7 w-7" />
        </div>
        <CardTitle className="text-2xl">Confirme seu e-mail</CardTitle>
        <CardDescription className="max-w-sm">
          Conta criada com sucesso! Enviamos um link de confirmação{" "}
          {email ? (
            <>
              para <strong className="text-foreground">{email}</strong>
            </>
          ) : (
            "para o seu e-mail"
          )}
          .
        </CardDescription>
      </CardHeader>

      <CardContent className="space-y-4">
        <ol className="space-y-3 text-sm">
          <li className="flex gap-3">
            <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-muted text-xs font-medium">
              1
            </span>
            <span className="pt-0.5">
              Abra a sua caixa de entrada e procure o e-mail do{" "}
              <strong>Supabase</strong>.
            </span>
          </li>
          <li className="flex gap-3">
            <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-muted text-xs font-medium">
              2
            </span>
            <span className="pt-0.5">
              Clique no botão <strong>&ldquo;Confirm your mail&rdquo;</strong>{" "}
              dentro da mensagem.
            </span>
          </li>
          <li className="flex gap-3">
            <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-muted text-xs font-medium">
              3
            </span>
            <span className="pt-0.5">
              Volte aqui e faça login com seu e-mail e senha.
            </span>
          </li>
        </ol>

        <div className="flex gap-3 rounded-md border border-amber-200 bg-amber-50 p-3 text-sm text-amber-900 dark:border-amber-900/50 dark:bg-amber-950/30 dark:text-amber-200">
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
          <p>
            <strong>Não achou na caixa de entrada?</strong> Confira as pastas{" "}
            <strong>Spam</strong>, <strong>Lixo eletrônico</strong> ou{" "}
            <strong>Promoções</strong>. O e-mail pode levar até 1 minuto pra
            chegar.
          </p>
        </div>

        <Link
          href="/login"
          className={cn(
            buttonVariants({ size: "lg" }),
            "w-full h-11 text-sm",
          )}
        >
          <Inbox className="mr-2 h-4 w-4" />
          Já confirmei, ir para login
        </Link>

        <p className="text-center text-xs text-muted-foreground">
          Se digitou o e-mail errado,{" "}
          <Link
            href="/cadastro"
            className="font-medium text-foreground hover:underline"
          >
            cadastre-se novamente
          </Link>
          .
        </p>
      </CardContent>
    </Card>
  );
}
