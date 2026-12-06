import { DIMENSIONS, type DimensionId } from '../data/content';
import { DimensionIcon } from './DimensionIcon';
import styles from './RelationsDiagram.module.css';

interface Node {
  id: DimensionId;
  x: number;
  y: number;
  lines: [string, string?];
}

const W = 220;
const H = 104;

const NODES: Node[] = [
  { id: 'economia', x: 20, y: 178, lines: ['Contesto', 'economico'] },
  { id: 'spesa', x: 370, y: 30, lines: ['Spesa e', 'finanziamento'] },
  { id: 'risorse', x: 370, y: 326, lines: ['Risorse e capacità', 'assistenziale'] },
  { id: 'esiti', x: 720, y: 178, lines: ['Esiti di salute', 'della popolazione'] },
];

const count = (id: DimensionId) => DIMENSIONS.find((d) => d.id === id)!.indicators.length;

interface Edge {
  d: string;
  kind: 'model' | 'assoc';
  label?: [string, string];
  lx?: number;
  ly?: number;
}

const EDGES: Edge[] = [
  // Relazioni esplorate con correlazioni e confronti
  { d: 'M240 205 C 300 205, 310 82, 362 82', kind: 'assoc' },
  { d: 'M240 255 C 300 255, 310 378, 362 378', kind: 'assoc' },
  { d: 'M480 134 L 480 318', kind: 'assoc' },
  // Relazioni oggetto dei modelli di regressione
  { d: 'M240 230 L 712 230', kind: 'model', label: ['PIL pro capite →', 'speranza di vita'], lx: 480, ly: 214 },
  {
    d: 'M590 82 C 660 82, 660 205, 712 205',
    kind: 'model',
    label: ['Finanziamento →', 'mortalità infantile'],
    lx: 700,
    ly: 104,
  },
  {
    d: 'M590 378 C 660 378, 660 255, 712 255',
    kind: 'model',
    label: ['Risorse →', 'risultati di salute'],
    lx: 700,
    ly: 348,
  },
];

/**
 * Schema concettuale delle relazioni tra le quattro dimensioni.
 * Indica quali legami l'analisi intende studiare, non la loro intensità.
 */
export function RelationsDiagram() {
  return (
    <figure className={styles.figure}>
      <svg className={styles.svg} viewBox="0 0 960 460" role="img" aria-labelledby="relations-title relations-desc">
        <title id="relations-title">Schema delle relazioni tra le quattro dimensioni</title>
        <desc id="relations-desc">
          Il contesto economico è collegato alla spesa sanitaria, alle risorse assistenziali e agli esiti di salute. Spesa
          e risorse sono collegate tra loro e agli esiti di salute. I modelli di regressione riguardano tre relazioni: PIL
          pro capite e speranza di vita, finanziamento sanitario e mortalità infantile, risorse disponibili e risultati
          di salute.
        </desc>
        <defs>
          <marker id="arrow-model" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto">
            <path d="M0 0 10 5 0 10z" className={styles.arrowModel} />
          </marker>
          <marker id="arrow-assoc" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto">
            <path d="M0 0 10 5 0 10z" className={styles.arrowAssoc} />
          </marker>
        </defs>

        {EDGES.map((e) => (
          <path
            key={e.d}
            d={e.d}
            className={e.kind === 'model' ? styles.edgeModel : styles.edgeAssoc}
            markerEnd={`url(#arrow-${e.kind})`}
          />
        ))}

        {EDGES.filter((e) => e.label).map((e) => (
          <g key={`label-${e.d}`} className={styles.edgeLabel} transform={`translate(${e.lx} ${e.ly})`}>
            <rect x={-82} y={-22} width={164} height={44} rx={8} />
            <text y={-4} textAnchor="middle">
              {e.label![0]}
            </text>
            <text y={13} textAnchor="middle">
              {e.label![1]}
            </text>
          </g>
        ))}

        {NODES.map((n) => {
          const outcome = n.id === 'esiti';
          return (
            <g key={n.id} transform={`translate(${n.x} ${n.y})`} className={outcome ? styles.nodeOutcome : styles.node}>
              <rect width={W} height={H} rx={14} />
              <svg x={18} y={18} width={30} height={30} className={styles.nodeIcon}>
                <DimensionIcon id={n.id} />
              </svg>
              <text x={60} y={33} className={styles.nodeTitle}>
                {n.lines[0]}
              </text>
              <text x={60} y={53} className={styles.nodeTitle}>
                {n.lines[1]}
              </text>
              <text x={60} y={82} className={styles.nodeMeta}>
                {count(n.id)} {count(n.id) === 1 ? 'indicatore' : 'indicatori'}
              </text>
            </g>
          );
        })}
      </svg>

      {/* Versione compatta per schermi stretti */}
      <div className={styles.compact}>
        <ol className={styles.compactNodes}>
          {NODES.map((n) => (
            <li key={n.id} className={n.id === 'esiti' ? styles.compactOutcome : undefined}>
              <DimensionIcon id={n.id} className={styles.compactIcon} />
              <span>{n.lines.join(' ')}</span>
            </li>
          ))}
        </ol>
        <p className={styles.compactTitle}>Relazioni studiate con modelli di regressione</p>
        <ul className={styles.compactEdges}>
          {EDGES.filter((e) => e.label).map((e) => (
            <li key={e.d}>{e.label!.join(' ')}</li>
          ))}
        </ul>
      </div>

      <figcaption className={styles.legend}>
        <span className="illustrative-note">Schema concettuale</span>
        <span className={styles.legendItem}>
          <svg viewBox="0 0 36 10" aria-hidden="true">
            <path d="M1 5h30" className={styles.edgeModel} />
          </svg>
          Relazioni studiate con modelli di regressione
        </span>
        <span className={styles.legendItem}>
          <svg viewBox="0 0 36 10" aria-hidden="true">
            <path d="M1 5h30" className={styles.edgeAssoc} />
          </svg>
          Relazioni esplorate con correlazioni e confronti
        </span>
      </figcaption>
    </figure>
  );
}
