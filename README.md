# Portfolio de Maïmouna Coulibaly

TypeScript partout : Express (API + serveur), React, Tailwind CSS (via Vite)

## Prérequis
Node.js 20 ou plus récent. Vérifie avec `node -v`.

## Installer
```
npm run install:all
```

## Développer (2 terminaux)
```
npm run dev:server     # API Express sur http://localhost:3001
npm run dev:client     # site React sur http://localhost:5173
```
Ouvre http://localhost:5173.

## Version finale (un seul serveur)
```
npm run build          # vérifie les types, compile React (client/dist) et le serveur (server/dist)
npm start              # Express sert l'API et le site sur http://localhost:3001
```

## Modifier le contenu
- Code du serveur : `server/src/index.ts`
- Textes, compétences, contact : `server/data/profile.json`
- Projets : `server/data/projects.json`
- Messages reçus : `server/data/messages.json` (créé au premier envoi)
- Apparence : fichiers dans `client/src/components/` (fichiers `.tsx`, classes Tailwind)
- CV téléchargeable : remplace les fichiers de `client/public/`

## Mettre en ligne
GitHub Pages ne peut pas faire tourner Express. Utilise un hébergeur Node.js (Render ou Railway par exemple) :
- Build command : `npm run install:all && npm run build`
- Start command : `npm start`
