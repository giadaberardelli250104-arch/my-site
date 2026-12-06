import { Link } from 'react-router-dom';
import { DashboardEmbed } from '../components/DashboardEmbed';
import { DASHBOARD_CONFIG } from '../config/dashboard';
import { DIMENSIONS, INDICATOR_COUNT, PROJECT, SOURCE } from '../data/content';
import { usePageTitle } from '../hooks/usePageTitle';
import styles from './Dashboard.module.css';

export default function Dashboard() {
  usePageTitle('Dashboard');

  return (
    <>
      <header className={styles.header}>
        <div className={styles.wide}>
          <nav aria-label="Percorso" className={styles.crumbs}>
            <ol>
              <li>
                <Link to="/">Home</Link>
              </li>
              <li aria-current="page">Dashboard</li>
            </ol>
          </nav>

          <div className={styles.headerGrid}>
            <div className={styles.headerText}>
              <h1 className={styles.title}>Salute globale: spesa sanitaria, risorse ed esiti</h1>
              <p className={styles.lead}>
                Lo strumento interattivo del progetto per esplorare gli indicatori dei singoli Stati: contesto
                economico, spesa e finanziamento sanitario, risorse assistenziali ed esiti di salute, con confronti tra
                Paesi ed evoluzione nel tempo.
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
        </div>
      </header>

      <section className={styles.embedSection} aria-label="Dashboard interattiva">
        <div className={styles.wide}>
          {/*
            Punto di integrazione della dashboard.
            - Power BI, Tableau o app web pubblicata: impostare VITE_DASHBOARD_URL
              (vedi src/config/dashboard.ts).
            - Dashboard come componente React: <DashboardEmbed><MiaDashboard /></DashboardEmbed>
          */}
          <DashboardEmbed
            src={DASHBOARD_CONFIG.url}
            provider={DASHBOARD_CONFIG.provider}
            title={DASHBOARD_CONFIG.title}
          />
          <p className={styles.embedNote}>
            Fonte: {SOURCE.name}, {SOURCE.publisher}. Dati relativi ai singoli Stati, anni {PROJECT.period.label}.
          </p>
        </div>
      </section>

      <section className={styles.guide} aria-labelledby="guida">
        <div className={`${styles.wide} ${styles.guideGrid}`}>
          <h2 id="guida" className={styles.guideTitle}>
            Guida alla lettura
          </h2>
          <div className={styles.guideCol}>
            <h3>Le dimensioni</h3>
            <ol className={styles.dimList}>
              {DIMENSIONS.map((d) => (
                <li key={d.id}>
                  <Link to={`/indicatori#${d.id}`}>{d.name}</Link>
                </li>
              ))}
            </ol>
          </div>
          <div className={styles.guideCol}>
            <h3>I metodi</h3>
            <p>
              Statistiche descrittive, confronti internazionali, correlazioni, regressioni, analisi dei residui e
              analisi temporale.
            </p>
            <Link className="text-link" to="/metodologia">
              Metodologia
            </Link>
          </div>
          <div className={styles.guideCol}>
            <h3>I dati</h3>
            <p>
              Dati {SOURCE.short} della {SOURCE.publisher} relativi ai singoli Stati, per gli anni{' '}
              {PROJECT.period.label}. Gli aggregati per area geografica sono esclusi.
            </p>
            <Link className="text-link" to="/progetto#criteri">
              Criteri di selezione
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
