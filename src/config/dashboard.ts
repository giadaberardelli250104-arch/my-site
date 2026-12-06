/**
 * Configurazione dell'integrazione della dashboard.
 *
 * Per collegare la dashboard è sufficiente UNA di queste modifiche:
 *  1. impostare la variabile d'ambiente VITE_DASHBOARD_URL (file .env, impostazioni
 *     dell'hosting o "variable" del repository GitHub) con l'indirizzo di incorporamento;
 *  2. oppure scrivere l'indirizzo direttamente in `url` qui sotto;
 *  3. oppure passare il componente React della dashboard come contenuto di
 *     <DashboardEmbed> in src/pages/Dashboard.tsx.
 *
 * Indirizzi di incorporamento tipici:
 *  - Power BI:  "File → Incorpora report → Pubblica sul Web" → https://app.powerbi.com/view?r=...
 *  - Tableau:   Tableau Public → "Condividi" → https://public.tableau.com/views/<cartella>/<foglio>?:showVizHome=no&:embed=true
 *  - Altre applicazioni web (Shiny, Streamlit, Observable, Looker Studio…): l'indirizzo pubblico dell'app.
 */

export type DashboardProvider = 'powerbi' | 'tableau' | 'web';

const url = import.meta.env.VITE_DASHBOARD_URL?.trim() || null;

/** Riconosce la piattaforma dall'indirizzo, per l'etichetta e le proporzioni del riquadro. */
function detectProvider(address: string | null): DashboardProvider {
  if (!address) return 'web';
  if (/powerbi\.com/i.test(address)) return 'powerbi';
  if (/tableau/i.test(address)) return 'tableau';
  return 'web';
}

export const PROVIDER_LABEL: Record<DashboardProvider, string> = {
  powerbi: 'Microsoft Power BI',
  tableau: 'Tableau',
  web: 'Applicazione web',
};

export const DASHBOARD_CONFIG = {
  url,
  provider: detectProvider(url),
  title: 'Global Health Dashboard — salute globale: spesa sanitaria, risorse ed esiti (2000–2023)',
};
