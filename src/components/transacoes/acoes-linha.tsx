"use client";

import { useActionState, useEffect, useState, useTransition } from "react";
import { Loader2, MoreHorizontal, Pencil, Trash2 } from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  atualizarTransacao,
  deletarTransacao,
} from "@/app/(app)/transacoes/acoes";
import { categoriasParaTipo, type TipoTransacao } from "@/lib/categorias";
import type { Transacao } from "@/lib/tipos";
import { toast } from "sonner";

export function AcoesLinha({ transacao }: { transacao: Transacao }) {
  const [editando, setEditando] = useState(false);
  const [pendente, iniciarTransicao] = useTransition();

  function confirmarDelecao() {
    if (!confirm("Excluir esta transação?")) return;
    iniciarTransicao(async () => {
      const r = await deletarTransacao(transacao.id);
      if (r.erro) toast.error(r.erro);
      else toast.success("Transação excluída.");
    });
  }

  return (
    <>
      <DropdownMenu>
        <DropdownMenuTrigger
          render={
            <Button
              variant="ghost"
              size="icon-sm"
              disabled={pendente}
              aria-label="Ações"
            >
              <MoreHorizontal className="h-4 w-4" />
            </Button>
          }
        />
        <DropdownMenuContent align="end" className="w-40">
          <DropdownMenuItem onClick={() => setEditando(true)}>
            <Pencil className="mr-2 h-4 w-4" />
            Editar
          </DropdownMenuItem>
          <DropdownMenuSeparator />
          <DropdownMenuItem variant="destructive" onClick={confirmarDelecao}>
            <Trash2 className="mr-2 h-4 w-4" />
            Excluir
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>

      {editando && (
        <DialogEditarTransacao
          transacao={transacao}
          aberto={editando}
          aoMudarAberto={setEditando}
        />
      )}
    </>
  );
}

function DialogEditarTransacao({
  transacao,
  aberto,
  aoMudarAberto,
}: {
  transacao: Transacao;
  aberto: boolean;
  aoMudarAberto: (v: boolean) => void;
}) {
  const acao = atualizarTransacao.bind(null, transacao.id);
  const [estado, acaoFormulario, pendente] = useActionState(acao, undefined);

  const [tipo, setTipo] = useState<TipoTransacao>(transacao.tipo);
  const [categoria, setCategoria] = useState(transacao.categoria);

  useEffect(() => {
    if (estado?.ok) {
      aoMudarAberto(false);
      toast.success("Transação atualizada.");
    }
  }, [estado, aoMudarAberto]);

  return (
    <Dialog open={aberto} onOpenChange={aoMudarAberto}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Editar transação</DialogTitle>
          <DialogDescription>
            Atualize os dados desta {tipo === "receita" ? "receita" : "despesa"}.
          </DialogDescription>
        </DialogHeader>
        <form action={acaoFormulario} className="space-y-4">
          <div className="grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={() => setTipo("despesa")}
              className={`rounded-md border px-3 py-2 text-sm font-medium transition ${
                tipo === "despesa"
                  ? "border-rose-500 bg-rose-50 text-rose-700 dark:bg-rose-950/40 dark:text-rose-400"
                  : "hover:bg-muted"
              }`}
            >
              Despesa
            </button>
            <button
              type="button"
              onClick={() => setTipo("receita")}
              className={`rounded-md border px-3 py-2 text-sm font-medium transition ${
                tipo === "receita"
                  ? "border-emerald-500 bg-emerald-50 text-emerald-700 dark:bg-emerald-950/40 dark:text-emerald-400"
                  : "hover:bg-muted"
              }`}
            >
              Receita
            </button>
            <input type="hidden" name="tipo" value={tipo} />
          </div>

          <div className="space-y-2">
            <Label htmlFor="descricao-edit">Descrição</Label>
            <Input
              id="descricao-edit"
              name="descricao"
              maxLength={200}
              defaultValue={transacao.descricao}
              required
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="space-y-2">
              <Label htmlFor="valor-edit">Valor (R$)</Label>
              <Input
                id="valor-edit"
                name="valor"
                type="number"
                step="0.01"
                min="0.01"
                defaultValue={transacao.valor}
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="data-edit">Data</Label>
              <Input
                id="data-edit"
                name="data"
                type="date"
                defaultValue={transacao.data}
                required
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="categoria-edit">Categoria</Label>
            <Select value={categoria} onValueChange={(v) => v && setCategoria(v)}>
              <SelectTrigger id="categoria-edit" className="w-full">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {categoriasParaTipo(tipo).map((c) => (
                  <SelectItem key={c.id} value={c.id}>
                    {c.nome}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            <input type="hidden" name="categoria" value={categoria} />
          </div>

          {estado?.erro && (
            <p className="rounded-md border border-destructive/30 bg-destructive/10 p-2 text-sm text-destructive">
              {estado.erro}
            </p>
          )}

          <DialogFooter className="gap-2 sm:gap-2">
            <Button
              type="button"
              variant="ghost"
              onClick={() => aoMudarAberto(false)}
            >
              Cancelar
            </Button>
            <Button type="submit" disabled={pendente}>
              {pendente && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
              Salvar
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
