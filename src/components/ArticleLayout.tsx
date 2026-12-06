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
    // Osserva l'intera sezione che contiene ciascun titolo, non solo il titolo.
    const targets = new Map<Element, string>();
    toc.forEach((item) => {
      const heading = document.getElementById(item.id);
      if (heading) targets.set(heading.closest('section') ?? heading, item.id);
    });
    if (!('IntersectionObserver' in window) || targets.size === 0) return undefined;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        const id = visible[0] && targets.get(visible[0].target);
        if (id) setCurrent(id);
      },
      { rootMargin: '-30% 0px -60% 0px' },
    );
    targets.forEach((_, el) => observer.observe(el));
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
                <span className={styles.tocIndex}>{i + 1}</span>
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
