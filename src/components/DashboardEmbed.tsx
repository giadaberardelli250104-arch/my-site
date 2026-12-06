import type { ReactNode } from 'react';
import styles from './DashboardEmbed.module.css';

export const DASHBOARD_EMBED_ID = 'dashboard-embed';

interface DashboardEmbedProps {
  /** Indirizzo di una dashboard pubblicata esternamente: viene caricata in un iframe. */
  src?: string | null;
  /** Titolo accessibile dell'iframe. */
  title?: string;
  /** In alternativa a `src`: il componente della dashboard da mostrare nel contenitore. */
  children?: ReactNode;
}

/**
 * Contenitore della dashboard interattiva.
 * - con `children` mostra il componente fornito;
 * - con `src` incorpora la dashboard esterna in un iframe;
 * - senza nessuno dei due resta uno spazio vuoto predisposto.
 */
export function DashboardEmbed({ src, title = 'Dashboard interattiva', children }: DashboardEmbedProps) {
  const mode = children ? 'component' : src ? 'iframe' : 'empty';

  return (
    <div id={DASHBOARD_EMBED_ID} className={`${styles.frame} ${styles[mode]}`} data-embed-mode={mode}>
      <div className={styles.bar}>
        <span className={styles.barTitle}>
          <svg viewBox="0 0 20 20" aria-hidden="true">
            <path d="M3.5 3.5h5.5v7H3.5zM11 3.5h5.5v4H11zM11 9.5h5.5v7H11zM3.5 12.5h5.5v4H3.5z" />
          </svg>
          Area dashboard
        </span>
        {mode === 'iframe' && src && (
          <a className={styles.barLink} href={src} target="_blank" rel="noopener noreferrer">
            Apri in una nuova scheda
            <span className="visually-hidden"> (si apre in una nuova scheda)</span>
          </a>
        )}
      </div>

      <div className={styles.viewport}>
        {mode === 'component' && children}

        {mode === 'iframe' && src && (
          <iframe
            className={styles.iframe}
            src={src}
            title={title}
            loading="lazy"
            allow="fullscreen"
            allowFullScreen
            referrerPolicy="strict-origin-when-cross-origin"
          />
        )}

        {mode === 'empty' && (
          <div className={styles.placeholder}>
            <span className={styles.corner} data-pos="tl" aria-hidden="true" />
            <span className={styles.corner} data-pos="tr" aria-hidden="true" />
            <span className={styles.corner} data-pos="bl" aria-hidden="true" />
            <span className={styles.corner} data-pos="br" aria-hidden="true" />
            <p className={styles.placeholderText}>Spazio riservato alla dashboard interattiva</p>
          </div>
        )}
      </div>
    </div>
  );
}
