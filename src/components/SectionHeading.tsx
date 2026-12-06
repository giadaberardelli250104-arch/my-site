import type { ReactNode } from 'react';
import styles from './SectionHeading.module.css';

interface SectionHeadingProps {
  kicker?: string;
  title: ReactNode;
  intro?: ReactNode;
  id?: string;
  layout?: 'stacked' | 'split';
  tone?: 'dark' | 'light';
}

export function SectionHeading({ kicker, title, intro, id, layout = 'stacked', tone = 'dark' }: SectionHeadingProps) {
  return (
    <div className={`${styles.heading} ${styles[layout]} ${tone === 'light' ? styles.light : ''}`}>
      <div className={styles.titleBlock}>
        {kicker && <p className={`kicker ${tone === 'light' ? 'kicker-light' : ''}`}>{kicker}</p>}
        <h2 id={id} className={styles.title}>
          {title}
        </h2>
      </div>
      {intro && <div className={styles.intro}>{intro}</div>}
    </div>
  );
}
