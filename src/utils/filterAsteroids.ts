import type { Asteroid } from "../types/asteroid";

// As três ordenações possíveis. Um "union type": só aceita um destes textos.
export type AsteroidSort = "distance" | "size" | "date";

// Regras de comparação usadas pelo .sort().
// Resultado negativo = "a" vem antes; positivo = "b" vem antes.
const compareBy: Record<AsteroidSort, (a: Asteroid, b: Asteroid) => number> = {
  distance: (a, b) => a.missDistanceKm - b.missDistanceKm, // mais perto primeiro
  size: (a, b) => b.diameterMaxKm - a.diameterMaxKm, // maior primeiro
  date: (a, b) => a.closeApproachDate.localeCompare(b.closeApproachDate), // mais antigo primeiro
};

// Aplica busca por nome + filtro por dia e depois ordena.
// day vazio ("") significa "todos os dias".
export function filterAsteroids(
  asteroids: Asteroid[],
  query: string,
  day: string,
  sort: AsteroidSort,
): Asteroid[] {
  const search = query.trim().toLowerCase();

  const filtered = asteroids.filter((asteroid) => {
    const matchesName = asteroid.name.toLowerCase().includes(search);
    const matchesDay = day === "" || asteroid.closeApproachDate === day;
    return matchesName && matchesDay;
  });

  // [...filtered] cria uma cópia: o .sort() altera a lista em que é chamado,
  // e não queremos mexer nos dados originais.
  return [...filtered].sort(compareBy[sort]);
}

// Resume a lista exibida: total, quantos são perigosos e qual passou mais perto.
export function summarizeAsteroids(asteroids: Asteroid[]) {
  let closest: Asteroid | null = null;
  for (const asteroid of asteroids) {
    if (closest === null || asteroid.missDistanceKm < closest.missDistanceKm) {
      closest = asteroid;
    }
  }

  return {
    total: asteroids.length,
    hazardous: asteroids.filter((asteroid) => asteroid.isHazardous).length,
    closest,
  };
}
