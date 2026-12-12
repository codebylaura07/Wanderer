/// <reference types="vite/client" />

// Diz ao TypeScript quais variáveis de ambiente o app usa.
// Assim, import.meta.env.VITE_NASA_API_KEY fica tipada e com autocompletar.
interface ImportMetaEnv {
  readonly VITE_NASA_API_KEY?: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
