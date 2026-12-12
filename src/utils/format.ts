// Funções que transformam números e datas em texto para a tela.
// Intl é a ferramenta nativa do JavaScript para formatar por idioma.

// 7482193 → "7,482,193" (separador de milhares em inglês, sem casas decimais).
export function formatDistance(value: number): string {
  return new Intl.NumberFormat("en-US", { maximumFractionDigits: 0 }).format(value);
}

// 0.004 → "0.004" e 0.15 → "0.15": mantém a precisão dos asteroides pequenos.
export function formatDiameter(value: number): string {
  return new Intl.NumberFormat("en-US", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 3,
  }).format(value);
}

// "2026-11-24" → "Nov 24, 2026". Em UTC para o dia não mudar entre fusos.
export function formatApproachDate(value: string): string {
  return new Intl.DateTimeFormat("en-US", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(`${value}T00:00:00Z`));
}

// "2026-12-07" → "Mon 07". Texto curto usado nos botões do filtro por dia.
export function formatDayLabel(value: string): string {
  const weekday = new Intl.DateTimeFormat("en-US", { weekday: "short", timeZone: "UTC" }).format(
    new Date(`${value}T00:00:00Z`),
  );
  return `${weekday} ${value.slice(8)}`;
}
