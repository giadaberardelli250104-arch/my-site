import styles from './Logo.module.css';

interface LogoProps {
  tone?: 'dark' | 'light';
  showTagline?: boolean;
}

/** Logo testuale: un globo stilizzato a reticolo e il nome del progetto. */
export function Logo({ tone = 'dark', showTagline = true }: LogoProps) {
  return (
    <span className={`${styles.logo} ${tone === 'light' ? styles.light : ''}`}>
      <svg className={styles.mark} viewBox="0 0 36 36" aria-hidden="true">
        <circle cx="18" cy="18" r="13" className={styles.ring} />
        <ellipse cx="18" cy="18" rx="5.5" ry="13" className={styles.grid} />
        <path d="M5 18h26M7.2 11.5h21.6M7.2 24.5h21.6" className={styles.grid} />
        <circle cx="27" cy="9" r="4" className={styles.dot} />
      </svg>
      <span className={styles.text}>
        <span className={styles.name}>Global Health</span>
        {showTagline && <span className={styles.tagline}>Dashboard · 2000–2023</span>}
      </span>
    </span>
  );
}
