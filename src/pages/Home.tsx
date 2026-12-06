import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ButtonLink } from '../components/Button';
import { DimensionExplorer } from '../components/DimensionExplorer';
import { Globe } from '../components/Globe';
import { MethodExplorer } from '../components/MethodExplorer';
import { PeriodTimeline } from '../components/PeriodTimeline';
import { DIMENSIONS, OBJECTIVES, PROJECT, SOURCE, type DimensionId } from '../data/content';
import { usePageTitle } from '../hooks/usePageTitle';
import styles from './Home.module.css';

export default function Home() {
  usePageTitle();
  const [dimension, setDimension] = useState<DimensionId>('economia');

  const openDimension = (id: DimensionId) => {
    setDimension(id);
    document.getElementById('dimensioni')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <>
      {/* ---------- Apertura: titolo e globo interattivo ---------- */}
      <section className={styles.hero} aria-labelledby="hero-title">
        <div className={`container ${styles.heroGrid}`}>
          <div className={styles.heroText}>
            <h1 id="hero-title" className={styles.heroTitle}>
              {PROJECT.fullName}
            </h1>
            <p className={styles.heroSubtitle}>{PROJECT.subtitle}</p>
            <p className={styles.heroIntro}>
              Come si legano la ricchezza di un Paese, le risorse che dedica alla salute e la salute della sua
              popolazione? Lo osserviamo Stato per Stato, sui dati della Banca Mondiale, dal 2000 al 2023.
            </p>
            <div className={styles.heroActions}>
              <ButtonLink to="/dashboard" variant="inverse">
                Apri la dashboard
              </ButtonLink>
              <ButtonLink to="/progetto" variant="outlineLight">
                Il progetto
              </ButtonLink>
            </div>
            <p className={styles.heroAuthors}>
              {PROJECT.authors[0]} e {PROJECT.authors[1]}
            </p>
          </div>

          <figure className={styles.heroGlobe}>
            <div className={styles.globeBox}>
              <Globe />
            </div>
            <figcaption>Trascina il globo per ruotarlo. I punti segnano le terre emerse e non rappresentano dati.</figcaption>
          </figure>
        </div>
      </section>

      {/* ---------- Problema di ricerca e percorso ---------- */}
      <section className={styles.section} aria-labelledby="problema">
        <div className="container">
          <div className={styles.problem}>
            <h2 id="problema" className={styles.statement}>
              Paesi con livelli di ricchezza diversi destinano alla salute risorse diverse. In che misura queste
              differenze si riflettono sulla salute della popolazione?
            </h2>
            <div className={styles.problemText}>
              <p>
                Il progetto studia le relazioni tra PIL e sviluppo economico, spesa sanitaria e modalità di
                finanziamento, risorse strutturali e personale sanitario, e risultati di salute.
              </p>
              <p>
                Le quattro componenti sono lette come tappe di uno stesso percorso, dalla ricchezza prodotta fino agli
                esiti osservati nella popolazione.
              </p>
            </div>
          </div>

          <ol className={styles.route} aria-label="Il percorso dell’analisi: seleziona una tappa">
            {DIMENSIONS.map((d) => (
              <li key={d.id} className={d.id === 'esiti' ? styles.routeEnd : undefined}>
                <button type="button" onClick={() => openDimension(d.id)} className={styles.station}>
                  <span className={styles.stationDot} aria-hidden="true" />
                  <span className={styles.stationName}>{d.name}</span>
                  <span className={styles.stationMeta}>{d.question}</span>
                </button>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* ---------- Le quattro dimensioni ---------- */}
      <section className={`${styles.section} ${styles.cool}`} aria-labelledby="dimensioni">
        <div className="container">
          <div className={styles.head}>
            <h2 id="dimensioni" className={styles.title}>
              Quattro dimensioni, tredici indicatori
            </h2>
            <p className={styles.headText}>
              Gli indicatori selezionati dal database {SOURCE.short} descrivono ciascuno un aspetto del rapporto tra
              sviluppo e salute. Scegli una dimensione per vederne gli indicatori e le unità di misura.
            </p>
          </div>
          <DimensionExplorer selected={dimension} onSelect={setDimension} />
        </div>
      </section>

      {/* ---------- Obiettivi ---------- */}
      <section className={styles.section} aria-labelledby="obiettivi">
        <div className="container">
          <div className={styles.head}>
            <h2 id="obiettivi" className={styles.title}>
              Che cosa si propone l’analisi
            </h2>
            <p className={styles.headText}>
              Sono gli obiettivi del lavoro: i risultati delle elaborazioni saranno consultabili nella dashboard.
            </p>
          </div>
          <ul className={styles.objectives}>
            {OBJECTIVES.map((o) => (
              <li key={o.title}>
                <h3>{o.title}</h3>
                <p>{o.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ---------- Fonte e periodo ---------- */}
      <section className={`${styles.section} ${styles.navy}`} aria-labelledby="dati">
        <div className={`container ${styles.data}`}>
          <div className={styles.dataText}>
            <h2 id="dati" className={styles.dataTitle}>
              I dati: {SOURCE.name}
            </h2>
            <p>
              Il {SOURCE.short} è il principale database della {SOURCE.publisher} dedicato allo sviluppo globale, con
              dati gratuiti in formato CSV. L’analisi usa solo i dati dei singoli Stati, esclusi gli aggregati per area
              geografica, e si limita agli anni 2000–2023 per contenere i problemi di dati mancanti.
            </p>
            <a className={styles.dataLink} href={SOURCE.url} target="_blank" rel="noopener noreferrer">
              Consulta il database ↗<span className="visually-hidden"> (si apre in una nuova scheda)</span>
            </a>
          </div>
          <dl className={styles.figures}>
            {SOURCE.facts.map((f) => (
              <div key={f.label}>
                <dt className="tabular">{f.value}</dt>
                <dd>{f.label}</dd>
              </div>
            ))}
          </dl>
          <div className={styles.timeline}>
            <PeriodTimeline tone="dark" />
          </div>
        </div>
      </section>

      {/* ---------- Metodologia ---------- */}
      <section className={`${styles.section} ${styles.cool}`} aria-labelledby="metodo">
        <div className="container">
          <div className={styles.head}>
            <h2 id="metodo" className={styles.title}>
              Sei elaborazioni statistiche
            </h2>
            <p className={styles.headText}>
              Dalla sintesi delle distribuzioni al confronto tra Paesi, fino ai modelli e all’evoluzione nel tempo.{' '}
              <Link to="/metodologia" className="text-link">
                Metodologia completa
              </Link>
            </p>
          </div>
          <MethodExplorer />
        </div>
      </section>

      {/* ---------- Autrici e dashboard ---------- */}
      <section className={styles.closing} aria-labelledby="autrici">
        <div className={`container ${styles.closingGrid}`}>
          <div>
            <h2 id="autrici" className={styles.closingLabel}>
              Autrici
            </h2>
            <ul className={styles.authorList}>
              {PROJECT.authors.map((name) => (
                <li key={name}>{name}</li>
              ))}
            </ul>
          </div>
          <div className={styles.closingCta}>
            <p>
              La dashboard raccoglie gli indicatori {SOURCE.short} dei singoli Stati, {PROJECT.period.label}.
            </p>
            <ButtonLink to="/dashboard">Vai alla dashboard</ButtonLink>
          </div>
        </div>
      </section>
    </>
  );
}
