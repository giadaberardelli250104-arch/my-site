import { ButtonLink } from '../components/Button';
import { usePageTitle } from '../hooks/usePageTitle';
import styles from './NotFound.module.css';

export default function NotFound() {
  usePageTitle('Pagina non trovata');

  return (
    <section className={styles.wrap} aria-labelledby="nf-title">
      <div className="container">
        <p className="eyebrow">Errore 404</p>
        <h1 id="nf-title" className={styles.title}>
          Questa pagina non esiste
        </h1>
        <p className={styles.text}>L’indirizzo potrebbe essere errato o la pagina potrebbe essere stata spostata.</p>
        <div className={styles.actions}>
          <ButtonLink to="/">Torna alla home</ButtonLink>
          <ButtonLink to="/dashboard" variant="secondary" icon="dashboard">
            Dashboard
          </ButtonLink>
        </div>
      </div>
    </section>
  );
}
