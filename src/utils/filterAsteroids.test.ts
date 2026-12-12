import { describe, expect, it } from "vitest";
import type { Asteroid } from "../types/asteroid";
import { filterAsteroids, summarizeAsteroids } from "./filterAsteroids";
const base = { diameterMinKm: 0.1, isHazardous: false };
const data: Asteroid[] = [
  {
    ...base,
    id: "a",
    name: "Alpha",
    diameterMaxKm: 2,
    missDistanceKm: 30,
    closeApproachDate: "2026-12-10",
  },
  {
    ...base,
    id: "b",
    name: "ALPHA two",
    diameterMaxKm: 4,
    missDistanceKm: 10,
    closeApproachDate: "2026-12-10",
    isHazardous: true,
  },
  {
    ...base,
    id: "c",
    name: "Beta",
    diameterMaxKm: 8,
    missDistanceKm: 20,
    closeApproachDate: "2026-12-09",
  },
];
// Confere cada regra de busca, ordenação e resumo sem alterar a entrada.
describe("Controles do catálogo", () => {
  it("busca sem diferenciar maiúsculas", () => {
    expect(filterAsteroids(data, "aLpHa", "", "distance").map((a) => a.id)).toEqual(["b", "a"]);
  });
  it("combina busca, dia e ordenação", () => {
    expect(filterAsteroids(data, "alpha", "2026-12-10", "size").map((a) => a.id)).toEqual([
      "b",
      "a",
    ]);
    expect(filterAsteroids(data, "beta", "2026-12-10", "size")).toEqual([]);
  });
  it("ordena distância crescente", () => {
    expect(filterAsteroids(data, "", "", "distance").map((a) => a.id)).toEqual(["b", "c", "a"]);
  });
  it("ordena diâmetro máximo decrescente", () => {
    expect(filterAsteroids(data, "", "", "size").map((a) => a.id)).toEqual(["c", "b", "a"]);
  });
  it("ordena data crescente", () => {
    expect(filterAsteroids(data, "", "", "date").map((a) => a.id)).toEqual(["c", "a", "b"]);
  });
  it("não modifica o array original", () => {
    const before = [...data];
    expect(filterAsteroids(data, "", "", "distance")).not.toBe(data);
    expect(data).toEqual(before);
  });
  it("resume apenas resultados exibidos", () => {
    expect(summarizeAsteroids(filterAsteroids(data, "alpha", "", "date"))).toEqual({
      total: 2,
      hazardous: 1,
      closest: data[1],
    });
  });
  it("trata nenhum resultado", () => {
    expect(summarizeAsteroids([])).toEqual({ total: 0, hazardous: 0, closest: null });
  });
});
