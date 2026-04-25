import Link from "next/link";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { FormularioCadastro } from "@/components/formulario-cadastro";

export default function PaginaCadastro() {
  return (
    <Card className="w-full max-w-md">
      <CardHeader className="space-y-1">
        <CardTitle className="text-2xl">Criar conta</CardTitle>
        <CardDescription>
          Comece a controlar suas finanças hoje. É grátis.
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <FormularioCadastro />
        <p className="text-center text-sm text-muted-foreground">
          Já tem conta?{" "}
          <Link href="/login" className="font-medium text-foreground hover:underline">
            Entrar
          </Link>
        </p>
      </CardContent>
    </Card>
  );
}
