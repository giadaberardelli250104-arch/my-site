import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

/**
 * Al cambio di pagina riporta la vista in alto; se l'indirizzo contiene
 * un'ancora (#sezione) scorre fino alla sezione corrispondente.
 */
export function ScrollManager() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) {
      const id = decodeURIComponent(hash.slice(1));
      const frame = requestAnimationFrame(() => {
        document.getElementById(id)?.scrollIntoView({ block: 'start' });
      });
      return () => cancelAnimationFrame(frame);
    }
    window.scrollTo(0, 0);
    return undefined;
  }, [pathname, hash]);

  return null;
}
