import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter, MemoryRouter } from 'react-router-dom';
import '@fontsource/ibm-plex-sans/400.css';
import '@fontsource/ibm-plex-sans/500.css';
import '@fontsource/ibm-plex-sans/600.css';
import '@fontsource/ibm-plex-sans/400-italic.css';
import '@fontsource-variable/source-serif-4';
import '@fontsource-variable/source-serif-4/wght-italic.css';
import './styles/global.css';
import App from './App';

// Il percorso base (es. /my-site/ su GitHub Pages) viene da vite.config.ts.
const basename = import.meta.env.BASE_URL.replace(/\/$/, '') || '/';

// VITE_ROUTER=memory: navigazione senza modificare l'indirizzo, per le anteprime
// ospitate in un frame (es. un artifact di claude.ai). Di norma: BrowserRouter.
const app =
  import.meta.env.VITE_ROUTER === 'memory' ? (
    <MemoryRouter>
      <App />
    </MemoryRouter>
  ) : (
    <BrowserRouter basename={basename}>
      <App />
    </BrowserRouter>
  );

createRoot(document.getElementById('root')!).render(<StrictMode>{app}</StrictMode>);
