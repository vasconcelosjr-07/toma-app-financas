"use client";

import { useEffect, useState, useTransition } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { Search, X } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import { CATEGORIAS } from "@/lib/categorias";

const ANOS = (() => {
  const ano = new Date().getFullYear();
  return [ano - 2, ano - 1, ano, ano + 1];
})();

const MESES = [
  "Janeiro",
  "Fevereiro",
  "Março",
  "Abril",
  "Maio",
  "Junho",
  "Julho",
  "Agosto",
  "Setembro",
  "Outubro",
  "Novembro",
  "Dezembro",
];

export function FiltrosTransacoes() {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const [, iniciarTransicao] = useTransition();

  const buscaInicial = searchParams.get("busca") ?? "";
  const [busca, setBusca] = useState(buscaInicial);

  const mes = searchParams.get("mes") ?? String(new Date().getMonth() + 1);
  const ano = searchParams.get("ano") ?? String(new Date().getFullYear());
  const categoria = searchParams.get("categoria") ?? "todas";

  function atualizarParam(chave: string, valor: string | null) {
    const params = new URLSearchParams(searchParams.toString());
    if (valor && valor !== "todas") params.set(chave, valor);
    else params.delete(chave);
    iniciarTransicao(() => {
      router.replace(`${pathname}?${params.toString()}`);
    });
  }

  // Debounce da busca por descrição (espera o usuário parar de digitar)
  useEffect(() => {
    const t = setTimeout(() => {
      if (busca === buscaInicial) return;
      const params = new URLSearchParams(searchParams.toString());
      if (busca) params.set("busca", busca);
      else params.delete("busca");
      iniciarTransicao(() => {
        router.replace(`${pathname}?${params.toString()}`);
      });
    }, 300);
    return () => clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [busca]);

  function limparFiltros() {
    setBusca("");
    iniciarTransicao(() => {
      router.replace(pathname);
    });
  }

  const temFiltrosAtivos =
    !!searchParams.get("busca") ||
    !!searchParams.get("categoria") ||
    !!searchParams.get("mes") ||
    !!searchParams.get("ano");

  return (
    <div className="grid grid-cols-1 gap-3 rounded-xl border bg-background p-4 sm:grid-cols-12">
      <div className="sm:col-span-3">
        <Label htmlFor="filtro-mes" className="mb-1.5 block text-xs">
          Mês
        </Label>
        <Select value={mes} onValueChange={(v) => atualizarParam("mes", v)}>
          <SelectTrigger id="filtro-mes" className="w-full">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            {MESES.map((nome, i) => (
              <SelectItem key={i + 1} value={String(i + 1)}>
                {nome}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>
      <div className="sm:col-span-2">
        <Label htmlFor="filtro-ano" className="mb-1.5 block text-xs">
          Ano
        </Label>
        <Select value={ano} onValueChange={(v) => atualizarParam("ano", v)}>
          <SelectTrigger id="filtro-ano" className="w-full">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            {ANOS.map((a) => (
              <SelectItem key={a} value={String(a)}>
                {a}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>
      <div className="sm:col-span-3">
        <Label htmlFor="filtro-categoria" className="mb-1.5 block text-xs">
          Categoria
        </Label>
        <Select
          value={categoria}
          onValueChange={(v) => atualizarParam("categoria", v)}
        >
          <SelectTrigger id="filtro-categoria" className="w-full">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="todas">Todas</SelectItem>
            {CATEGORIAS.map((c) => (
              <SelectItem key={c.id} value={c.id}>
                {c.nome}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>
      <div className="sm:col-span-3">
        <Label htmlFor="filtro-busca" className="mb-1.5 block text-xs">
          Busca
        </Label>
        <div className="relative">
          <Search className="pointer-events-none absolute left-2.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            id="filtro-busca"
            value={busca}
            onChange={(e) => setBusca(e.target.value)}
            placeholder="descrição..."
            className="pl-8"
          />
        </div>
      </div>
      <div className="flex items-end sm:col-span-1">
        {temFiltrosAtivos && (
          <Button
            type="button"
            variant="ghost"
            size="sm"
            className="w-full gap-1"
            onClick={limparFiltros}
            title="Limpar filtros"
          >
            <X className="h-4 w-4" />
            Limpar
          </Button>
        )}
      </div>
    </div>
  );
}
