// Configuração do Vite (servidor de desenvolvimento e build) e do Vitest (testes).
import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import { defineConfig } from "vitest/config";

export default defineConfig({
  // react(): entende arquivos .tsx/JSX. tailwindcss(): processa o Tailwind no index.css.
  plugins: [react(), tailwindcss()],
  test: {
    // jsdom simula um navegador para testar o hook sem abrir um navegador de verdade.
    environment: "jsdom",
    include: ["src/**/*.test.{ts,tsx}"],
  },
});
