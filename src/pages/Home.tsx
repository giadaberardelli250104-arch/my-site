import { Link } from 'react-router-dom';
import { ButtonLink } from '../components/Button';
import { CtaBand } from '../components/CtaBand';
import { DimensionIcon } from '../components/DimensionIcon';
import { DotMap } from '../components/DotMap';
import { MethodIllustration } from '../components/MethodIllustration';
import { PeriodTimeline } from '../components/PeriodTimeline';
import { SectionHeading } from '../components/SectionHeading';
import { DIMENSIONS, INDICATOR_COUNT, METHODS, OBJECTIVES, PROJECT, SOURCE } from '../data/content';
import { usePageTitle } from '../hooks/usePageTitle';
import styles from './Home.module.css';

export default function Home() {
  usePageTitle();

  return (
    <>
      {/* ---------- Hero ---------- */}
      <section className={styles.hero} aria-labelledby="hero-title">
        <div className={`container ${styles.heroGrid}`}>
          <div className={styles.heroText}>
            <p className="eyebrow">Progetto di analisi dei dati · {SOURCE.short}</p>
            <h1 id="hero-title" className={styles.heroTitle}>
              Global
              <br />
              Health
            </h1>
            <p className={styles.heroSubtitle}>{PROJECT.subtitle}</p>
            <p className={styles.heroIntro}>
              Un’analisi dei dati della Banca Mondiale sul legame tra sviluppo economico, risorse destinate alla salute e
              condizioni di salute della popolazione, osservato Paese per Paese lungo oltre due decenni.
            </p>
            <div className={styles.heroActions}>
              <ButtonLink to="/dashboard" icon="dashboard">
                Apri la dashboard
              </ButtonLink>
              <ButtonLink to="/progetto" variant="secondary">
                Approfondisci il progetto
              </ButtonLink>
            </div>
          </div>

          <figure className={styles.heroFigure}>
            <DotMap />
            <figcaption className={styles.heroCaption}>
              <span className="illustrative-note">Illustrazione</span>
              <span>Proiezione Equal Earth · il disegno non rappresenta dati</span>
            </figcaption>
          </figure>
        </div>

        <div className="container">
          <dl className={styles.facts}>
            <div>
              <dt>Periodo di osservazione</dt>
              <dd className="tabular">{PROJECT.period.label}</dd>
            </div>
            <div>
              <dt>Dimensioni di analisi</dt>
              <dd className="tabular">{DIMENSIONS.length}</dd>
            </div>
            <div>
              <dt>Indicatori selezionati</dt>
              <dd className="tabular">{INDICATOR_COUNT}</dd>
            </div>
            <div>
              <dt>Fonte dei dati</dt>
              <dd>
                {SOURCE.short} <span className={styles.factNote}>{SOURCE.publisher}</span>
              </dd>
            </div>
          </dl>
        </div>
      </section>

      {/* ---------- Problema di ricerca ---------- */}
      <section className={styles.section} aria-labelledby="problema">
        <div className={`container ${styles.problem}`}>
          <div>
            <p className="eyebrow">Il problema di ricerca</p>
            <h2 id="problema" className={styles.statement}>
              Paesi con livelli di ricchezza diversi destinano alla salute risorse diverse. In che misura queste
              differenze si riflettono sulla salute della popolazione?
            </h2>
          </div>
          <div className={styles.problemText}>
            <p className="lead">
              Il progetto studia le relazioni tra PIL e sviluppo economico, spesa sanitaria e modalità di finanziamento,
              risorse strutturali e personale sanitario, e risultati di salute.
            </p>
            <p>
              L’obiettivo è leggere queste quattro componenti come parti di uno stesso percorso: dalla ricchezza
              prodotta, alle risorse che un Paese dedica alla salute, alla capacità assistenziale che ne deriva, fino
              agli esiti osservati nella popolazione.
            </p>
            <ol className={styles.chain} aria-label="Le quattro componenti studiate">
              {DIMENSIONS.map((d) => (
                <li key={d.id}>
                  <DimensionIcon id={d.id} className={styles.chainIcon} />
                  <span>{d.short}</span>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* ---------- Obiettivi ---------- */}
      <section className={`${styles.section} ${styles.tinted}`} aria-labelledby="obiettivi">
        <div className="container">
          <SectionHeading
            id="obiettivi"
            eyebrow="Obiettivi dell’analisi"
            title="Quattro azioni per leggere i dati sulla salute globale"
            align="split"
            intro={
              <p>
                Gli obiettivi descrivono ciò che l’analisi si propone di fare. I risultati delle elaborazioni saranno
                consultabili nella dashboard.
              </p>
            }
          />
          <ol className={styles.objectives}>
            {OBJECTIVES.map((o, i) => (
              <li key={o.title}>
                <span className={styles.objectiveIndex}>{String(i + 1).padStart(2, '0')}</span>
                <h3>{o.title}</h3>
                <p>{o.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* ---------- Le quattro dimensioni ---------- */}
      <section className={styles.section} aria-labelledby="dimensioni">
        <div className="container">
          <SectionHeading
            id="dimensioni"
            eyebrow="Le quattro dimensioni"
            title="Dall’economia agli esiti di salute"
            align="split"
            intro={
              <p>
                Gli indicatori selezionati dal database {SOURCE.short} sono organizzati in quattro dimensioni chiave, che
                descrivono ciascuna un aspetto diverso del rapporto tra sviluppo e salute.
              </p>
            }
          />
          <ul className={styles.dimensions}>
            {DIMENSIONS.map((d) => (
              <li key={d.id} className={styles.dimension}>
                <Link to={`/indicatori#${d.id}`} className={styles.dimensionLink}>
                  <div className={styles.dimensionTop}>
                    <span className={styles.dimensionIconWrap}>
                      <DimensionIcon id={d.id} className={styles.dimensionIcon} />
                    </span>
                    <span className={styles.dimensionIndex}>{d.index}</span>
                  </div>
                  <h3>{d.name}</h3>
                  <p className={styles.dimensionQuestion}>{d.question}</p>
                  <ul className={styles.dimensionIndicators}>
                    {d.indicators.map((ind) => (
                      <li key={ind.name + ind.unit}>
                        {ind.name}
                        <span> · {ind.unit}</span>
                      </li>
                    ))}
                  </ul>
                  <span className={styles.dimensionMore}>
                    {d.indicators.length} {d.indicators.length === 1 ? 'indicatore' : 'indicatori'}
                    <svg viewBox="0 0 20 20" aria-hidden="true">
                      <path d="M4 10h12m-5-5 5 5-5 5" />
                    </svg>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ---------- Fonte e periodo ---------- */}
      <section className={`${styles.section} ${styles.dark}`} aria-labelledby="dati">
        <div className="container">
          <SectionHeading
            id="dati"
            tone="light"
            eyebrow="Fonte dei dati e periodo"
            title={`${SOURCE.name}, ${PROJECT.period.label}`}
            align="split"
            intro={
              <p>
                {SOURCE.name} ({SOURCE.short}) è il principale database della {SOURCE.publisher} dedicato allo sviluppo
                globale. I dati sono disponibili gratuitamente in formato CSV.
              </p>
            }
          />
          <dl className={styles.sourceFacts}>
            {SOURCE.facts.map((f) => (
              <div key={f.label}>
                <dt className="tabular">{f.value}</dt>
                <dd>{f.label}</dd>
              </div>
            ))}
          </dl>

          <div className={styles.selection}>
            <div className={styles.selectionTimeline}>
              <h3>Periodo di osservazione</h3>
              <PeriodTimeline tone="dark" />
            </div>
            <div className={styles.selectionCriteria}>
              <h3>Criteri di selezione</h3>
              <ul>
                <li>
                  <strong>Copertura geografica.</strong> Solo i dati dei singoli Stati; gli aggregati per area geografica
                  sono esclusi.
                </li>
                <li>
                  <strong>Copertura temporale.</strong> Dal 2000 al 2023, per limitare il più possibile i problemi dovuti
                  alla mancanza di dati per alcuni indicatori.
                </li>
              </ul>
              <ButtonLink to="/progetto#dataset" variant="light">
                Dataset e criteri
              </ButtonLink>
            </div>
          </div>
        </div>
      </section>

      {/* ---------- Metodologia ---------- */}
      <section className={styles.section} aria-labelledby="metodo">
        <div className="container">
          <SectionHeading
            id="metodo"
            eyebrow="Metodologia statistica"
            title="Sei elaborazioni, dalla descrizione ai modelli"
            align="split"
            intro={
              <p>
                L’analisi procede dalla sintesi delle distribuzioni al confronto tra Paesi, fino allo studio delle
                relazioni tra indicatori e della loro evoluzione nel tempo.
              </p>
            }
          />
          <ol className={styles.methods}>
            {METHODS.map((m) => (
              <li key={m.id}>
                <Link to={`/metodologia#${m.id}`} className={styles.method}>
                  <div className={styles.methodArt}>
                    <MethodIllustration id={m.id} />
                  </div>
                  <div>
                    <span className={styles.methodIndex}>{m.index}</span>
                    <h3>{m.name}</h3>
                    <p>{m.summary}</p>
                  </div>
                </Link>
              </li>
            ))}
          </ol>
          <p className={styles.methodsNote}>
            <span className="illustrative-note">Schemi illustrativi</span>
            Le piccole grafiche spiegano il tipo di elaborazione e non riportano dati del progetto.
          </p>
        </div>
      </section>

      {/* ---------- Autrici ---------- */}
      <section className={`${styles.section} ${styles.authorsSection}`} aria-labelledby="autrici">
        <div className={`container ${styles.authors}`}>
          <div>
            <p className="eyebrow">Le autrici</p>
            <h2 id="autrici" className={styles.authorsTitle}>
              Un progetto universitario di analisi dei dati
            </h2>
          </div>
          <ul className={styles.authorList}>
            {PROJECT.authors.map((name) => (
              <li key={name}>
                <span className={styles.initials} aria-hidden="true">
                  {name
                    .split(' ')
                    .map((part) => part[0])
                    .join('')}
                </span>
                <span className={styles.authorName}>{name}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
