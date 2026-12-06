import { Link } from 'react-router-dom';
import { DashboardEmbed } from '../components/DashboardEmbed';
import { DimensionIcon } from '../components/DimensionIcon';
import { DASHBOARD_CONFIG } from '../config/dashboard';
import { DIMENSIONS, INDICATOR_COUNT, PROJECT, SOURCE } from '../data/content';
import { usePageTitle } from '../hooks/usePageTitle';
import styles from './Dashboard.module.css';

export default function Dashboard() {
  usePageTitle('Dashboard');

  return (
    <>
      <header className={styles.header}>
        <div className={`${styles.wide} ${styles.headerInner}`}>
          <div className={styles.headerText}>
            <p className="eyebrow">Dashboard</p>
            <h1 className={styles.title}>Salute globale: spesa sanitaria, risorse ed esiti</h1>
            <p className={styles.lead}>
              Lo strumento interattivo del progetto per esplorare gli indicatori dei singoli Stati: contesto economico,
              spesa e finanziamento sanitario, risorse assistenziali ed esiti di salute, con confronti tra Paesi ed
              evoluzione nel tempo.
            </p>
          </div>

          <dl className={styles.meta}>
            <div>
              <dt>Periodo</dt>
              <dd className="tabular">{PROJECT.period.label}</dd>
            </div>
            <div>
              <dt>Fonte</dt>
              <dd>
                <a href={SOURCE.url} target="_blank" rel="noopener noreferrer">
                  {SOURCE.name} ({SOURCE.short})
                  <span className="visually-hidden"> (si apre in una nuova scheda)</span>
                </a>
              </dd>
            </div>
            <div>
              <dt>Copertura</dt>
              <dd>Singoli Stati, esclusi gli aggregati</dd>
            </div>
            <div>
              <dt>Indicatori</dt>
              <dd>
                {INDICATOR_COUNT} in {DIMENSIONS.length} dimensioni
              </dd>
            </div>
          </dl>
        </div>
      </header>

      <section className={styles.embedSection} aria-label="Dashboard interattiva">
        <div className={styles.wide}>
          {/*
            Punto di integrazione della dashboard.
            - Dashboard pubblicata altrove: impostare VITE_DASHBOARD_URL (vedi src/config/dashboard.ts).
            - Dashboard come componente React: <DashboardEmbed><MiaDashboard /></DashboardEmbed>
          */}
          <DashboardEmbed src={DASHBOARD_CONFIG.url} title={DASHBOARD_CONFIG.title} />
        </div>
      </section>

      <section className={styles.guide} aria-labelledby="guida">
        <div className={styles.wide}>
          <h2 id="guida" className={styles.guideTitle}>
            Guida alla lettura
          </h2>
          <div className={styles.guideGrid}>
            <div className={styles.guideCard}>
              <h3>Le dimensioni</h3>
              <ul className={styles.dimList}>
                {DIMENSIONS.map((d) => (
                  <li key={d.id}>
                    <Link to={`/indicatori#${d.id}`}>
                      <DimensionIcon id={d.id} className={styles.dimIcon} />
                      {d.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div className={styles.guideCard}>
              <h3>I metodi</h3>
              <p>
                Statistiche descrittive, confronti internazionali, correlazioni, regressioni, analisi dei residui e
                analisi temporale.
              </p>
              <Link className={styles.more} to="/metodologia">
                Leggi la metodologia
              </Link>
            </div>
            <div className={styles.guideCard}>
              <h3>I dati</h3>
              <p>
                Dati {SOURCE.short} della {SOURCE.publisher} relativi ai singoli Stati, per gli anni{' '}
                {PROJECT.period.label}. Gli aggregati per area geografica sono esclusi.
              </p>
              <Link className={styles.more} to="/progetto#criteri">
                Criteri di selezione
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
