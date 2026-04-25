import { Receipt } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { DialogNovaTransacao } from "@/components/transacoes/dialog-transacao";
import { FiltrosTransacoes } from "@/components/transacoes/filtros-transacoes";
import { AcoesLinha } from "@/components/transacoes/acoes-linha";
import { BotaoExportar } from "@/components/transacoes/botao-exportar";
import { consultarTransacoes, resolverFiltro } from "@/lib/consultas";
import {
  buscarCategoria,
  nomeCategoria,
} from "@/lib/categorias";
import { formatarData, formatarMesAno, formatarMoeda } from "@/lib/formato";

type Props = {
  searchParams: Promise<{
    ano?: string;
    mes?: string;
    categoria?: string;
    busca?: string;
  }>;
};

export default async function PaginaTransacoes({ searchParams }: Props) {
  const sp = await searchParams;
  const filtro = resolverFiltro(sp);
  const transacoes = await consultarTransacoes(filtro);

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="text-3xl font-semibold tracking-tight">Transações</h1>
          <p className="text-muted-foreground">
            {formatarMesAno(filtro.ano, filtro.mes)} ·{" "}
            {transacoes.length}{" "}
            {transacoes.length === 1 ? "lançamento" : "lançamentos"}
          </p>
        </div>
        <div className="flex items-center gap-2">
          <BotaoExportar transacoes={transacoes} />
          <DialogNovaTransacao />
        </div>
      </div>

      <FiltrosTransacoes />

      <div className="overflow-hidden rounded-xl border bg-background">
        {transacoes.length === 0 ? (
          <EstadoVazio />
        ) : (
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="w-[110px]">Data</TableHead>
                <TableHead>Descrição</TableHead>
                <TableHead>Categoria</TableHead>
                <TableHead className="text-right">Valor</TableHead>
                <TableHead className="w-[60px]" />
              </TableRow>
            </TableHeader>
            <TableBody>
              {transacoes.map((t) => {
                const cat = buscarCategoria(t.categoria);
                return (
                  <TableRow key={t.id}>
                    <TableCell className="whitespace-nowrap text-muted-foreground">
                      {formatarData(t.data)}
                    </TableCell>
                    <TableCell className="font-medium">{t.descricao}</TableCell>
                    <TableCell>
                      <span className="inline-flex items-center gap-2">
                        <span
                          className="h-2.5 w-2.5 rounded-full"
                          style={{ background: cat?.cor ?? "#64748b" }}
                          aria-hidden
                        />
                        {nomeCategoria(t.categoria)}
                      </span>
                    </TableCell>
                    <TableCell className="text-right">
                      <Badge
                        variant="outline"
                        className={
                          t.tipo === "receita"
                            ? "border-emerald-200 bg-emerald-50 text-emerald-700 dark:border-emerald-900 dark:bg-emerald-950/50 dark:text-emerald-400"
                            : "border-rose-200 bg-rose-50 text-rose-700 dark:border-rose-900 dark:bg-rose-950/50 dark:text-rose-400"
                        }
                      >
                        {t.tipo === "receita" ? "+" : "-"}
                        {formatarMoeda(Number(t.valor))}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-right">
                      <AcoesLinha transacao={t} />
                    </TableCell>
                  </TableRow>
                );
              })}
            </TableBody>
          </Table>
        )}
      </div>
    </div>
  );
}

function EstadoVazio() {
  return (
    <div className="flex flex-col items-center justify-center gap-3 px-4 py-16 text-center">
      <div className="flex h-12 w-12 items-center justify-center rounded-full bg-muted">
        <Receipt className="h-6 w-6 text-muted-foreground" />
      </div>
      <p className="font-medium">Nenhuma transação encontrada</p>
      <p className="max-w-sm text-sm text-muted-foreground">
        Comece adicionando sua primeira receita ou despesa, ou ajuste os
        filtros acima.
      </p>
    </div>
  );
}
