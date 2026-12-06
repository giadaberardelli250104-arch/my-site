import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import styles from './PageHeader.module.css';

interface MetaItem {
  label: string;
  value: ReactNode;
}

interface PageHeaderProps {
  section: string;
  title: ReactNode;
  lead: ReactNode;
  meta?: MetaItem[];
}

/** Intestazione delle pagine interne, con percorso di navigazione. */
export function PageHeader({ section, title, lead, meta }: PageHeaderProps) {
  return (
    <header className={styles.header}>
      <div className={`container ${styles.inner}`}>
        <nav aria-label="Percorso" className={styles.crumbs}>
          <ol>
            <li>
              <Link to="/">Home</Link>
            </li>
            <li aria-current="page">{section}</li>
          </ol>
        </nav>
        <div className={styles.grid}>
          <h1 className={styles.title}>{title}</h1>
          <p className={styles.lead}>{lead}</p>
        </div>
      </div>
      {meta && (
        <div className={styles.metaBand}>
          <dl className={`container ${styles.meta}`}>
            {meta.map((item) => (
              <div key={item.label} className={styles.metaItem}>
                <dt>{item.label}</dt>
                <dd>{item.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      )}
    </header>
  );
}
