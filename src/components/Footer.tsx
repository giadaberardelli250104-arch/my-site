import { Link } from 'react-router-dom';
import { NAV_ITEMS } from '../config/navigation';
import { PROJECT, SOURCE } from '../data/content';
import { Logo } from './Logo';
import styles from './Footer.module.css';

export function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={`container ${styles.inner}`}>
        <div className={styles.about}>
          <Logo tone="light" showTagline={false} />
          <p className={styles.description}>
            {PROJECT.subtitle}. Progetto universitario di analisi dei dati sulle relazioni tra sviluppo economico,
            finanziamento sanitario, risorse assistenziali ed esiti di salute.
          </p>
        </div>

        <nav className={styles.col} aria-label="Navigazione del footer">
          <h2 className={styles.heading}>Sezioni</h2>
          <ul>
            {NAV_ITEMS.map((item) => (
              <li key={item.to}>
                <Link to={item.to}>{item.label}</Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className={styles.col}>
          <h2 className={styles.heading}>Fonte dei dati</h2>
          <p>
            {SOURCE.name} ({SOURCE.short})
            <br />
            {SOURCE.publisher}
          </p>
          <a className={styles.external} href={SOURCE.url} target="_blank" rel="noopener noreferrer">
            databank.worldbank.org ↗<span className="visually-hidden"> (si apre in una nuova scheda)</span>
          </a>
        </div>

        <div className={styles.col}>
          <h2 className={styles.heading}>Autrici</h2>
          <ul>
            {PROJECT.authors.map((name) => (
              <li key={name} className={styles.author}>
                {name}
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className={styles.base}>
        <div className={`container ${styles.baseInner}`}>
          <p>
            {PROJECT.fullName} · Periodo di osservazione {PROJECT.period.label}
          </p>
          <p>Progetto di {PROJECT.authors.join(' e ')}</p>
        </div>
      </div>
    </footer>
  );
}
