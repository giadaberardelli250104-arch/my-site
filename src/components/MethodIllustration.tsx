import type { ReactElement } from 'react';
import type { MethodId } from '../data/content';
import styles from './MethodIllustration.module.css';

/*
 * Schemi illustrativi delle tecniche statistiche.
 * Le forme sono generiche e prive di assi numerici: spiegano il metodo,
 * non mostrano risultati del progetto.
 */

// Nuvola di punti fissa (coordinate nel riquadro 0–120 × 0–80).
const CLOUD: ReadonlyArray<readonly [number, number]> = [
  [14, 62], [20, 58], [24, 64], [29, 52], [33, 56], [38, 47], [41, 54], [46, 44],
  [50, 49], [55, 40], [58, 46], [63, 36], [67, 41], [71, 33], [76, 37], [80, 28],
  [85, 33], [89, 25], [94, 29], [98, 21], [103, 24], [107, 17],
];

const lineY = (x: number) => 66 - 0.47 * x;

const SHAPES: Record<MethodId, ReactElement> = {
  descrittive: (
    <>
      {[10, 22, 38, 52, 40, 26, 14, 8].map((h, i) => (
        <rect key={i} x={10 + i * 13} y={70 - h} width={10} height={h} rx={1.5} className={styles.bar} />
      ))}
      <line x1={57} x2={57} y1={8} y2={72} className={styles.accentLine} />
      <line x1={52} x2={52} y1={14} y2={72} className={styles.dashed} />
      <path d="M33 10h48" className={styles.range} />
      <path d="M33 7v6M81 7v6" className={styles.range} />
    </>
  ),
  confronti: (
    <>
      {[
        [56, 34],
        [44, 50],
        [30, 22],
      ].map(([a, b], i) => (
        <g key={i}>
          <rect x={10} y={12 + i * 22} width={a} height={7} rx={1.5} className={styles.bar} />
          <rect x={10} y={21 + i * 22} width={b} height={7} rx={1.5} className={styles.barAlt} />
        </g>
      ))}
      <line x1={10} x2={10} y1={8} y2={74} className={styles.axis} />
      <line x1={58} x2={58} y1={8} y2={74} className={styles.dashed} />
    </>
  ),
  correlazioni: (
    <>
      {CLOUD.map(([x, y], i) => (
        <circle key={i} cx={x} cy={y + ((i * 7) % 11) - 5} r={2.6} className={styles.point} />
      ))}
      <path d="M8 74V6M8 74h108" className={styles.axis} />
    </>
  ),
  regressioni: (
    <>
      {CLOUD.map(([x, y], i) => (
        <circle key={i} cx={x} cy={y + ((i * 7) % 11) - 5} r={2.4} className={styles.pointSoft} />
      ))}
      <line x1={10} y1={lineY(10)} x2={112} y2={lineY(112)} className={styles.accentLine} />
      <path d="M8 74V6M8 74h108" className={styles.axis} />
    </>
  ),
  residui: (
    <>
      <line x1={10} y1={lineY(10)} x2={112} y2={lineY(112)} className={styles.accentLine} />
      {CLOUD.filter((_, i) => i % 2 === 0).map(([x], i) => {
        const offset = [-12, 9, -6, 14, -10, 5, -15, 8, -4, 11, -8][i] ?? 0;
        const y0 = lineY(x);
        return (
          <g key={x}>
            <line x1={x} x2={x} y1={y0} y2={y0 + offset} className={styles.residual} />
            <circle cx={x} cy={y0 + offset} r={2.6} className={offset < 0 ? styles.point : styles.pointAlt} />
          </g>
        );
      })}
      <path d="M8 74V6M8 74h108" className={styles.axis} />
    </>
  ),
  temporale: (
    <>
      <path d="M10 60 C 30 56, 40 48, 58 44 S 90 30, 112 22" className={styles.series} />
      <path d="M10 46 C 28 46, 44 42, 60 40 S 92 40, 112 34" className={styles.seriesAlt} />
      <path d="M8 74h108" className={styles.axis} />
      {[10, 34, 58, 82, 106].map((x) => (
        <line key={x} x1={x} x2={x} y1={74} y2={77} className={styles.axis} />
      ))}
    </>
  ),
};

interface MethodIllustrationProps {
  id: MethodId;
  className?: string;
}

export function MethodIllustration({ id, className = '' }: MethodIllustrationProps) {
  return (
    <svg className={`${styles.svg} ${className}`} viewBox="0 0 120 80" aria-hidden="true">
      {SHAPES[id]}
    </svg>
  );
}
