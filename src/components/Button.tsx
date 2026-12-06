import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import styles from './Button.module.css';

type Variant = 'primary' | 'secondary' | 'ghost' | 'light';

interface ButtonLinkProps {
  to: string;
  children: ReactNode;
  variant?: Variant;
  icon?: 'arrow' | 'dashboard' | 'external' | 'none';
  external?: boolean;
}

const icons = {
  arrow: <path d="M4 10h12m-5-5 5 5-5 5" />,
  external: <path d="M8 4H4v12h12v-4M11 4h5v5m0-5-8 8" />,
  dashboard: <path d="M3.5 3.5h5.5v7H3.5zM11 3.5h5.5v4H11zM11 9.5h5.5v7H11zM3.5 12.5h5.5v4H3.5z" />,
};

/** Collegamento con aspetto di pulsante, interno (router) o esterno. */
export function ButtonLink({ to, children, variant = 'primary', icon = 'arrow', external = false }: ButtonLinkProps) {
  const className = `${styles.button} ${styles[variant]}`;
  const glyph =
    icon === 'none' ? null : (
      <svg className={`${styles.icon} ${icon === 'arrow' ? styles.arrow : ''}`} viewBox="0 0 20 20" aria-hidden="true">
        {icons[icon]}
      </svg>
    );

  if (external) {
    return (
      <a className={className} href={to} target="_blank" rel="noopener noreferrer">
        {icon === 'dashboard' && glyph}
        <span>{children}</span>
        {icon !== 'dashboard' && glyph}
        <span className="visually-hidden"> (si apre in una nuova scheda)</span>
      </a>
    );
  }

  return (
    <Link className={className} to={to}>
      {icon === 'dashboard' && glyph}
      <span>{children}</span>
      {icon !== 'dashboard' && glyph}
    </Link>
  );
}
