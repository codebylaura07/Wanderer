import { describe, expect, it } from "vitest";
import type { NasaAsteroid } from "../types/nasa";
import { mapAsteroid } from "./mapAsteroid";

// Confere a conversão das medidas e a escolha do primeiro encontro.
const raw: NasaAsteroid = {
  id: "123",
  name: "Test asteroid",
  estimated_diameter: { kilometers: { estimated_diameter_min: 0.1, estimated_diameter_max: 0.2 } },
  is_potentially_hazardous_asteroid: true,
  close_approach_data: [
    { close_approach_date: "2026-12-10", miss_distance: { kilometers: "7482193.5" } },
    { close_approach_date: "2026-12-11", miss_distance: { kilometers: "1" } },
  ],
};
describe("Conversão NASA", () => {
  it("converte a distância e usa apenas o primeiro encontro", () => {
    expect(mapAsteroid(raw)).toEqual({
      id: "123",
      name: "Test asteroid",
      diameterMinKm: 0.1,
      diameterMaxKm: 0.2,
      missDistanceKm: 7482193.5,
      closeApproachDate: "2026-12-10",
      isHazardous: true,
    });
  });
  it("recusa objetos sem encontro", () => {
    expect(() => mapAsteroid({ ...raw, close_approach_data: [] })).toThrow();
  });
});
