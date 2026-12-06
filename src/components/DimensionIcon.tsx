import type { ReactElement } from 'react';
import type { DimensionId } from '../data/content';

const PATHS: Record<DimensionId, ReactElement> = {
  economia: (
    <>
      <path d="M4 20h16" />
      <path d="M6.5 16.5v-3M11 16.5v-6M15.5 16.5V8" />
      <path d="m5 9.5 5-4 3 2.5 6-4.5" />
      <path d="M16 3.5h3v3" />
    </>
  ),
  spesa: (
    <>
      <circle cx="12" cy="12" r="8" />
      <path d="M12 4v8l6.2 5" />
      <path d="M12 12 4.5 9.5" />
    </>
  ),
  risorse: (
    <>
      <path d="M3.5 18.5V7M3.5 15h17v3.5M20.5 15v-3a2.5 2.5 0 0 0-2.5-2.5h-7.5V15" />
      <circle cx="7" cy="11.5" r="1.8" />
      <path d="M15.5 3.5v4M13.5 5.5h4" />
    </>
  ),
  esiti: (
    <>
      <path d="M12 19.5s-7.5-4.6-7.5-10A4.3 4.3 0 0 1 12 6.8a4.3 4.3 0 0 1 7.5 2.7c0 5.4-7.5 10-7.5 10Z" />
      <path d="M6 12h3l1.5-2.5 2 5 1.5-2.5h4" />
    </>
  ),
};

interface DimensionIconProps {
  id: DimensionId;
  className?: string;
}

export function DimensionIcon({ id, className }: DimensionIconProps) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {PATHS[id]}
    </svg>
  );
}
