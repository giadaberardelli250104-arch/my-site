import { PROJECT, SOURCE } from '../data/content';
import { ButtonLink } from './Button';
import styles from './CtaBand.module.css';

interface CtaBandProps {
  title?: string;
  text?: string;
}

/** Fascia di collegamento alla dashboard, in fondo alle pagine. */
export function CtaBand({
  title = 'La dashboard del progetto',
  text = `Lo strumento interattivo per consultare gli indicatori ${SOURCE.short} dei singoli Stati nel periodo ${PROJECT.period.label}.`,
}: CtaBandProps) {
  return (
    <section className={styles.band} aria-labelledby="cta-title">
      <div className={`container ${styles.inner}`}>
        <div className={styles.text}>
          <h2 id="cta-title" className={styles.title}>
            {title}
          </h2>
          <p>{text}</p>
        </div>
        <ButtonLink to="/dashboard">Vai alla dashboard</ButtonLink>
      </div>
    </section>
  );
}
