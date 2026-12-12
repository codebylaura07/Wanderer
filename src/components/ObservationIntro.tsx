import { Satellite } from "./Satellite";

// Apresentação do topo da página: título, subtítulo e o satélite ao lado
// (no celular, o CSS coloca o satélite embaixo do texto).
export function ObservationIntro() {
  return (
    <section className="observation-intro" aria-labelledby="intro-title">
      <div className="intro-copy">
        <p className="eyebrow intro-eyebrow">
          <span className="caption-line" />
          NEAR-EARTH OBSERVATORY
        </p>
        <h1 id="intro-title">
          Wanderer<span className="title-dot">.</span>
        </h1>
        <h2>Near-Earth objects. Last seven days.</h2>
        <p className="intro-description">
          A closer look at the small worlds passing our planet.
          <br className="desktop-break" /> Explore their size, distance, and closest approach.
        </p>
        <div className="observation-note">
          <span className="status-dot" />
          NASA close approach data · Updated on page load
        </div>
      </div>
      <Satellite />
    </section>
  );
}
