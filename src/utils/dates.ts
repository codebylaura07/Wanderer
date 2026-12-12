// Datas usadas para consultar a NASA e para os botões de dia.
// Trabalhamos em UTC porque o calendário da NASA é em UTC; assim o dia
// não muda dependendo do fuso horário de quem abre o site.

// Converte uma data para o texto "AAAA-MM-DD", formato que a API exige.
function toIsoDay(date: Date): string {
  return date.toISOString().slice(0, 10);
}

// Devolve o período de hoje e dos 6 dias anteriores (7 dias no total,
// o máximo que a API aceita numa consulta).
export function getLastSevenDays(today = new Date()): { startDate: string; endDate: string } {
  const start = new Date(today);
  start.setUTCDate(start.getUTCDate() - 6);
  return { startDate: toIsoDay(start), endDate: toIsoDay(today) };
}

// Devolve a lista dos 7 dias, do mais antigo ao mais recente,
// usada para desenhar os botões do filtro por dia.
export function getLastSevenDayList(today = new Date()): string[] {
  const { startDate } = getLastSevenDays(today);
  return Array.from({ length: 7 }, (_, index) => {
    const day = new Date(`${startDate}T00:00:00Z`);
    day.setUTCDate(day.getUTCDate() + index);
    return toIsoDay(day);
  });
}
