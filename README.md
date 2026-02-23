# MMA Training App

Web app completa per organizzare allenamenti MMA: schede pesi, drill tecnici e timer a round. Tutti i dati vengono salvati in **localStorage** con una semplice gestione versione schema.

## ✨ Features
- Landing con branding MMA e navigazione rapida.
- **Schede Pesi** con 4 programmi fissi, log per esercizio e progressi rapidi.
- **Drill MMA** con 16 drill in 6 categorie, filtro e logging performance.
- **Training Timer** con preset UFC/HIIT, beep audio e feedback visivo.

## ✅ Requisiti
- Node.js 18+ (consigliato)

## 🚀 Installazione
```bash
npm install
```

## 🧪 Run in locale
```bash
npm run dev
```
Apri `http://localhost:5173` nel browser.

## 🏗️ Build produzione
```bash
npm run build
```

## 👀 Preview build
```bash
npm run preview
```

## 📦 Deploy su GitHub Pages
1. Assicurati che `base` in `vite.config.ts` sia impostato su `"./"`.
2. Esegui `npm run build`.
3. Pubblica la cartella `dist/` tramite GitHub Pages (Settings → Pages → Deploy from a branch).

## 🗂️ Dati in localStorage
- Chiave: `mma-training-app`
- Versione schema: `1`
- Migrazione semplice: se la versione cambia, i dati vengono riallineati al nuovo schema.

---

Happy training! 🥊
