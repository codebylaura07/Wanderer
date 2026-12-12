// Ponto de entrada: é o primeiro arquivo que o navegador executa.
// Ele carrega os estilos e manda o React desenhar o <App /> dentro da <div id="root">
// que está no index.html.
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App";

const rootElement = document.getElementById("root");
if (!rootElement) {
  throw new Error('Element "#root" not found in index.html.');
}

// StrictMode ativa avisos extras do React durante o desenvolvimento.
createRoot(rootElement).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
