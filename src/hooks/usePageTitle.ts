import { useEffect } from 'react';

const SITE = 'Global Health';

/** Imposta il titolo della scheda del browser per la pagina corrente. */
export function usePageTitle(title?: string) {
  useEffect(() => {
    document.title = title ? `${title} — ${SITE}` : `${SITE} — Analisi degli andamenti mondiali 2000–2023`;
  }, [title]);
}
