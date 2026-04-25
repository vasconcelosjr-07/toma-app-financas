"use client";

import { Cell, Pie, PieChart, ResponsiveContainer, Tooltip } from "recharts";
import { corCategoria, nomeCategoria } from "@/lib/categorias";
import { formatarMoeda } from "@/lib/formato";

type Props = {
  dados: { categoria: string; total: number }[];
};

export function GraficoCategoria({ dados }: Props) {
  if (!dados.length) {
    return (
      <div className="flex h-72 items-center justify-center text-sm text-muted-foreground">
        Sem despesas neste período.
      </div>
    );
  }

  const dadosGrafico = dados.map((d) => ({
    nome: nomeCategoria(d.categoria),
    valor: d.total,
    cor: corCategoria(d.categoria),
  }));

  return (
    <div className="h-72 w-full">
      <ResponsiveContainer width="100%" height="100%">
        <PieChart>
          <Pie
            data={dadosGrafico}
            dataKey="valor"
            nameKey="nome"
            cx="50%"
            cy="50%"
            innerRadius={60}
            outerRadius={100}
            paddingAngle={2}
          >
            {dadosGrafico.map((d, i) => (
              <Cell
                key={i}
                fill={d.cor}
                stroke="var(--card)"
                strokeWidth={2}
              />
            ))}
          </Pie>
          <Tooltip
            formatter={(valor) => formatarMoeda(Number(valor))}
            contentStyle={{
              borderRadius: 8,
              background: "var(--popover)",
              color: "var(--popover-foreground)",
              border: "1px solid var(--border)",
              fontSize: 13,
            }}
            itemStyle={{ color: "var(--popover-foreground)" }}
          />
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
}
