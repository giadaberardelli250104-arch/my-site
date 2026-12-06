# Global Health

**PIL, risorse sanitarie ed esiti di salute: analisi degli andamenti mondiali (2000–2023)**

Sito del progetto *Global Health Dashboard* di Giada Berardelli e Alessia Duca.
Dati: [World Development Indicators](https://databank.worldbank.org/source/world-development-indicators) (WDI), Banca Mondiale.

## Pagine

| Percorso | Contenuto |
| --- | --- |
| `/` | Home: problema di ricerca, obiettivi, le quattro dimensioni, fonte e periodo, metodologia, autrici |
| `/progetto` | Contesto, domande di ricerca, obiettivi, dataset, indicatori, criteri di selezione |
| `/indicatori` | Schema delle relazioni e scheda di ciascuna dimensione con unità di misura |
| `/metodologia` | Le sei elaborazioni statistiche previste |
| `/dashboard` | Pagina dedicata con il contenitore `DashboardEmbed`, pronto per l'integrazione |

## Avvio in locale

Richiede Node.js 20.19 o successivo.

```bash
npm install
npm run dev        # sviluppo su http://localhost:5173
npm run build      # controllo dei tipi e build in dist/
npm run preview    # anteprima della build
```

## Collegare la dashboard

Il contenitore è il componente `src/components/DashboardEmbed.tsx` (elemento `#dashboard-embed`), usato in `src/pages/Dashboard.tsx`. Basta una sola modifica:

1. **Dashboard pubblicata altrove (iframe):** impostare `VITE_DASHBOARD_URL` con l'indirizzo della dashboard, in un file `.env` (vedi `.env.example`), nelle impostazioni dell'hosting oppure come *variable* del repository per GitHub Pages. In alternativa, scrivere l'indirizzo in `src/config/dashboard.ts`.
2. **Dashboard come componente React:** in `src/pages/Dashboard.tsx` sostituire
   `<DashboardEmbed src={...} />` con `<DashboardEmbed><MiaDashboard /></DashboardEmbed>`.

Finché nessuna delle due opzioni è impostata, la pagina mostra l'area vuota predisposta.

## Pubblicazione

- **GitHub Pages:** in *Settings → Pages* scegliere *Source: GitHub Actions*. Il workflow `.github/workflows/deploy.yml` pubblica il sito a ogni push su `main`, all'indirizzo `https://<utente>.github.io/<repository>/`.
- **Netlify, Vercel o altro hosting statico:** comando di build `npm run build`, cartella `dist`. Il sito usa percorsi senza `#`: la build genera anche `404.html`; su Netlify e Vercel conviene impostare comunque il rewrite di tutte le rotte verso `index.html`.
- Per pubblicare in una sottocartella impostare `BASE_PATH=/nome-cartella/` durante la build.

## Struttura

```
src/
  components/   componenti riutilizzabili (Header, Footer, DashboardEmbed, grafiche SVG…)
  pages/        una pagina per rotta, ciascuna con il proprio CSS Module
  data/         contenuti testuali (content.ts) e punti della mappa decorativa
  config/       menu di navigazione e configurazione della dashboard
  styles/       variabili di design e stili globali
```

I testi del sito sono raccolti in `src/data/content.ts`. Le grafiche marcate come *Illustrazione*, *Schema* o *Schema illustrativo* sono decorative o esplicative e non rappresentano dati.
