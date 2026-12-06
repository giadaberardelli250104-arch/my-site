import { PROJECT, SOURCE } from '../data/content';
import { ButtonLink } from './Button';
import styles from './CtaBand.module.css';

interface CtaBandProps {
  title?: string;
  text?: string;
}

/** Fascia di collegamento alla dashboard, ripetuta in fondo alle pagine. */
export function CtaBand({
  title = 'Esplora i dati nella dashboard',
  text = `Lo strumento interattivo del progetto raccoglie gli indicatori ${SOURCE.short} per i singoli Stati nel periodo ${PROJECT.period.label}.`,
}: CtaBandProps) {
  return (
    <section className={styles.band} aria-labelledby="cta-title">
      <div className={`container ${styles.inner}`}>
        <svg className={styles.motif} viewBox="0 0 240 120" aria-hidden="true">
          <rect x="1" y="1" width="110" height="70" rx="6" />
          <rect x="1" y="79" width="110" height="40" rx="6" />
          <rect x="119" y="1" width="120" height="40" rx="6" />
          <rect x="119" y="49" width="120" height="70" rx="6" />
        </svg>
        <div className={styles.text}>
          <h2 id="cta-title" className={styles.title}>
            {title}
          </h2>
          <p>{text}</p>
        </div>
        <ButtonLink to="/dashboard" variant="light" icon="dashboard">
          Vai alla dashboard
        </ButtonLink>
      </div>
    </section>
  );
}
