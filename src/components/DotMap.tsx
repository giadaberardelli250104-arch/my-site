import { MAP_DOTS, MAP_HEIGHT, MAP_WIDTH, PARALLELS, SPHERE_PATH } from '../data/worldDots';
import styles from './DotMap.module.css';

// Tutti i punti in un unico tracciato: un segmento nullo con estremità
// arrotondate disegna un punto. Molto più leggero di migliaia di <circle>.
const DOTS_PATH = MAP_DOTS.map(([x, y]) => `M${x} ${y}h0`).join('');

const LAT_LABEL: Record<number, string> = { 60: '60°N', 30: '30°N', 0: '0°', [-30]: '30°S' };

interface DotMapProps {
  tone?: 'dark' | 'light';
  className?: string;
}

/**
 * Mappa del mondo a griglia di punti, puramente decorativa.
 * I punti hanno tutti lo stesso aspetto e non rappresentano alcun dato.
 */
export function DotMap({ tone = 'dark', className = '' }: DotMapProps) {
  return (
    <svg
      className={`${styles.map} ${tone === 'light' ? styles.light : ''} ${className}`}
      viewBox={`0 0 ${MAP_WIDTH} ${MAP_HEIGHT}`}
      role="img"
      aria-label="Illustrazione: mappa del mondo composta da punti, senza valori associati"
    >
      <defs>
        <clipPath id={`dotmap-sphere-${tone}`}>
          <path d={SPHERE_PATH} />
        </clipPath>
      </defs>

      <path d={SPHERE_PATH} className={styles.sphere} />

      <g clipPath={`url(#dotmap-sphere-${tone})`}>
        {PARALLELS.map((p) => (
          <line key={p.lat} x1={0} x2={MAP_WIDTH} y1={p.y} y2={p.y} className={styles.parallel} />
        ))}
      </g>

      <path d={DOTS_PATH} className={styles.dots} />

      <g className={styles.labels} aria-hidden="true">
        {PARALLELS.map((p) => (
          <text key={p.lat} x={p.x0 - 8} y={p.y + 4} textAnchor="end">
            {LAT_LABEL[p.lat]}
          </text>
        ))}
      </g>
    </svg>
  );
}
