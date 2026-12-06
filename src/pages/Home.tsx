import { Link } from 'react-router-dom';
import { ButtonLink } from '../components/Button';
import { CtaBand } from '../components/CtaBand';
import { DotMap } from '../components/DotMap';
import { PeriodTimeline } from '../components/PeriodTimeline';
import { SectionHeading } from '../components/SectionHeading';
import { DIMENSIONS, INDICATOR_COUNT, METHODS, OBJECTIVES, PROJECT, SOURCE } from '../data/content';
import { usePageTitle } from '../hooks/usePageTitle';
import styles from './Home.module.css';

export default function Home() {
  usePageTitle();

  return (
    <>
      {/* ---------- Apertura ---------- */}
      <section className={styles.hero} aria-labelledby="hero-title">
        <div className={`container ${styles.heroGrid}`}>
          <div className={styles.heroText}>
            <p className="kicker">Progetto di ricerca · Analisi economico-statistica</p>
            <h1 id="hero-title" className={styles.heroTitle}>
              {PROJECT.fullName}
            </h1>
            <p className={styles.heroSubtitle}>{PROJECT.subtitle}.</p>
            <p className={styles.heroAuthors}>
              A cura di <strong>{PROJECT.authors[0]}</strong> e <strong>{PROJECT.authors[1]}</strong>
            </p>
            <p className={styles.heroIntro}>
              Un’analisi dei dati della Banca Mondiale sul legame tra sviluppo economico, risorse destinate alla salute e
              condizioni di salute della popolazione, osservato Paese per Paese lungo oltre due decenni.
            </p>
            <div className={styles.heroActions}>
              <ButtonLink to="/dashboard">Apri la dashboard</ButtonLink>
              <ButtonLink to="/progetto" variant="secondary">
                Approfondisci il progetto
              </ButtonLink>
            </div>
          </div>

          <aside className={styles.sheet} aria-labelledby="scheda">
            <h2 id="scheda" className={styles.sheetTitle}>
              Scheda del progetto
            </h2>
            <dl className={styles.sheetList}>
              <div>
                <dt>Fonte dei dati</dt>
                <dd>
                  {SOURCE.name} ({SOURCE.short}), {SOURCE.publisher}
                </dd>
              </div>
              <div>
                <dt>Periodo</dt>
                <dd className="tabular">{PROJECT.period.label}</dd>
              </div>
              <div>
                <dt>Unità di analisi</dt>
                <dd>Singoli Stati, esclusi gli aggregati geografici</dd>
              </div>
              <div>
                <dt>Indicatori</dt>
                <dd>
                  {INDICATOR_COUNT}, in {DIMENSIONS.length} dimensioni
                </dd>
              </div>
              <div>
                <dt>Elaborazioni</dt>
                <dd>{METHODS.length} tecniche statistiche</dd>
              </div>
            </dl>
            <Link to="/progetto#dataset" className="text-link">
              Dataset e criteri di selezione
            </Link>
          </aside>
        </div>
      </section>

      {/* ---------- Problema di ricerca ---------- */}
      <section className={`${styles.section} ${styles.cool}`} aria-labelledby="problema">
        <div className={`container ${styles.problem}`}>
          <p className="kicker">Il problema di ricerca</p>
          <div className={styles.problemBody}>
            <h2 id="problema" className={styles.statement}>
              Paesi con livelli di ricchezza diversi destinano alla salute risorse diverse. In che misura queste
              differenze si riflettono sulla salute della popolazione?
            </h2>
            <div className={styles.problemCols}>
              <p>
                Il progetto studia le relazioni tra PIL e sviluppo economico, spesa sanitaria e modalità di
                finanziamento, risorse strutturali e personale sanitario, e risultati di salute.
              </p>
              <p>
                Le quattro componenti sono lette come parti di uno stesso percorso: dalla ricchezza prodotta, alle
                risorse che un Paese dedica alla salute, alla capacità assistenziale che ne deriva, fino agli esiti
                osservati nella popolazione.
              </p>
            </div>
            <ol className={styles.flow} aria-label="Il percorso delle quattro componenti">
              {DIMENSIONS.map((d) => (
                <li key={d.id}>
                  <span className={styles.flowStep}>{Number(d.index)}</span>
                  <span className={styles.flowName}>{d.name}</span>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* ---------- Obiettivi ---------- */}
      <section className={styles.section} aria-labelledby="obiettivi">
        <div className={`container ${styles.objectivesWrap}`}>
          <SectionHeading
            id="obiettivi"
            kicker="Obiettivi dell’analisi"
            title="Che cosa si propone l’analisi"
            intro={
              <p>
                Gli obiettivi descrivono ciò che l’analisi intende fare. I risultati delle elaborazioni saranno
                consultabili nella dashboard.
              </p>
            }
          />
          <ol className={styles.objectives}>
            {OBJECTIVES.map((o, i) => (
              <li key={o.title}>
                <span className={styles.objectiveNum}>{i + 1}</span>
                <div>
                  <h3>{o.title}</h3>
                  <p>{o.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* ---------- Le quattro dimensioni ---------- */}
      <section className={styles.sectionAfter} aria-labelledby="dimensioni">
        <div className={`container ${styles.ruled}`}>
          <SectionHeading
            id="dimensioni"
            kicker="Le quattro dimensioni"
            title="Dall’economia agli esiti di salute"
            layout="split"
            intro={
              <p>
                Gli indicatori selezionati dal database {SOURCE.short} sono organizzati in quattro dimensioni, ciascuna
                dedicata a un aspetto diverso del rapporto tra sviluppo e salute.
              </p>
            }
          />
          <div className={styles.dimTable} role="list">
            {DIMENSIONS.map((d) => (
              <div key={d.id} className={styles.dimRow} role="listitem">
                <div className={styles.dimName}>
                  <span className={styles.dimIndex}>Dimensione {Number(d.index)}</span>
                  <h3>{d.name}</h3>
                </div>
                <p className={styles.dimQuestion}>{d.question}</p>
                <ul className={styles.dimIndicators}>
                  {d.indicators.map((ind) => (
                    <li key={ind.name + ind.unit}>
                      {ind.name} <span>({ind.unit})</span>
                    </li>
                  ))}
                </ul>
                <Link to={`/indicatori#${d.id}`} className={styles.dimLink}>
                  Scheda<span className="visually-hidden"> della dimensione {d.name}</span> →
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- Fonte e periodo ---------- */}
      <section className={`${styles.section} ${styles.navy}`} aria-labelledby="dati">
        <div className={`container ${styles.dataGrid}`}>
          <div className={styles.dataText}>
            <p className="kicker kicker-light">Fonte dei dati e periodo</p>
            <h2 id="dati" className={styles.dataTitle}>
              {SOURCE.name}
            </h2>
            <p className={styles.dataLead}>
              Il {SOURCE.short} è il principale database della {SOURCE.publisher} dedicato allo sviluppo globale. I dati
              sono disponibili gratuitamente in formato CSV.
            </p>
            <dl className={styles.sourceFacts}>
              {SOURCE.facts.map((f) => (
                <div key={f.label}>
                  <dt className="tabular">{f.value}</dt>
                  <dd>{f.label}</dd>
                </div>
              ))}
            </dl>
          </div>
          <figure className={styles.dataMap}>
            <DotMap tone="light" />
            <figcaption>Illustrazione cartografica, proiezione Equal Earth. Il disegno non rappresenta dati.</figcaption>
          </figure>
        </div>

        <div className={`container ${styles.selection}`}>
          <div>
            <h3 className={styles.selectionTitle}>Periodo di osservazione</h3>
            <PeriodTimeline tone="dark" />
          </div>
          <div>
            <h3 className={styles.selectionTitle}>Criteri di selezione</h3>
            <dl className={styles.criteria}>
              <div>
                <dt>Copertura geografica</dt>
                <dd>Solo i dati dei singoli Stati; gli aggregati per area geografica sono esclusi.</dd>
              </div>
              <div>
                <dt>Copertura temporale</dt>
                <dd>
                  Dal 2000 al 2023, per limitare il più possibile i problemi dovuti alla mancanza di dati per alcuni
                  indicatori.
                </dd>
              </div>
            </dl>
          </div>
        </div>
      </section>

      {/* ---------- Metodologia ---------- */}
      <section className={`${styles.section} ${styles.cool}`} aria-labelledby="metodo">
        <div className={`container ${styles.methodGrid}`}>
          <div className={styles.methodIntro}>
            <p className="kicker">Metodologia statistica</p>
            <h2 id="metodo" className={styles.methodTitle}>
              Dalla descrizione dei dati ai modelli
            </h2>
            <p>
              L’analisi procede dalla sintesi delle distribuzioni al confronto tra Paesi, fino allo studio delle
              relazioni tra indicatori e della loro evoluzione nel tempo.
            </p>
            <Link to="/metodologia" className="text-link">
              La metodologia nel dettaglio
            </Link>
          </div>
          <ol className={styles.methods}>
            {METHODS.map((m, i) => (
              <li key={m.id}>
                <Link to={`/metodologia#${m.id}`} className={styles.method}>
                  <span className={styles.methodNum}>{i + 1}</span>
                  <span className={styles.methodName}>{m.name}</span>
                  <span className={styles.methodSummary}>{m.summary}</span>
                </Link>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* ---------- Autrici ---------- */}
      <section className={styles.authorsSection} aria-labelledby="autrici">
        <div className={`container ${styles.authors}`}>
          <h2 id="autrici" className={styles.authorsLabel}>
            Autrici
          </h2>
          <ul className={styles.authorList}>
            {PROJECT.authors.map((name) => (
              <li key={name}>{name}</li>
            ))}
          </ul>
          <p className={styles.authorsNote}>Progetto universitario di analisi dei dati</p>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
