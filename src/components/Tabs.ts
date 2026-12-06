import type { KeyboardEvent } from 'react';

/** Navigazione da tastiera per un elenco di schede (frecce, Home, Fine). */
export function tabKeyHandler<T extends string>(ids: readonly T[], current: T, select: (id: T) => void, prefix: string) {
  return (e: KeyboardEvent) => {
    const i = ids.indexOf(current);
    let next = i;
    if (e.key === 'ArrowDown' || e.key === 'ArrowRight') next = (i + 1) % ids.length;
    else if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') next = (i - 1 + ids.length) % ids.length;
    else if (e.key === 'Home') next = 0;
    else if (e.key === 'End') next = ids.length - 1;
    else return;
    e.preventDefault();
    select(ids[next]);
    document.getElementById(`${prefix}-${ids[next]}`)?.focus();
  };
}
