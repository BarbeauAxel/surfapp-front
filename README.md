# Houle

Application web installable (PWA) de prévisions de surf, en français. Zone pilote : Vendée.

Cette phase est une **maquette fonctionnelle** : vrais écrans et vraie navigation, données fictives, aucun appel API. Le back ASP.NET Core sera conçu ensuite à partir des types du front.

## Stack

React + TypeScript (strict) · Vite · Tailwind CSS v4 · TanStack Router & Query · vite-plugin-pwa (Workbox) · Motion · oxlint · Prettier

## Prérequis

- Node.js ≥ 20 (voir `.nvmrc`)
- npm

## Commandes

| Commande            | Rôle                                         |
| ------------------- | -------------------------------------------- |
| `npm install`       | Installer les dépendances                    |
| `npm run dev`       | Serveur de développement                     |
| `npm run build`     | Vérification des types + build de production |
| `npm run preview`   | Servir le build (manifest et service worker) |
| `npm run lint`      | oxlint                                       |
| `npm run format`    | Prettier                                     |
| `npm run typecheck` | `tsc -b`                                     |
| `npm run icons`     | Régénérer les icônes PWA depuis `public/icon.svg` |

## Documentation

Spécification du produit : [`docs/SPEC.md`](docs/SPEC.md). Maquette visuelle : `docs/maquette/maquette.html`.
