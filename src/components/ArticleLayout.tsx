import { useEffect, useState, type ReactNode } from 'react';
import styles from './ArticleLayout.module.css';

export interface TocItem {
  id: string;
  label: string;
}

interface ArticleLayoutProps {
  toc: TocItem[];
  tocTitle?: string;
  children: ReactNode;
}

/**
 * Impaginazione a due colonne per le pagine di approfondimento:
 * indice laterale fisso con evidenziazione della sezione visibile.
 */
export function ArticleLayout({ toc, tocTitle = 'In questa pagina', children }: ArticleLayoutProps) {
  const [current, setCurrent] = useState(toc[0]?.id);

  useEffect(() => {
    const sections = toc
      .map((item) => document.getElementById(item.id))
      .filter((el): el is HTMLElement => el !== null);
    if (!('IntersectionObserver' in window) || sections.length === 0) return undefined;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((e) => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible[0]) setCurrent(visible[0].target.id);
      },
      { rootMargin: '-20% 0px -65% 0px' },
    );
    sections.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, [toc]);

  return (
    <div className={`container ${styles.layout}`}>
      <nav className={styles.toc} aria-label={tocTitle}>
        <p className={styles.tocTitle}>{tocTitle}</p>
        <ol>
          {toc.map((item, i) => (
            <li key={item.id}>
              <a
                href={`#${item.id}`}
                className={current === item.id ? styles.current : undefined}
                aria-current={current === item.id ? 'location' : undefined}
              >
                <span className={styles.tocIndex}>{String(i + 1).padStart(2, '0')}</span>
                {item.label}
              </a>
            </li>
          ))}
        </ol>
      </nav>
      <div className={styles.content}>{children}</div>
    </div>
  );
}
