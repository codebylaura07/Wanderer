import { useMemo, useState } from "react";
import type { Asteroid } from "../types/asteroid";
import { filterAsteroids, summarizeAsteroids, type AsteroidSort } from "../utils/filterAsteroids";
import { getLastSevenDayList } from "../utils/dates";
import { formatDistance } from "../utils/format";
import { AsteroidCard } from "./AsteroidCard";
import { AsteroidSkeletons, CatalogMessage } from "./CatalogStates";
import { AsteroidToolbar } from "./AsteroidToolbar";

type AsteroidCatalogProps = {
  asteroids: Asteroid[];
  isLoading: boolean;
  error: string | null;
  onRetry: () => void;
};

// Seção principal: controles + lista de cards.
// Guarda o estado da busca, do dia e da ordenação, e decide o que mostrar:
// carregando, erro, nenhum resultado ou a lista.
export function AsteroidCatalog({ asteroids, isLoading, error, onRetry }: AsteroidCatalogProps) {
  const [query, setQuery] = useState("");
  const [day, setDay] = useState(""); // "" = todos os dias
  const [sort, setSort] = useState<AsteroidSort>("distance");

  // Os 7 dias dos botões. useMemo com [] calcula só uma vez.
  const days = useMemo(() => getLastSevenDayList(), []);

  // A lista filtrada e ordenada. useMemo evita recalcular quando nada mudou:
  // só refaz a conta se a lista, a busca, o dia ou a ordenação mudarem.
  const visible = useMemo(
    () => filterAsteroids(asteroids, query, day, sort),
    [asteroids, query, day, sort],
  );
  const summary = useMemo(() => summarizeAsteroids(visible), [visible]);

  const clearFilters = () => {
    setQuery("");
    setDay("");
  };

  const isReady = !isLoading && !error;
  const countLabel = isReady ? String(visible.length).padStart(2, "0") : "—";

  return (
    <section className="catalog" aria-labelledby="catalog-title">
      <div className="catalog-heading">
        <div>
          <h2 id="catalog-title">Close approaches</h2>
          <p>NASA NeoWs · Today and the six previous days.</p>
        </div>
        <span className="catalog-count">{countLabel} OBJECTS</span>
      </div>

      <AsteroidToolbar
        query={query}
        day={day}
        sort={sort}
        days={days}
        disabled={!isReady}
        onQueryChange={setQuery}
        onDayChange={setDay}
        onSortChange={setSort}
      />

      {isReady && (
        <p className="filtered-summary" role="status">
          {summary.total} shown <span>·</span> {summary.hazardous} potentially hazardous{" "}
          <span>·</span>{" "}
          {summary.closest ? (
            <>
              Closest: <strong>{summary.closest.name}</strong> (
              {formatDistance(summary.closest.missDistanceKm)} km)
            </>
          ) : (
            "Closest: —"
          )}
        </p>
      )}

      {/* Renderização condicional: mostra um bloco diferente para cada situação. */}
      {isLoading ? (
        <AsteroidSkeletons />
      ) : error ? (
        <CatalogMessage
          title="Could not reach NASA. Please try again."
          detail={error}
          actionLabel="Try again"
          onAction={onRetry}
          isError
        />
      ) : visible.length === 0 ? (
        <CatalogMessage
          title={
            asteroids.length > 0
              ? "No asteroids match your search"
              : "No asteroids found for the last seven days"
          }
          detail="Try another name or day, or clear your filters to see all available objects."
          actionLabel="Clear filters"
          onAction={clearFilters}
        />
      ) : (
        <>
          <div className="asteroid-grid">
            {/* .map transforma cada asteroide em um card. "key" ajuda o React
                a saber qual card é qual quando a lista muda. */}
            {visible.map((asteroid, index) => (
              <AsteroidCard
                key={`${asteroid.id}-${asteroid.closeApproachDate}`}
                asteroid={asteroid}
                index={index}
              />
            ))}
          </div>
          <p className="catalog-end">
            END OF RESULTS <span>·</span> {visible.length} OF {asteroids.length} OBJECTS
          </p>
        </>
      )}
    </section>
  );
}
