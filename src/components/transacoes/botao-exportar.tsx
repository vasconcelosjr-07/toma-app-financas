"use client";

import { Download } from "lucide-react";
import { Button } from "@/components/ui/button";
import { nomeCategoria } from "@/lib/categorias";
import type { Transacao } from "@/lib/tipos";

function escaparCSV(valor: string | number): string {
  const s = String(valor ?? "");
  if (/[",\n;]/.test(s)) return `"${s.replace(/"/g, '""')}"`;
  return s;
}

export function BotaoExportar({
  transacoes,
}: {
  transacoes: Transacao[];
}) {
  function baixar() {
    if (!transacoes.length) return;
    const cabecalho = ["Data", "Tipo", "Categoria", "Descrição", "Valor"];
    const linhas = transacoes.map((t) => {
      const sinal = t.tipo === "despesa" ? -1 : 1;
      const valorComSinal = (sinal * Number(t.valor))
        .toFixed(2)
        .replace(".", ",");
      return [
        t.data,
        t.tipo,
        nomeCategoria(t.categoria),
        t.descricao,
        valorComSinal,
      ];
    });
    const csv = [cabecalho, ...linhas]
      .map((linha) => linha.map(escaparCSV).join(";"))
      .join("\n");
    // BOM para o Excel reconhecer UTF-8
    const blob = new Blob(["﻿" + csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `transacoes_${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  }

  return (
    <Button
      type="button"
      variant="outline"
      size="sm"
      onClick={baixar}
      disabled={!transacoes.length}
      className="gap-1.5"
    >
      <Download className="h-4 w-4" />
      Exportar CSV
    </Button>
  );
}
