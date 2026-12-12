// Estados da lista que não são "a lista em si": carregando, erro e vazio.

// Cards cinzas (skeleton) mostrados enquanto os dados da NASA não chegam.
export function AsteroidSkeletons() {
  return (
    <div role="status" aria-label="Loading asteroids" aria-busy="true">
      <span className="sr-only">Loading the last seven days from NASA…</span>
      <div className="asteroid-grid">
        {Array.from({ length: 8 }, (_, index) => (
          <div className="asteroid-card skeleton-card" key={index} aria-hidden="true">
            <div className="skeleton-line skeleton-short" />
            <div className="skeleton-line skeleton-title" />
            <div className="skeleton-line skeleton-badge" />
            <div className="skeleton-line skeleton-label" />
            <div className="skeleton-line" />
            <div className="skeleton-line skeleton-label" />
            <div className="skeleton-line" />
            <div className="skeleton-footer">
              <div className="skeleton-line skeleton-short" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

type CatalogMessageProps = {
  title: string;
  detail: string;
  actionLabel: string;
  onAction: () => void;
  isError?: boolean; // "?" = propriedade opcional
};

// Mensagem com um botão de ação. Usada para o erro ("Try again")
// e para a busca sem resultados ("Clear filters").
export function CatalogMessage({
  title,
  detail,
  actionLabel,
  onAction,
  isError = false,
}: CatalogMessageProps) {
  // role="alert" faz leitores de tela anunciarem o erro na hora.
  return (
    <div className="catalog-message" role={isError ? "alert" : "status"}>
      <h3>{title}</h3>
      <p>{detail}</p>
      <button type="button" className="catalog-action" onClick={onAction}>
        {actionLabel}
      </button>
    </div>
  );
}
