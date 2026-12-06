import { ArticleLayout, type TocItem } from '../components/ArticleLayout';
import { CtaBand } from '../components/CtaBand';
import { DimensionIcon } from '../components/DimensionIcon';
import { PageHeader } from '../components/PageHeader';
import { RelationsDiagram } from '../components/RelationsDiagram';
import { DIMENSIONS, INDICATOR_COUNT, PROJECT, SOURCE, type DimensionId } from '../data/content';
import { usePageTitle } from '../hooks/usePageTitle';
import styles from './Indicators.module.css';

const ROLE: Record<DimensionId, { label: string; text: string }> = {
  economia: {
    label: 'Punto di partenza',
    text: 'Variabile di contesto: descrive le condizioni economiche entro cui operano i sistemi sanitari.',
  },
  spesa: {
    label: 'Risorse finanziarie',
    text: 'Descrive quanto si spende per la salute e con quali fonti; nei modelli è messa in relazione con la mortalità infantile.',
  },
  risorse: {
    label: 'Risorse reali',
    text: 'Traduce la spesa in strutture e personale; nei modelli è messa in relazione con i risultati di salute.',
  },
  esiti: {
    label: 'Variabili di risultato',
    text: 'Misurano i risultati di salute verso cui convergono le altre dimensioni.',
  },
};

const TOC: TocItem[] = [
  { id: 'schema', label: 'Le relazioni tra le dimensioni' },
  ...DIMENSIONS.map((d) => ({ id: d.id, label: d.name })),
];

export default function Indicators() {
  usePageTitle('Indicatori');

  return (
    <>
      <PageHeader
        eyebrow="Indicatori"
        title="Quattro dimensioni per descrivere salute e sviluppo"
        lead={`Gli indicatori selezionati dal database ${SOURCE.short} sono organizzati in quattro dimensioni: dal contesto economico, alle risorse destinate alla salute, fino agli esiti osservati nella popolazione.`}
        meta={[
          { label: 'Dimensioni', value: DIMENSIONS.length },
          { label: 'Indicatori', value: INDICATOR_COUNT },
          { label: 'Fonte', value: `${SOURCE.name}` },
          { label: 'Periodo', value: PROJECT.period.label },
        ]}
      />

      <ArticleLayout toc={TOC} tocTitle="Dimensioni">
        <section aria-labelledby="schema" className={styles.block}>
          <div className={styles.schemaHead}>
            <h2 id="schema" className={styles.schemaTitle}>
              Le relazioni tra le dimensioni
            </h2>
            <p>
              L’analisi segue un percorso logico: il contesto economico definisce le risorse potenzialmente
              disponibili, la spesa sanitaria e il suo finanziamento si traducono in risorse assistenziali, e tutte
              queste componenti vengono messe in relazione con gli esiti di salute. Lo schema indica quali legami
              l’analisi intende studiare, non la loro intensità.
            </p>
          </div>
          <RelationsDiagram />
        </section>

        {DIMENSIONS.map((d) => (
          <section key={d.id} aria-labelledby={d.id} className={`${styles.block} ${styles.dimension}`}>
            <header className={styles.dimHeader}>
              <span className={`${styles.dimIcon} ${d.id === 'esiti' ? styles.dimIconOutcome : ''}`}>
                <DimensionIcon id={d.id} />
              </span>
              <div>
                <p className={styles.dimIndex}>Dimensione {d.index}</p>
                <h2 id={d.id} className={styles.dimTitle}>
                  {d.name}
                </h2>
              </div>
            </header>

            <div className={styles.dimIntro}>
              <div>
                <p className={styles.dimQuestion}>{d.question}</p>
                <p className={styles.dimText}>{d.description}</p>
              </div>
              <aside className={styles.role}>
                <p className={styles.roleLabel}>Ruolo nell’analisi · {ROLE[d.id].label}</p>
                <p>{ROLE[d.id].text}</p>
              </aside>
            </div>

            <div className={styles.tableWrap}>
              <table className={styles.table}>
                <caption className="visually-hidden">Indicatori della dimensione {d.name}</caption>
                <thead>
                  <tr>
                    <th scope="col">Indicatore</th>
                    <th scope="col">Unità di misura</th>
                    <th scope="col">Cosa permette di osservare</th>
                  </tr>
                </thead>
                <tbody>
                  {d.indicators.map((ind) => (
                    <tr key={ind.name + ind.unit}>
                      <th scope="row">
                        {ind.name}
                        {ind.note && <span className={styles.note}>{ind.note}</span>}
                      </th>
                      <td>
                        <span className={styles.unit}>{ind.unit}</span>
                      </td>
                      <td>{ind.observes}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        ))}

        <p className={styles.sourceNote}>
          Fonte degli indicatori: {SOURCE.name} ({SOURCE.short}), {SOURCE.publisher}.{' '}
          <a href={SOURCE.url} target="_blank" rel="noopener noreferrer">
            Consulta il database
            <span className="visually-hidden"> (si apre in una nuova scheda)</span>
          </a>
        </p>
      </ArticleLayout>

      <CtaBand />
    </>
  );
}
