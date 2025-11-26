# Taccuino nel browser

App di appunti moderna che salva tutto in locale, con colori personalizzati, ricerca istantanea e possibilità di fissare in alto le note importanti. Funziona da file statico, ideale anche per GitHub Pages.

## Come vedere l'anteprima
- **Anteprima veloce locale:** apri direttamente `index.html` nel browser (funziona anche offline).
- **Server locale con routing corretto:**
  1. Installa le dipendenze una volta:
     ```bash
     npm install
     ```
  2. Avvia il server di anteprima (porta 4173):
     ```bash
     npm run preview
     ```
     Poi apri http://localhost:4173 nel browser.
- **GitHub Pages:** abilita Pages sul branch predefinito con sorgente "root"; dopo il deploy raggiungi l'app a `https://<tuo-utente>.github.io/<nome-repo>/`.

L’interfaccia è reattiva e non richiede backend né connessione esterna per i font (usa la famiglia di sistema per restare rapida e offline-friendly).

## Test
Esegui la suite jsdom per verificare sanificazione HTML, rendering e salvataggio delle note:
```bash
npm test -- --runInBand
```
