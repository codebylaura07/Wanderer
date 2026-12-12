import { TriangleAlert } from "lucide-react";
import type { Asteroid } from "../types/asteroid";
import { formatApproachDate, formatDiameter, formatDistance } from "../utils/format";
import { averageDiameterInMeters, getSizeComparison } from "../utils/sizeComparison";

type AsteroidCardProps = {
  asteroid: Asteroid;
  index: number; // posição na lista, usada para numerar o card ("OBJECT 01")
};

// Card de um asteroide: nome, aviso de perigo, diâmetro, comparação de tamanho,
// distância da Terra e data da passagem.
export function AsteroidCard({ asteroid, index }: AsteroidCardProps) {
  const sizeComparison = getSizeComparison(
    averageDiameterInMeters(asteroid.diameterMinKm, asteroid.diameterMaxKm),
  );
  const objectNumber = String(index + 1).padStart(2, "0");

  return (
    <article className="asteroid-card" aria-labelledby={`name-${asteroid.id}`}>
      <div className="card-topline">
        <span className="object-number">OBJECT {objectNumber}</span>
        <span className="object-id">#{asteroid.id}</span>
      </div>

      <h3 id={`name-${asteroid.id}`}>{asteroid.name}</h3>

      {/* Aviso de perigo: muda o estilo e o texto conforme isHazardous. */}
      {asteroid.isHazardous ? (
        <div className="hazard-badge hazard-badge-danger">
          <TriangleAlert size={12} aria-hidden="true" />
          Potentially hazardous
        </div>
      ) : (
        <div className="hazard-badge hazard-badge-safe">
          <span className="neutral-dot" />
          Not hazardous
        </div>
      )}

      {/* <dl> é a lista de "termo e valor" do HTML: dt = rótulo, dd = valor. */}
      <dl className="asteroid-details">
        <div>
          <dt>Estimated diameter</dt>
          <dd>
            {formatDiameter(asteroid.diameterMinKm)} <span>–</span>{" "}
            {formatDiameter(asteroid.diameterMaxKm)} <span>km</span>
          </dd>
          {sizeComparison && <dd className="size-comparison">{sizeComparison}</dd>}
        </div>
        <div>
          <dt>Miss distance from Earth</dt>
          <dd className="distance-value">
            {formatDistance(asteroid.missDistanceKm)} <span>km</span>
          </dd>
        </div>
        <div className="approach-row">
          <dt>Close approach</dt>
          <dd>
            <time dateTime={asteroid.closeApproachDate}>
              {formatApproachDate(asteroid.closeApproachDate)}
            </time>
          </dd>
        </div>
      </dl>
    </article>
  );
}
