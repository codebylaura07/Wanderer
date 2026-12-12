import { Search } from "lucide-react";
import type { AsteroidSort } from "../utils/filterAsteroids";
import { formatDayLabel } from "../utils/format";

type AsteroidToolbarProps = {
  query: string;
  day: string;
  sort: AsteroidSort;
  days: string[];
  disabled: boolean;
  // Funções recebidas do componente pai, chamadas quando o usuário mexe nos controles.
  onQueryChange: (value: string) => void;
  onDayChange: (value: string) => void;
  onSortChange: (value: AsteroidSort) => void;
};

// Barra de controles: busca por nome, ordenação e botões de filtro por dia.
// Este componente não guarda estado: só mostra os valores e avisa o pai das mudanças.
export function AsteroidToolbar({
  query,
  day,
  sort,
  days,
  disabled,
  onQueryChange,
  onDayChange,
  onSortChange,
}: AsteroidToolbarProps) {
  return (
    <div className="asteroid-toolbar">
      <div className="toolbar-top">
        {/* Input "controlado": o valor vem do estado e cada tecla avisa o pai. */}
        <label className="asteroid-search">
          <Search size={16} aria-hidden="true" />
          <input
            type="search"
            aria-label="Search by asteroid name"
            placeholder="Search by asteroid name"
            value={query}
            onChange={(event) => onQueryChange(event.target.value)}
            disabled={disabled}
          />
        </label>

        <label className="asteroid-sort">
          <span>Sort by</span>
          <select
            aria-label="Sort asteroids"
            value={sort}
            onChange={(event) => onSortChange(event.target.value as AsteroidSort)}
            disabled={disabled}
          >
            <option value="distance">Distance · closest first</option>
            <option value="size">Size · largest first</option>
            <option value="date">Date · earliest first</option>
          </select>
        </label>
      </div>

      {/* aria-pressed indica, para leitores de tela, qual botão está ativo. */}
      <div className="day-filter" role="group" aria-label="Filter by close approach day">
        <button
          type="button"
          aria-pressed={day === ""}
          onClick={() => onDayChange("")}
          disabled={disabled}
        >
          All
        </button>
        {days.map((date) => (
          <button
            type="button"
            key={date}
            aria-pressed={day === date}
            onClick={() => onDayChange(date)}
            disabled={disabled}
          >
            {formatDayLabel(date)}
          </button>
        ))}
      </div>
    </div>
  );
}
