import { BrandMark } from "./BrandMark";

// Barra do topo com a marca do Wanderer e a fonte dos dados.
export function SiteHeader() {
  return (
    <header className="site-header">
      <div className="page-container header-inner">
        <a href="#top" className="brand" aria-label="Wanderer home">
          <BrandMark className="brand-mark" />
          <span>Wanderer</span>
        </a>
        <span className="data-source">
          <span className="status-dot" />
          NASA NeoWs
        </span>
      </div>
    </header>
  );
}
