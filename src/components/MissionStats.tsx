import type { Asteroid } from "../types/asteroid";
import { formatDistance } from "../utils/format";

// Três números de destaque sobre a semana inteira (sem filtros):
// total de objetos, quantos são perigosos e a menor distância.
export function MissionStats({ asteroids }: { asteroids: Asteroid[] }) {
  const total = asteroids.length;
  const hazardous = asteroids.filter((asteroid) => asteroid.isHazardous).length;
  const closest = total > 0 ? Math.min(...asteroids.map((a) => a.missDistanceKm)) : null;

  return (
    <section className="mission-stats" aria-label="NASA dataset overview">
      <div className="stat">
        <span className="eyebrow">OBJECTS OBSERVED</span>
        <p>
          {String(total).padStart(2, "0")}
          <span>near-Earth objects</span>
        </p>
      </div>
      <div className="stat">
        <span className="eyebrow">POTENTIALLY HAZARDOUS</span>
        <p>
          {String(hazardous).padStart(2, "0")}
          <span>of {total} objects</span>
        </p>
      </div>
      <div className="stat">
        <span className="eyebrow">NEAREST APPROACH</span>
        <p className="closest-stat">
          {closest === null ? "—" : formatDistance(closest)}
          <span>km from Earth</span>
        </p>
      </div>
    </section>
  );
}
