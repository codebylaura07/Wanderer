import { describe, expect, it } from "vitest";
import { formatApproachDate, formatDayLabel, formatDiameter, formatDistance } from "./format";

// Confere a apresentação das medidas e das datas para leitores em inglês.
describe("Formatação dos asteroides", () => {
  it("separa milhares com vírgulas", () => {
    expect(formatDistance(7482193)).toBe("7,482,193");
  });
  it("preserva a precisão dos diâmetros pequenos", () => {
    expect(formatDiameter(0.004)).toBe("0.004");
    expect(formatDiameter(0.15)).toBe("0.15");
  });
  it("mantém o dia da passagem em UTC", () => {
    expect(formatApproachDate("2026-11-24")).toBe("Nov 24, 2026");
  });
  it("monta o rótulo curto dos botões de dia", () => {
    expect(formatDayLabel("2026-12-07")).toBe("Mon 07");
  });
});
