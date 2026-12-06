import { useEffect, useRef } from 'react';
import { GLOBE_POINTS } from '../data/globePoints';
import styles from './Globe.module.css';

/*
 * Globo 3D interattivo disegnato su canvas (proiezione ortografica).
 * Si trascina per ruotarlo (anche con le frecce della tastiera); a riposo
 * ruota lentamente. I punti indicano solo le terre emerse: nessun dato.
 */

const DEG = Math.PI / 180;

// Coordinate cartesiane dei punti, calcolate una sola volta.
const COUNT = GLOBE_POINTS.length / 2;
const XYZ = new Float32Array(COUNT * 3);
for (let i = 0; i < COUNT; i++) {
  const lon = (GLOBE_POINTS[i * 2] / 10) * DEG;
  const lat = (GLOBE_POINTS[i * 2 + 1] / 10) * DEG;
  XYZ[i * 3] = Math.cos(lat) * Math.sin(lon);
  XYZ[i * 3 + 1] = Math.sin(lat);
  XYZ[i * 3 + 2] = Math.cos(lat) * Math.cos(lon);
}

// Reticolo: meridiani ogni 30°, paralleli ogni 30°.
const GRID: Float32Array[] = [];
for (let lon = -180; lon < 180; lon += 30) {
  const line = new Float32Array(61 * 3);
  for (let k = 0; k <= 60; k++) {
    const lat = (-90 + k * 3) * DEG;
    line.set([Math.cos(lat) * Math.sin(lon * DEG), Math.sin(lat), Math.cos(lat) * Math.cos(lon * DEG)], k * 3);
  }
  GRID.push(line);
}
for (let lat = -60; lat <= 60; lat += 30) {
  const line = new Float32Array(73 * 3);
  for (let k = 0; k <= 72; k++) {
    const lon = (-180 + k * 5) * DEG;
    line.set([Math.cos(lat * DEG) * Math.sin(lon), Math.sin(lat * DEG), Math.cos(lat * DEG) * Math.cos(lon)], k * 3);
  }
  GRID.push(line);
}

interface GlobeProps {
  className?: string;
}

export function Globe({ className = '' }: GlobeProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;
    const ctx = canvas.getContext('2d');
    if (!ctx) return undefined;

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const css = getComputedStyle(canvas);
    const color = {
      land: css.getPropertyValue('--globe-land').trim() || '#dceaf4',
      grid: css.getPropertyValue('--globe-grid').trim() || 'rgba(220,234,244,0.12)',
      sphere: css.getPropertyValue('--globe-sphere').trim() || '#16375a',
      rim: css.getPropertyValue('--globe-rim').trim() || 'rgba(220,234,244,0.35)',
    };

    const state = {
      yaw: -20 * DEG, // rotazione orizzontale iniziale: Europa e Africa in vista
      pitch: 20 * DEG, // inclinazione: emisfero nord verso l’osservatore
      velocity: 0,
      dragging: false,
      lastX: 0,
      lastY: 0,
      idleSince: 0,
      visible: true,
      width: 0,
      height: 0,
      dpr: 1,
    };

    let frame = 0;

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      state.dpr = Math.min(window.devicePixelRatio || 1, 2);
      state.width = rect.width;
      state.height = rect.height;
      canvas.width = Math.round(rect.width * state.dpr);
      canvas.height = Math.round(rect.height * state.dpr);
      draw();
    };

    const project = (x: number, y: number, z: number) => {
      // Rotazione attorno all'asse verticale (yaw), poi a quello orizzontale (pitch).
      const cy = Math.cos(state.yaw);
      const sy = Math.sin(state.yaw);
      const x1 = x * cy - z * sy;
      const z1 = x * sy + z * cy;
      const cp = Math.cos(state.pitch);
      const sp = Math.sin(state.pitch);
      const y2 = y * cp - z1 * sp;
      const z2 = y * sp + z1 * cp;
      return [x1, y2, z2] as const;
    };

    function draw() {
      const { width: W, height: H, dpr } = state;
      if (!ctx || W === 0) return;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, W, H);

      const R = Math.min(W, H) * 0.46;
      const cx = W / 2;
      const cy = H / 2;

      // Sfera
      ctx.beginPath();
      ctx.arc(cx, cy, R, 0, Math.PI * 2);
      ctx.fillStyle = color.sphere;
      ctx.fill();
      ctx.lineWidth = 1;
      ctx.strokeStyle = color.rim;
      ctx.stroke();

      // Reticolo (solo l'emisfero visibile)
      ctx.strokeStyle = color.grid;
      ctx.lineWidth = 0.8;
      for (const line of GRID) {
        ctx.beginPath();
        let pen = false;
        for (let k = 0; k < line.length; k += 3) {
          const [px, py, pz] = project(line[k], line[k + 1], line[k + 2]);
          if (pz > 0) {
            const sx = cx + px * R;
            const sy = cy - py * R;
            if (pen) ctx.lineTo(sx, sy);
            else ctx.moveTo(sx, sy);
            pen = true;
          } else {
            pen = false;
          }
        }
        ctx.stroke();
      }

      // Terre emerse: punti più grandi e chiari verso l'osservatore
      ctx.fillStyle = color.land;
      const base = Math.max(1, R / 210);
      for (let i = 0; i < COUNT; i++) {
        const [px, py, pz] = project(XYZ[i * 3], XYZ[i * 3 + 1], XYZ[i * 3 + 2]);
        if (pz <= 0.02) continue;
        ctx.globalAlpha = 0.25 + 0.75 * pz;
        const r = base * (0.65 + 0.6 * pz);
        ctx.fillRect(cx + px * R - r, cy - py * R - r, r * 2, r * 2);
      }
      ctx.globalAlpha = 1;
    }

    const tick = (t: number) => {
      frame = 0;
      if (!state.visible) return;
      if (!state.dragging) {
        if (Math.abs(state.velocity) > 0.00005) {
          state.yaw += state.velocity;
          state.velocity *= 0.94; // inerzia dopo il trascinamento
        } else if (!reduced && t - state.idleSince > 2500) {
          state.yaw += 0.0016; // rotazione lenta a riposo
        }
      }
      draw();
      schedule();
    };

    const schedule = () => {
      if (!frame && !reduced) frame = requestAnimationFrame(tick);
    };

    const onDown = (e: PointerEvent) => {
      state.dragging = true;
      state.velocity = 0;
      state.lastX = e.clientX;
      state.lastY = e.clientY;
      canvas.setPointerCapture(e.pointerId);
    };
    const onMove = (e: PointerEvent) => {
      if (!state.dragging) return;
      const R = Math.min(state.width, state.height) * 0.46 || 1;
      const dx = e.clientX - state.lastX;
      const dy = e.clientY - state.lastY;
      state.lastX = e.clientX;
      state.lastY = e.clientY;
      state.yaw += dx / R;
      state.pitch = Math.max(-60 * DEG, Math.min(60 * DEG, state.pitch + dy / R));
      state.velocity = dx / R;
      if (reduced) draw();
    };
    const onUp = (e: PointerEvent) => {
      state.dragging = false;
      state.idleSince = performance.now();
      if (canvas.hasPointerCapture(e.pointerId)) canvas.releasePointerCapture(e.pointerId);
      if (reduced) state.velocity = 0;
    };
    const onKey = (e: KeyboardEvent) => {
      const step = 10 * DEG;
      if (e.key === 'ArrowLeft') state.yaw -= step;
      else if (e.key === 'ArrowRight') state.yaw += step;
      else if (e.key === 'ArrowUp') state.pitch = Math.max(-60 * DEG, state.pitch - step);
      else if (e.key === 'ArrowDown') state.pitch = Math.min(60 * DEG, state.pitch + step);
      else return;
      e.preventDefault();
      state.velocity = 0;
      state.idleSince = performance.now();
      draw();
    };

    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(canvas);

    // Ferma l'animazione quando il globo non è visibile.
    const visibilityObserver = new IntersectionObserver(([entry]) => {
      state.visible = entry.isIntersecting;
      if (state.visible) schedule();
    });
    visibilityObserver.observe(canvas);

    canvas.addEventListener('pointerdown', onDown);
    canvas.addEventListener('pointermove', onMove);
    canvas.addEventListener('pointerup', onUp);
    canvas.addEventListener('pointercancel', onUp);
    canvas.addEventListener('keydown', onKey);

    resize();
    schedule();

    return () => {
      cancelAnimationFrame(frame);
      resizeObserver.disconnect();
      visibilityObserver.disconnect();
      canvas.removeEventListener('pointerdown', onDown);
      canvas.removeEventListener('pointermove', onMove);
      canvas.removeEventListener('pointerup', onUp);
      canvas.removeEventListener('pointercancel', onUp);
      canvas.removeEventListener('keydown', onKey);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className={`${styles.globe} ${className}`}
      tabIndex={0}
      role="img"
      aria-label="Globo terrestre interattivo: trascinalo o usa le frecce della tastiera per ruotarlo. È un’illustrazione e non rappresenta dati."
    />
  );
}
