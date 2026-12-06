/**
 * Configurazione dell'integrazione della dashboard.
 *
 * Per collegare la dashboard è sufficiente UNA di queste modifiche:
 *  1. impostare la variabile d'ambiente VITE_DASHBOARD_URL (file .env o
 *     impostazioni dell'hosting) con l'indirizzo della dashboard pubblicata;
 *  2. oppure scrivere l'indirizzo direttamente in `url` qui sotto;
 *  3. oppure, per integrare il codice della dashboard nel sito, passare il
 *     componente come contenuto di <DashboardEmbed> in src/pages/Dashboard.tsx.
 */
export const DASHBOARD_CONFIG = {
  url: import.meta.env.VITE_DASHBOARD_URL?.trim() || null,
  title: 'Global Health Dashboard — salute globale: spesa sanitaria, risorse ed esiti (2000–2023)',
};
