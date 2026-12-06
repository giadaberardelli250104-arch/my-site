import type { ReactNode } from 'react';
import styles from './SectionHeading.module.css';

interface SectionHeadingProps {
  eyebrow?: string;
  title: ReactNode;
  intro?: ReactNode;
  id?: string;
  align?: 'left' | 'split';
  tone?: 'dark' | 'light';
  level?: 'h2' | 'h3';
}

export function SectionHeading({
  eyebrow,
  title,
  intro,
  id,
  align = 'left',
  tone = 'dark',
  level = 'h2',
}: SectionHeadingProps) {
  const Heading = level;
  return (
    <div className={`${styles.heading} ${styles[align]} ${tone === 'light' ? styles.light : ''}`}>
      <div className={styles.titleBlock}>
        {eyebrow && <p className="eyebrow">{eyebrow}</p>}
        <Heading id={id} className={styles.title}>
          {title}
        </Heading>
      </div>
      {intro && <div className={styles.intro}>{intro}</div>}
    </div>
  );
}
