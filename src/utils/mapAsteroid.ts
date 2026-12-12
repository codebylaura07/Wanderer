import type { Asteroid } from "../types/asteroid";
import type { NasaAsteroid } from "../types/nasa";

// Converte um asteroide do formato da NASA para o formato do nosso app.
// É uma função pura: recebe um objeto e devolve outro, sem efeitos colaterais.
export function mapAsteroid(raw: NasaAsteroid): Asteroid {
  // Usamos a primeira passagem da lista, que é a do período consultado.
  const approach = raw.close_approach_data[0];
  if (!approach) {
    throw new Error("NASA returned an object without close approach data.");
  }

  // A distância vem como texto ("7482193.47"); Number() transforma em número.
  const missDistanceKm = Number(approach.miss_distance.kilometers);
  if (!approach.miss_distance.kilometers.trim() || !Number.isFinite(missDistanceKm)) {
    throw new Error("NASA returned an invalid miss distance.");
  }

  return {
    id: raw.id,
    name: raw.name,
    diameterMinKm: raw.estimated_diameter.kilometers.estimated_diameter_min,
    diameterMaxKm: raw.estimated_diameter.kilometers.estimated_diameter_max,
    missDistanceKm,
    closeApproachDate: approach.close_approach_date,
    isHazardous: raw.is_potentially_hazardous_asteroid,
  };
}
