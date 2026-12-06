import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { NAV_ITEMS } from '../config/navigation';
import { SOURCE } from '../data/content';
import { Logo } from './Logo';
import styles from './Header.module.css';

export function Header() {
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();

  // Chiude il menu mobile quando si cambia pagina.
  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    if (!open) return undefined;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    document.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [open]);

  const pages = NAV_ITEMS.filter((item) => item.to !== '/dashboard');

  return (
    <>
      <div className={styles.utility}>
        <div className={`container ${styles.utilityInner}`}>
          <p>Progetto universitario di analisi economico-statistica</p>
          <p className={styles.utilitySource}>
            Dati:{' '}
            <a href={SOURCE.url} target="_blank" rel="noopener noreferrer">
              {SOURCE.name}, {SOURCE.publisher}
              <span className="visually-hidden"> (si apre in una nuova scheda)</span>
            </a>
          </p>
        </div>
      </div>

      <header className={`${styles.header} ${open ? styles.isOpen : ''}`}>
        <div className={`container ${styles.bar}`}>
          <Link to="/" className={styles.brand} aria-label="Global Health Dashboard — torna alla home">
            <Logo />
          </Link>

          <button
            type="button"
            className={styles.toggle}
            aria-expanded={open}
            aria-controls="main-navigation"
            onClick={() => setOpen((v) => !v)}
          >
            <span className={styles.toggleLabel}>{open ? 'Chiudi' : 'Menu'}</span>
            <span className={styles.toggleLines} aria-hidden="true" />
          </button>

          <nav id="main-navigation" className={styles.nav} aria-label="Navigazione principale">
            <ul className={styles.list}>
              {pages.map((item) => (
                <li key={item.to}>
                  <NavLink
                    to={item.to}
                    end={item.to === '/'}
                    className={({ isActive }) => `${styles.link} ${isActive ? styles.active : ''}`}
                  >
                    {item.label}
                  </NavLink>
                </li>
              ))}
            </ul>
            <NavLink
              to="/dashboard"
              className={({ isActive }) => `${styles.dashboardLink} ${isActive ? styles.dashboardActive : ''}`}
            >
              Dashboard
            </NavLink>
          </nav>
        </div>
      </header>
    </>
  );
}
