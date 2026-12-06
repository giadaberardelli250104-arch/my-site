import { Link } from 'react-router-dom';
import { DIMENSIONS, type DimensionId } from '../data/content';
import { tabKeyHandler } from './Tabs';
import styles from './DimensionExplorer.module.css';

interface DimensionExplorerProps {
  selected: DimensionId;
  onSelect: (id: DimensionId) => void;
}

const IDS = DIMENSIONS.map((d) => d.id);

/** Le quattro dimensioni come schede: a sinistra l'elenco, a destra il dettaglio. */
export function DimensionExplorer({ selected, onSelect }: DimensionExplorerProps) {
  const d = DIMENSIONS.find((x) => x.id === selected) ?? DIMENSIONS[0];
  const onKey = tabKeyHandler(IDS, selected, onSelect, 'dimtab');

  return (
    <div className={styles.explorer}>
      <div className={styles.tabs} role="tablist" aria-label="Dimensioni di analisi" aria-orientation="vertical">
        {DIMENSIONS.map((dim) => {
          const active = dim.id === selected;
          return (
            <button
              key={dim.id}
              id={`dimtab-${dim.id}`}
              type="button"
              role="tab"
              aria-selected={active}
              aria-controls="dimpanel"
              tabIndex={active ? 0 : -1}
              className={`${styles.tab} ${active ? styles.active : ''}`}
              onClick={() => onSelect(dim.id)}
              onKeyDown={onKey}
            >
              <span className={styles.tabName}>{dim.name}</span>
              <span className={styles.tabCount}>
                {dim.indicators.length} {dim.indicators.length === 1 ? 'indicatore' : 'indicatori'}
              </span>
            </button>
          );
        })}
      </div>

      <div
        id="dimpanel"
        role="tabpanel"
        aria-labelledby={`dimtab-${d.id}`}
        className={styles.panel}
        key={d.id}
        tabIndex={0}
      >
        <p className={styles.question}>{d.question}</p>
        <p className={styles.description}>{d.description}</p>
        <table className={styles.table}>
          <caption className="visually-hidden">Indicatori della dimensione {d.name}</caption>
          <thead>
            <tr>
              <th scope="col">Indicatore</th>
              <th scope="col">Unità di misura</th>
            </tr>
          </thead>
          <tbody>
            {d.indicators.map((ind) => (
              <tr key={ind.name + ind.unit}>
                <th scope="row">
                  {ind.name}
                  {ind.note && <span className={styles.note}>{ind.note}</span>}
                </th>
                <td>{ind.unit}</td>
              </tr>
            ))}
          </tbody>
        </table>
        <Link to={`/indicatori#${d.id}`} className="text-link">
          Scheda completa: {d.name}
        </Link>
      </div>
    </div>
  );
}
