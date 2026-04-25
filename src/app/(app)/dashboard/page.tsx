import Link from "next/link";
import {
  ArrowDownRight,
  ArrowUpRight,
  Receipt,
  TrendingUp,
  Wallet,
} from "lucide-react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { FiltroMes } from "@/components/dashboard/filtro-mes";
import { GraficoCategoria } from "@/components/dashboard/grafico-categoria";
import {
  calcularResumo,
  consultarTransacoes,
  resolverFiltro,
} from "@/lib/consultas";
import { nomeCategoria, corCategoria } from "@/lib/categorias";
import { formatarData, formatarMesAno, formatarMoeda } from "@/lib/formato";
import { cn } from "@/lib/utils";

type Props = {
  searchParams: Promise<{ ano?: string; mes?: string }>;
};

export default async function PaginaDashboard({ searchParams }: Props) {
  const sp = await searchParams;
  const filtro = resolverFiltro(sp);
  const transacoes = await consultarTransacoes(filtro);
  const resumo = calcularResumo(transacoes);
  const ultimas = transacoes.slice(0, 5);

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="text-3xl font-semibold tracking-tight">Dashboard</h1>
          <p className="text-muted-foreground">
            {formatarMesAno(filtro.ano, filtro.mes)}
          </p>
        </div>
        <FiltroMes />
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
        <CardResumo
          titulo="Receitas"
          valor={resumo.totalReceitas}
          icone={<ArrowUpRight className="h-5 w-5" />}
          cor="emerald"
        />
        <CardResumo
          titulo="Despesas"
          valor={resumo.totalDespesas}
          icone={<ArrowDownRight className="h-5 w-5" />}
          cor="rose"
        />
        <CardResumo
          titulo="Saldo"
          valor={resumo.saldo}
          icone={<Wallet className="h-5 w-5" />}
          cor={resumo.saldo >= 0 ? "emerald" : "rose"}
          enfase
        />
      </div>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-5">
        <Card className="lg:col-span-3">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <TrendingUp className="h-4 w-4 text-emerald-600" />
              Despesas por categoria
            </CardTitle>
            <CardDescription>
              Para onde seu dinheiro foi este mês.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <GraficoCategoria dados={resumo.porCategoria} />
            {resumo.porCategoria.length > 0 && (
              <div className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-3">
                {resumo.porCategoria.map((item) => (
                  <div
                    key={item.categoria}
                    className="flex items-center justify-between rounded-md border bg-muted/30 px-2.5 py-1.5 text-xs"
                  >
                    <span className="flex items-center gap-1.5 truncate">
                      <span
                        className="h-2 w-2 shrink-0 rounded-full"
                        style={{ background: corCategoria(item.categoria) }}
                      />
                      <span className="truncate">
                        {nomeCategoria(item.categoria)}
                      </span>
                    </span>
                    <span className="font-medium">
                      {formatarMoeda(item.total)}
                    </span>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>

        <Card className="lg:col-span-2">
          <CardHeader className="flex-row items-start justify-between space-y-0">
            <div>
              <CardTitle className="flex items-center gap-2">
                <Receipt className="h-4 w-4 text-muted-foreground" />
                Últimas transações
              </CardTitle>
              <CardDescription>
                As 5 mais recentes do período.
              </CardDescription>
            </div>
            <Link
              href={`/transacoes?ano=${filtro.ano}&mes=${filtro.mes}`}
              className="text-xs font-medium text-emerald-700 hover:underline dark:text-emerald-400"
            >
              Ver todas
            </Link>
          </CardHeader>
          <CardContent>
            {ultimas.length === 0 ? (
              <p className="py-8 text-center text-sm text-muted-foreground">
                Nenhuma transação ainda.
              </p>
            ) : (
              <ul className="divide-y">
                {ultimas.map((t) => (
                  <li
                    key={t.id}
                    className="flex items-center justify-between gap-3 py-3 first:pt-0 last:pb-0"
                  >
                    <div className="min-w-0">
                      <p className="truncate font-medium">{t.descricao}</p>
                      <p className="text-xs text-muted-foreground">
                        {formatarData(t.data)} · {nomeCategoria(t.categoria)}
                      </p>
                    </div>
                    <span
                      className={cn(
                        "shrink-0 text-sm font-medium tabular-nums",
                        t.tipo === "receita"
                          ? "text-emerald-700 dark:text-emerald-400"
                          : "text-rose-700 dark:text-rose-400",
                      )}
                    >
                      {t.tipo === "receita" ? "+" : "-"}
                      {formatarMoeda(Number(t.valor))}
                    </span>
                  </li>
                ))}
              </ul>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

function CardResumo({
  titulo,
  valor,
  icone,
  cor,
  enfase,
}: {
  titulo: string;
  valor: number;
  icone: React.ReactNode;
  cor: "emerald" | "rose";
  enfase?: boolean;
}) {
  const cores =
    cor === "emerald"
      ? "bg-emerald-50 text-emerald-700 dark:bg-emerald-950/50 dark:text-emerald-400"
      : "bg-rose-50 text-rose-700 dark:bg-rose-950/50 dark:text-rose-400";

  return (
    <Card className={cn(enfase && "ring-1 ring-emerald-200 dark:ring-emerald-900")}>
      <CardHeader className="flex-row items-center justify-between space-y-0 pb-2">
        <CardTitle className="text-sm font-medium text-muted-foreground">
          {titulo}
        </CardTitle>
        <span
          className={cn(
            "flex h-8 w-8 items-center justify-center rounded-lg",
            cores,
          )}
        >
          {icone}
        </span>
      </CardHeader>
      <CardContent>
        <p
          className={cn(
            "text-2xl font-semibold tabular-nums",
            enfase &&
              (valor >= 0
                ? "text-emerald-700 dark:text-emerald-400"
                : "text-rose-700 dark:text-rose-400"),
          )}
        >
          {formatarMoeda(valor)}
        </p>
      </CardContent>
    </Card>
  );
}
