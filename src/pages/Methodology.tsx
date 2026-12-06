import { ArticleLayout, type TocItem } from '../components/ArticleLayout';
import { CtaBand } from '../components/CtaBand';
import { MethodIllustration } from '../components/MethodIllustration';
import { PageHeader } from '../components/PageHeader';
import { DIMENSIONS, METHODS, PROJECT, SOURCE } from '../data/content';
import { usePageTitle } from '../hooks/usePageTitle';
import styles from './Methodology.module.css';

const TOC: TocItem[] = [{ id: 'percorso', label: 'Il percorso di analisi' }, ...METHODS.map((m) => ({ id: m.id, label: m.name }))];

const STAGES = [
  { label: 'Descrivere', methods: ['descrittive', 'confronti'] },
  { label: 'Mettere in relazione', methods: ['correlazioni', 'regressioni', 'residui'] },
  { label: 'Seguire nel tempo', methods: ['temporale'] },
] as const;

export default function Methodology() {
  usePageTitle('Metodologia');

  return (
    <>
      <PageHeader
        section="Metodologia"
        title="Le elaborazioni statistiche previste"
        lead="Sei elaborazioni complementari per descrivere i dati, confrontare i Paesi, studiare le relazioni tra indicatori economici e sanitari e seguirne l’evoluzione tra il 2000 e il 2023."
        meta={[
          { label: 'Elaborazioni', value: METHODS.length },
          { label: 'Unità di analisi', value: 'Singoli Stati' },
          { label: 'Periodo', value: PROJECT.period.label },
          { label: 'Fonte', value: `${SOURCE.short} · ${SOURCE.publisher}` },
        ]}
      />

      <ArticleLayout toc={TOC} tocTitle="Elaborazioni">
        <section aria-labelledby="percorso" className={styles.block}>
          <h2 id="percorso" className={styles.title}>
            Il percorso di analisi
          </h2>
          <p className={styles.lead}>
            Le elaborazioni si sviluppano in tre fasi: la descrizione dei dati, lo studio delle relazioni tra indicatori
            e l’osservazione della loro evoluzione nel tempo. Questa pagina spiega in cosa consiste ciascuna
            elaborazione; i risultati non sono riportati qui e saranno consultabili nella dashboard.
          </p>

          <ol className={styles.stages}>
            {STAGES.map((stage, i) => (
              <li key={stage.label} className={styles.stage}>
                <p className={styles.stageLabel}>
                  <span>Fase {i + 1}</span>
                  {stage.label}
                </p>
                <ul className={styles.stageMethods}>
                  {stage.methods.map((id) => {
                    const m = METHODS.find((x) => x.id === id)!;
                    return (
                      <li key={id}>
                        <a href={`#${id}`}>
                          <span className={styles.stageIndex}>{Number(m.index)}.</span>
                          {m.name}
                        </a>
                      </li>
                    );
                  })}
                </ul>
              </li>
            ))}
          </ol>
        </section>

        {METHODS.map((m) => (
          <section key={m.id} aria-labelledby={m.id} className={`${styles.block} ${styles.method}`}>
            <div className={styles.methodGrid}>
              <figure className={styles.art}>
                <MethodIllustration id={m.id} />
                <figcaption className="fig-note">Schema illustrativo, senza dati del progetto</figcaption>
              </figure>

              <div className={styles.body}>
                <p className={styles.index}>Elaborazione {Number(m.index)} di {METHODS.length}</p>
                <h2 id={m.id} className={styles.title}>
                  {m.name}
                </h2>

                <dl className={styles.facts}>
                  <div>
                    <dt>In cosa consiste</dt>
                    <dd>{m.what}</dd>
                  </div>
                  <div>
                    <dt>Cosa permette di studiare</dt>
                    <dd>{m.studies}</dd>
                  </div>
                  <div>
                    <dt>Indicatori coinvolti</dt>
                    <dd>
                      <ul className={styles.involves}>
                        {m.involves.map((label) => (
                          <li key={label}>{label}</li>
                        ))}
                      </ul>
                    </dd>
                  </div>
                  <div>
                    <dt>Dimensioni coinvolte</dt>
                    <dd>
                      {DIMENSIONS.filter((d) => m.dimensions.includes(d.id))
                        .map((d) => d.name)
                        .join('; ')}
                    </dd>
                  </div>
                </dl>
              </div>
            </div>
          </section>
        ))}
      </ArticleLayout>

      <CtaBand
        title="Dai metodi ai dati"
        text="La dashboard del progetto è lo spazio dedicato all’esplorazione interattiva degli indicatori."
      />
    </>
  );
}
