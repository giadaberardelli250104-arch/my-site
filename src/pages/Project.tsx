import type { CSSProperties } from 'react';
import { Link } from 'react-router-dom';
import { ArticleLayout, type TocItem } from '../components/ArticleLayout';
import { ButtonLink } from '../components/Button';
import { CtaBand } from '../components/CtaBand';
import { DimensionIcon } from '../components/DimensionIcon';
import { PageHeader } from '../components/PageHeader';
import { PeriodTimeline } from '../components/PeriodTimeline';
import { DIMENSIONS, INDICATOR_COUNT, OBJECTIVES, PROJECT, RESEARCH_QUESTIONS, SOURCE } from '../data/content';
import { usePageTitle } from '../hooks/usePageTitle';
import styles from './Project.module.css';

const TOC: TocItem[] = [
  { id: 'contesto', label: 'Contesto della ricerca' },
  { id: 'domande', label: 'Domande di ricerca' },
  { id: 'obiettivi', label: 'Obiettivi' },
  { id: 'dataset', label: 'Dataset utilizzato' },
  { id: 'indicatori', label: 'Indicatori selezionati' },
  { id: 'criteri', label: 'Criteri di selezione' },
];

const PIPELINE = [
  {
    step: 'Database di partenza',
    title: `${SOURCE.name} (${SOURCE.short})`,
    text: 'Oltre 1.400 indicatori su 217 economie e più di 40 aggregati regionali, con serie storiche dal 1960.',
  },
  {
    step: 'Selezione geografica',
    title: 'Solo i singoli Stati',
    text: 'Vengono esclusi i dati aggregati per area geografica: ogni osservazione si riferisce a un singolo Paese.',
  },
  {
    step: 'Selezione temporale',
    title: `Anni ${PROJECT.period.label}`,
    text: 'L’analisi è circoscritta a questo periodo per limitare i problemi legati alla mancanza di dati per alcuni indicatori.',
  },
  {
    step: 'Selezione degli indicatori',
    title: `${INDICATOR_COUNT} indicatori in ${DIMENSIONS.length} dimensioni`,
    text: 'Contesto economico, spesa e finanziamento sanitario, risorse e capacità assistenziale, esiti di salute.',
  },
];

export default function Project() {
  usePageTitle('Il progetto');

  return (
    <>
      <PageHeader
        eyebrow="Il progetto"
        title="Ricchezza, risorse sanitarie e salute: il disegno della ricerca"
        lead="Il contesto, le domande, gli obiettivi e i dati su cui si basa l’analisi degli andamenti mondiali della salute tra il 2000 e il 2023."
        meta={[
          { label: 'Periodo', value: PROJECT.period.label },
          { label: 'Fonte', value: `${SOURCE.short} · ${SOURCE.publisher}` },
          { label: 'Unità di analisi', value: 'Singoli Stati' },
          { label: 'Indicatori', value: `${INDICATOR_COUNT} in ${DIMENSIONS.length} dimensioni` },
        ]}
      />

      <ArticleLayout toc={TOC}>
        {/* ---------- Contesto ---------- */}
        <section className={styles.block} aria-labelledby="contesto">
          <header className={styles.blockHeader}>
            <span className={styles.blockIndex}>01</span>
            <h2 id="contesto">Contesto della ricerca</h2>
          </header>
          <div className={styles.prose}>
            <p className={styles.intro}>
              Le condizioni di salute della popolazione variano molto da un Paese all’altro, così come le risorse
              economiche, finanziarie e assistenziali di cui dispongono i sistemi sanitari.
            </p>
            <p>
              Il progetto nasce dall’esigenza di osservare queste differenze in modo sistematico, utilizzando dati
              ufficiali e confrontabili a livello internazionale. L’attenzione è rivolta alle relazioni tra quattro
              elementi: il livello di sviluppo economico, misurato dal PIL pro capite; la spesa sanitaria e le sue fonti
              di finanziamento, pubbliche, private ed estere; le risorse strutturali e il personale sanitario; i
              risultati di salute, come la speranza di vita e la mortalità materna e infantile.
            </p>
            <p>
              Considerare insieme queste dimensioni permette di andare oltre il semplice confronto tra Paesi ricchi e
              Paesi poveri, e di chiedersi come le risorse disponibili si traducano, o non si traducano, in migliori
              condizioni di salute.
            </p>
          </div>
        </section>

        {/* ---------- Domande ---------- */}
        <section className={styles.block} aria-labelledby="domande">
          <header className={styles.blockHeader}>
            <span className={styles.blockIndex}>02</span>
            <h2 id="domande">Domande di ricerca</h2>
          </header>
          <ol className={styles.questions}>
            {RESEARCH_QUESTIONS.map((q, i) => (
              <li key={q}>
                <span className={styles.qIndex}>D{i + 1}</span>
                <p>{q}</p>
              </li>
            ))}
          </ol>
        </section>

        {/* ---------- Obiettivi ---------- */}
        <section className={styles.block} aria-labelledby="obiettivi">
          <header className={styles.blockHeader}>
            <span className={styles.blockIndex}>03</span>
            <h2 id="obiettivi">Obiettivi</h2>
          </header>
          <div className={styles.objectives}>
            {OBJECTIVES.map((o) => (
              <div key={o.title} className={styles.objective}>
                <h3>{o.title}</h3>
                <p>{o.text}</p>
              </div>
            ))}
          </div>
          <aside className={styles.notice} aria-label="Obiettivi e risultati">
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <circle cx="12" cy="12" r="9" />
              <path d="M12 11v5M12 7.5v.5" />
            </svg>
            <p>
              <strong>Obiettivi e risultati.</strong> Questo sito descrive il disegno dell’analisi: obiettivi, dati e
              metodi. I risultati delle elaborazioni statistiche saranno consultabili nella{' '}
              <Link to="/dashboard">dashboard</Link>.
            </p>
          </aside>
        </section>

        {/* ---------- Dataset ---------- */}
        <section className={styles.block} aria-labelledby="dataset">
          <header className={styles.blockHeader}>
            <span className={styles.blockIndex}>04</span>
            <h2 id="dataset">Dataset utilizzato</h2>
          </header>
          <div className={styles.datasetCard}>
            <div className={styles.datasetText}>
              <p className={styles.datasetPublisher}>{SOURCE.publisher}</p>
              <h3>{SOURCE.name}</h3>
              <p>
                Il {SOURCE.short} è il principale database della {SOURCE.publisher} dedicato allo sviluppo globale.
                Raccoglie indicatori ufficiali e comparabili a livello internazionale, con lunghe serie storiche. I dati
                sono reperibili gratuitamente in formato CSV.
              </p>
              <ButtonLink to={SOURCE.url} external icon="external" variant="secondary">
                Vai al database WDI
              </ButtonLink>
            </div>
            <dl className={styles.datasetFacts}>
              {SOURCE.facts.map((f) => (
                <div key={f.label}>
                  <dt className="tabular">{f.value}</dt>
                  <dd>{f.label}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        {/* ---------- Indicatori ---------- */}
        <section className={styles.block} aria-labelledby="indicatori">
          <header className={styles.blockHeader}>
            <span className={styles.blockIndex}>05</span>
            <h2 id="indicatori">Indicatori selezionati</h2>
          </header>
          <p className={styles.sectionLead}>
            Gli indicatori sono riconducibili a quattro dimensioni chiave. La descrizione completa, con le unità di
            misura, è nella pagina <Link to="/indicatori">Indicatori</Link>.
          </p>
          <div className={styles.indicatorGrid}>
            {DIMENSIONS.map((d) => (
              <Link key={d.id} to={`/indicatori#${d.id}`} className={styles.indicatorGroup}>
                <div className={styles.indicatorHead}>
                  <DimensionIcon id={d.id} className={styles.indicatorIcon} />
                  <h3>{d.name}</h3>
                </div>
                <ul>
                  {d.indicators.map((ind) => (
                    <li key={ind.name + ind.unit}>
                      <span>{ind.name}</span>
                      <span className={styles.unit}>{ind.unit}</span>
                    </li>
                  ))}
                </ul>
              </Link>
            ))}
          </div>
        </section>

        {/* ---------- Criteri ---------- */}
        <section className={styles.block} aria-labelledby="criteri">
          <header className={styles.blockHeader}>
            <span className={styles.blockIndex}>06</span>
            <h2 id="criteri">Criteri di selezione geografica e temporale</h2>
          </header>
          <p className={styles.sectionLead}>
            Dal database completo si arriva alla base dati dell’analisi attraverso tre passaggi di selezione.
          </p>
          <ol className={styles.pipeline}>
            {PIPELINE.map((p, i) => (
              <li key={p.step} style={{ '--w': `${100 - i * 14}%` } as CSSProperties}>
                <div className={styles.pipelineBar} aria-hidden="true" />
                <div className={styles.pipelineText}>
                  <p className={styles.pipelineStep}>
                    {String(i + 1).padStart(2, '0')} · {p.step}
                  </p>
                  <h3>{p.title}</h3>
                  <p>{p.text}</p>
                </div>
              </li>
            ))}
          </ol>
          <p className={styles.figNote}>
            <span className="illustrative-note">Schema</span>
            La lunghezza delle barre indica il succedersi dei filtri e non è proporzionale al numero di dati.
          </p>
          <div className={styles.timelineCard}>
            <h3>Finestra temporale</h3>
            <PeriodTimeline />
          </div>
        </section>
      </ArticleLayout>

      <CtaBand />
    </>
  );
}
