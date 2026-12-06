import { MAP_DOTS, MAP_HEIGHT, MAP_WIDTH, PARALLELS, SPHERE_PATH } from '../data/worldDots';
import styles from './DotMap.module.css';

// Tutti i punti in un unico tracciato: un segmento nullo con estremità
// arrotondate disegna un punto. Molto più leggero di migliaia di <circle>.
const DOTS_PATH = MAP_DOTS.map(([x, y]) => `M${x} ${y}h0`).join('');

const LAT_LABEL: Record<number, string> = { 60: '60°N', 30: '30°N', 0: '0°', [-30]: '30°S' };

interface DotMapProps {
  className?: string;
}

/**
 * Mappa del mondo a griglia di punti, puramente decorativa.
 * I punti hanno tutti lo stesso aspetto e non rappresentano alcun dato.
 */
export function DotMap({ className = '' }: DotMapProps) {
  return (
    <svg
      className={`${styles.map} ${className}`}
      viewBox={`0 0 ${MAP_WIDTH} ${MAP_HEIGHT}`}
      role="img"
      aria-label="Illustrazione: mappa del mondo composta da punti, senza valori associati"
    >
      <defs>
        <linearGradient id="dotmap-tint" x1="0" x2="1" y1="0" y2="1">
          <stop offset="0" stopColor="var(--petrol-700)" />
          <stop offset="1" stopColor="var(--sage-500)" />
        </linearGradient>
        <clipPath id="dotmap-sphere">
          <path d={SPHERE_PATH} />
        </clipPath>
      </defs>

      <path d={SPHERE_PATH} className={styles.sphere} />

      <g clipPath="url(#dotmap-sphere)">
        {PARALLELS.map((p) => (
          <line key={p.lat} x1={0} x2={MAP_WIDTH} y1={p.y} y2={p.y} className={p.lat === 0 ? styles.equator : styles.parallel} />
        ))}
      </g>

      <path d={DOTS_PATH} className={styles.dots} stroke="url(#dotmap-tint)" />

      <g className={styles.labels} aria-hidden="true">
        {PARALLELS.map((p) => (
          <text key={p.lat} x={p.x0 - 8} y={p.y + 4} textAnchor="end">
            {LAT_LABEL[p.lat]}
          </text>
        ))}
      </g>

      <rect className={styles.scan} x="0" y="0" width="2" height={MAP_HEIGHT} />
    </svg>
  );
}
