import { useState } from 'react';
import { Link } from 'react-router-dom';
import { METHODS, type MethodId } from '../data/content';
import { MethodIllustration } from './MethodIllustration';
import { tabKeyHandler } from './Tabs';
import styles from './MethodExplorer.module.css';

const IDS = METHODS.map((m) => m.id);

/** Le sei elaborazioni come schede, con lo schema illustrativo di ciascuna. */
export function MethodExplorer() {
  const [selected, setSelected] = useState<MethodId>(METHODS[0].id);
  const m = METHODS.find((x) => x.id === selected) ?? METHODS[0];
  const onKey = tabKeyHandler(IDS, selected, setSelected, 'methodtab');

  return (
    <div className={styles.explorer}>
      <div className={styles.tabs} role="tablist" aria-label="Elaborazioni statistiche">
        {METHODS.map((method) => {
          const active = method.id === selected;
          return (
            <button
              key={method.id}
              id={`methodtab-${method.id}`}
              type="button"
              role="tab"
              aria-selected={active}
              aria-controls="methodpanel"
              tabIndex={active ? 0 : -1}
              className={`${styles.tab} ${active ? styles.active : ''}`}
              onClick={() => setSelected(method.id)}
              onKeyDown={onKey}
            >
              {method.name}
            </button>
          );
        })}
      </div>

      <div id="methodpanel" role="tabpanel" aria-labelledby={`methodtab-${m.id}`} className={styles.panel} key={m.id}>
        <figure className={styles.figure}>
          <MethodIllustration id={m.id} />
          <figcaption>Schema illustrativo del metodo, senza dati del progetto.</figcaption>
        </figure>
        <div className={styles.text}>
          <h3 className={styles.name}>{m.name}</h3>
          <p className={styles.what}>{m.what}</p>
          <p className={styles.studies}>{m.studies}</p>
          <p className={styles.involves}>
            <span>Indicatori coinvolti:</span> {m.involves.join(', ')}.
          </p>
          <Link to={`/metodologia#${m.id}`} className="text-link">
            Approfondisci
          </Link>
        </div>
      </div>
    </div>
  );
}
