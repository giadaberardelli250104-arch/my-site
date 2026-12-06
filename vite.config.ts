import { copyFile } from 'node:fs/promises';
import { resolve } from 'node:path';
import { defineConfig, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';

/**
 * Percorso base del sito. Per GitHub Pages (https://<utente>.github.io/<repo>/)
 * impostare BASE_PATH=/<repo>/ in fase di build; altrove resta "/".
 */
const base = process.env.BASE_PATH ?? '/';

/**
 * Copia index.html in 404.html dopo la build: sugli hosting statici
 * (es. GitHub Pages) le rotte del sito restano raggiungibili anche
 * se aperte direttamente o ricaricate.
 */
function spaFallback(): Plugin {
  let outDir = 'dist';
  return {
    name: 'spa-fallback-404',
    apply: 'build',
    configResolved(config) {
      outDir = config.build.outDir;
    },
    async closeBundle() {
      await copyFile(resolve(outDir, 'index.html'), resolve(outDir, '404.html'));
    },
  };
}

export default defineConfig({
  base,
  plugins: [react(), spaFallback()],
});
