import styles from './Logo.module.css';

interface LogoProps {
  tone?: 'dark' | 'light';
  showTagline?: boolean;
}

/** Logo testuale: marchio a barre e nome del progetto in serif. */
export function Logo({ tone = 'dark', showTagline = true }: LogoProps) {
  return (
    <span className={`${styles.logo} ${tone === 'light' ? styles.light : ''}`}>
      <svg className={styles.mark} viewBox="0 0 32 32" aria-hidden="true">
        <rect width="32" height="32" className={styles.square} />
        <path d="M8 23V14M13 23V9M18 23V12M23 23V17" className={styles.bars} />
      </svg>
      <span className={styles.text}>
        <span className={styles.name}>Global Health Dashboard</span>
        {showTagline && <span className={styles.tagline}>Analisi degli andamenti mondiali 2000–2023</span>}
      </span>
    </span>
  );
}
