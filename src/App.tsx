import { AsteroidCatalog } from "./components/AsteroidCatalog";
import { MissionStats } from "./components/MissionStats";
import { ObservationIntro } from "./components/ObservationIntro";
import { SiteHeader } from "./components/SiteHeader";
import { Starfield } from "./components/Starfield";
import { useAsteroids } from "./hooks/useAsteroids";

// Componente raiz: monta a página e é o único lugar que busca os dados.
// Os dados descem para os componentes filhos por props.
export default function App() {
  const { asteroids, isLoading, error, refetch } = useAsteroids();
  const showStats = !isLoading && !error && asteroids.length > 0;

  return (
    <div className="wanderer-app" id="top">
      <Starfield />
      <SiteHeader />

      <main className="page-container">
        <ObservationIntro />
        {showStats && <MissionStats asteroids={asteroids} />}
        <AsteroidCatalog
          asteroids={asteroids}
          isLoading={isLoading}
          error={error}
          onRetry={refetch}
        />
      </main>

      <footer className="site-footer">
        <div className="page-container footer-inner">
          <span>
            Wanderer{" "}
            <span className="footer-description">A little perspective on our place in space.</span>
          </span>
          <span className="footer-note">OBSERVE. UNDERSTAND. WONDER.</span>
        </div>
      </footer>
    </div>
  );
}
