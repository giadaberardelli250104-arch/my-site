import type { ReactNode } from 'react';
import { PROVIDER_LABEL, type DashboardProvider } from '../config/dashboard';
import styles from './DashboardEmbed.module.css';

export const DASHBOARD_EMBED_ID = 'dashboard-embed';

interface DashboardEmbedProps {
  /** Indirizzo di una dashboard pubblicata (Power BI, Tableau, app web): viene caricata in un iframe. */
  src?: string | null;
  /** Piattaforma della dashboard, per l'etichetta e le proporzioni del riquadro. */
  provider?: DashboardProvider;
  /** Titolo accessibile dell'iframe. */
  title?: string;
  /** In alternativa a `src`: il componente della dashboard da mostrare nel contenitore. */
  children?: ReactNode;
}

/**
 * Contenitore della dashboard interattiva.
 * - con `children` mostra il componente fornito;
 * - con `src` incorpora la dashboard esterna in un iframe;
 * - senza nessuno dei due mostra lo spazio predisposto, con una nota discreta.
 */
export function DashboardEmbed({ src, provider = 'web', title = 'Dashboard interattiva', children }: DashboardEmbedProps) {
  const mode = children ? 'component' : src ? 'iframe' : 'empty';

  return (
    <div
      id={DASHBOARD_EMBED_ID}
      className={`${styles.frame} ${styles[mode]} ${styles[provider]}`}
      data-embed-mode={mode}
      data-provider={provider}
    >
      <div className={styles.bar}>
        <span className={styles.barTitle}>Dashboard interattiva</span>
        <span className={styles.barMeta}>
          {mode === 'empty' && (
            <span className={styles.status}>
              <span className={styles.statusDot} aria-hidden="true" />
              In attesa di collegamento
            </span>
          )}
          {mode === 'iframe' && src && (
            <>
              <span>{PROVIDER_LABEL[provider]}</span>
              <a className={styles.barLink} href={src} target="_blank" rel="noopener noreferrer">
                Apri a schermo intero ↗<span className="visually-hidden"> (si apre in una nuova scheda)</span>
              </a>
            </>
          )}
        </span>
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
            <p className={styles.placeholderTitle}>La dashboard interattiva sarà visualizzata in questo spazio.</p>
            <p className={styles.placeholderText}>
              Lo strumento è in fase di predisposizione e verrà collegato alla pagina non appena pubblicato.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
