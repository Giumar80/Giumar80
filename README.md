# Taccuino nel browser

App di appunti moderna che salva tutto in locale, con colori personalizzati, ricerca istantanea e possibilità di fissare in alto le note importanti. Funziona da file statico, ideale anche per GitHub Pages.

## Come provarla
1. Installa le dipendenze una volta:
   ```bash
   npm install
   ```
2. Avvia un server di anteprima locale (porta 4173):
   ```bash
   npm run preview
   ```
   Poi apri http://localhost:4173 nel browser.

L’interfaccia è reattiva e non richiede backend né connessione esterna per i font (usa la famiglia di sistema per restare rapida e offline-friendly).

## Test
Esegui la suite jsdom per verificare sanificazione HTML, rendering e salvataggio delle note:
```bash
npm test -- --runInBand
```
