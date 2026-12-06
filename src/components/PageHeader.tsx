import type { ReactNode } from 'react';
import styles from './PageHeader.module.css';

interface MetaItem {
  label: string;
  value: ReactNode;
}

interface PageHeaderProps {
  eyebrow: string;
  title: ReactNode;
  lead: ReactNode;
  meta?: MetaItem[];
  aside?: ReactNode;
}

/** Intestazione delle pagine interne. */
export function PageHeader({ eyebrow, title, lead, meta, aside }: PageHeaderProps) {
  return (
    <header className={styles.header}>
      <div className={`container ${styles.inner} ${aside ? styles.withAside : ''}`}>
        <div className={styles.text}>
          <p className="eyebrow">{eyebrow}</p>
          <h1 className={styles.title}>{title}</h1>
          <p className={styles.lead}>{lead}</p>
        </div>
        {aside && <div className={styles.aside}>{aside}</div>}
      </div>
      {meta && (
        <div className="container">
          <dl className={styles.meta}>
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
