"use client";

import { useTransition } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Label } from "@/components/ui/label";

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

export function FiltroMes() {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const [, iniciarTransicao] = useTransition();

  const mes = searchParams.get("mes") ?? String(new Date().getMonth() + 1);
  const ano = searchParams.get("ano") ?? String(new Date().getFullYear());

  function atualizar(chave: string, valor: string | null) {
    if (!valor) return;
    const params = new URLSearchParams(searchParams.toString());
    params.set(chave, valor);
    iniciarTransicao(() => {
      router.replace(`${pathname}?${params.toString()}`);
    });
  }

  return (
    <div className="flex flex-col gap-2 sm:flex-row sm:items-end">
      <div className="flex-1">
        <Label htmlFor="dash-mes" className="mb-1.5 block text-xs">
          Mês
        </Label>
        <Select value={mes} onValueChange={(v) => atualizar("mes", v)}>
          <SelectTrigger id="dash-mes" className="w-full sm:w-[180px]">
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
      <div>
        <Label htmlFor="dash-ano" className="mb-1.5 block text-xs">
          Ano
        </Label>
        <Select value={ano} onValueChange={(v) => atualizar("ano", v)}>
          <SelectTrigger id="dash-ano" className="w-full sm:w-[120px]">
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
    </div>
  );
}
