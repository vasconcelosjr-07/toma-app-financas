const FORMATADOR_MOEDA = new Intl.NumberFormat("pt-BR", {
  style: "currency",
  currency: "BRL",
});

export function formatarMoeda(valor: number): string {
  return FORMATADOR_MOEDA.format(valor);
}

export function formatarData(iso: string): string {
  // ISO 'YYYY-MM-DD' interpretado como data local (sem fuso UTC)
  const [ano, mes, dia] = iso.split("-").map(Number);
  const data = new Date(ano, (mes ?? 1) - 1, dia ?? 1);
  return data.toLocaleDateString("pt-BR");
}

export function formatarMesAno(ano: number, mes: number): string {
  const data = new Date(ano, mes - 1, 1);
  const texto = data.toLocaleDateString("pt-BR", {
    month: "long",
    year: "numeric",
  });
  return texto.charAt(0).toUpperCase() + texto.slice(1);
}

export function hojeISO(): string {
  const hoje = new Date();
  const ano = hoje.getFullYear();
  const mes = String(hoje.getMonth() + 1).padStart(2, "0");
  const dia = String(hoje.getDate()).padStart(2, "0");
  return `${ano}-${mes}-${dia}`;
}

export function intervaloDoMes(ano: number, mes: number) {
  const primeiroDia = new Date(ano, mes - 1, 1);
  const ultimoDia = new Date(ano, mes, 0);
  const fmt = (d: Date) =>
    `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(
      d.getDate(),
    ).padStart(2, "0")}`;
  return { inicio: fmt(primeiroDia), fim: fmt(ultimoDia) };
}
