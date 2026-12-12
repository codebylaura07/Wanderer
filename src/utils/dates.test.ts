import { describe, expect, it } from "vitest";
import { getLastSevenDayList, getLastSevenDays } from "./dates";

// Verifica a janela inclusiva de sete dias e as mudanças de calendário.
describe("Janela do feed", () => {
  it("inclui hoje e os seis dias anteriores", () => {
    expect(getLastSevenDays(new Date("2026-12-10T18:00:00Z"))).toEqual({
      startDate: "2026-12-04",
      endDate: "2026-12-10",
    });
  });
  it("atravessa a mudança do ano", () => {
    expect(getLastSevenDays(new Date("2026-01-03T00:00:00Z"))).toEqual({
      startDate: "2025-12-28",
      endDate: "2026-01-03",
    });
  });
});

// Verifica a lista de dias usada nos botões do filtro.
describe("Lista dos sete dias", () => {
  it("devolve os 7 dias em ordem, do mais antigo ao mais recente", () => {
    expect(getLastSevenDayList(new Date("2026-12-10T18:00:00Z"))).toEqual([
      "2026-12-04",
      "2026-12-05",
      "2026-12-06",
      "2026-12-07",
      "2026-12-08",
      "2026-12-09",
      "2026-12-10",
    ]);
  });
});
