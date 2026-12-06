/// <reference types="vite/client" />

interface ImportMetaEnv {
  /** Indirizzo della dashboard da incorporare nella pagina /dashboard (facoltativo). */
  readonly VITE_DASHBOARD_URL?: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
