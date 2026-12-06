/// <reference types="vite/client" />

interface ImportMetaEnv {
  /** Indirizzo della dashboard da incorporare nella pagina /dashboard (facoltativo). */
  readonly VITE_DASHBOARD_URL?: string;
  /** "memory" per le anteprime in un frame; altrimenti BrowserRouter. */
  readonly VITE_ROUTER?: 'memory' | 'browser';
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
