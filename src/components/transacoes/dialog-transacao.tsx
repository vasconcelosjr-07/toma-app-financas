"use client";

import { useActionState, useEffect, useState } from "react";
import { Loader2, Plus } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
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
import { categoriasParaTipo, type TipoTransacao } from "@/lib/categorias";
import { hojeISO } from "@/lib/formato";
import { criarTransacao } from "@/app/(app)/transacoes/acoes";
import { toast } from "sonner";

export function DialogNovaTransacao() {
  const [aberto, setAberto] = useState(false);
  const [estado, acaoFormulario, pendente] = useActionState(
    criarTransacao,
    undefined,
  );
  const [tipo, setTipo] = useState<TipoTransacao>("despesa");
  const [categoria, setCategoria] = useState("alimentacao");

  useEffect(() => {
    const validas = categoriasParaTipo(tipo).map((c) => c.id);
    if (!validas.includes(categoria)) {
      setCategoria(validas[0] ?? "outros");
    }
  }, [tipo, categoria]);

  useEffect(() => {
    if (estado?.ok) {
      setAberto(false);
      setTipo("despesa");
      setCategoria("alimentacao");
      toast.success("Transação criada.");
    }
  }, [estado]);

  return (
    <Dialog open={aberto} onOpenChange={setAberto}>
      <DialogTrigger
        render={
          <Button size="sm" className="gap-1.5">
            <Plus className="h-4 w-4" />
            Nova transação
          </Button>
        }
      />
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Nova transação</DialogTitle>
          <DialogDescription>
            Preencha os dados da {tipo === "receita" ? "receita" : "despesa"}.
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
            <Label htmlFor="descricao-novo">Descrição</Label>
            <Input
              id="descricao-novo"
              name="descricao"
              maxLength={200}
              placeholder="Ex: Mercado da semana"
              required
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="space-y-2">
              <Label htmlFor="valor-novo">Valor (R$)</Label>
              <Input
                id="valor-novo"
                name="valor"
                type="number"
                step="0.01"
                min="0.01"
                placeholder="0,00"
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="data-novo">Data</Label>
              <Input
                id="data-novo"
                name="data"
                type="date"
                defaultValue={hojeISO()}
                required
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="categoria-novo">Categoria</Label>
            <Select value={categoria} onValueChange={(v) => v && setCategoria(v)}>
              <SelectTrigger id="categoria-novo" className="w-full">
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
              onClick={() => setAberto(false)}
            >
              Cancelar
            </Button>
            <Button type="submit" disabled={pendente}>
              {pendente && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
              Adicionar
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
