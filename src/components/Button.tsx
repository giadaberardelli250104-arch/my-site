import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import styles from './Button.module.css';

type Variant = 'primary' | 'secondary' | 'inverse' | 'outlineLight';

interface ButtonLinkProps {
  to: string;
  children: ReactNode;
  variant?: Variant;
  external?: boolean;
}

/** Collegamento con aspetto di pulsante, interno (router) o esterno. */
export function ButtonLink({ to, children, variant = 'primary', external = false }: ButtonLinkProps) {
  const className = `${styles.button} ${styles[variant]}`;

  if (external) {
    return (
      <a className={className} href={to} target="_blank" rel="noopener noreferrer">
        {children}
        <span className={styles.arrow} aria-hidden="true">
          ↗
        </span>
        <span className="visually-hidden"> (si apre in una nuova scheda)</span>
      </a>
    );
  }

  return (
    <Link className={className} to={to}>
      {children}
      <span className={styles.arrow} aria-hidden="true">
        →
      </span>
    </Link>
  );
}
