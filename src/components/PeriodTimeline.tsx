import { PROJECT } from '../data/content';
import styles from './PeriodTimeline.module.css';

const START = 1960;
const END = 2025;
const pct = (year: number) => ((year - START) / (END - START)) * 100;
const TICKS = [1960, 1970, 1980, 1990, 2000, 2010, 2023];

interface PeriodTimelineProps {
  tone?: 'dark' | 'light';
}

/**
 * Linea del tempo in scala: l'intera copertura delle serie WDI (dal 1960)
 * e la finestra selezionata per l'analisi (2000–2023).
 */
export function PeriodTimeline({ tone = 'light' }: PeriodTimelineProps) {
  const { start, end } = PROJECT.period;
  return (
    <figure className={`${styles.figure} ${tone === 'dark' ? styles.dark : ''}`}>
      <div className={styles.track} aria-hidden="true">
        <div className={styles.available} style={{ left: 0, width: `${pct(end)}%` }} />
        <div className={styles.window} style={{ left: `${pct(start)}%`, width: `${pct(end) - pct(start)}%` }}>
          <span className={styles.windowLabel}>Periodo di analisi</span>
        </div>
        {TICKS.map((year) => (
          <span
            key={year}
            className={`${styles.tick} ${year === start || year === end ? styles.tickStrong : ''}`}
            style={{ left: `${pct(year)}%` }}
          >
            {year}
          </span>
        ))}
      </div>
      <figcaption className={styles.caption}>
        Serie storiche WDI disponibili dal 1960; l’analisi considera gli anni {start}–{end}.
      </figcaption>
    </figure>
  );
}
