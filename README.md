# Houle

Application web installable (PWA) de prévisions de surf, en français. Couverture : toutes les côtes françaises.

Cette phase est une **maquette fonctionnelle** : vrais écrans et vraie navigation, données fictives, aucun appel API. Le back ASP.NET Core sera conçu ensuite à partir des types du front.

## Stack

React + TypeScript (strict) · Vite · Tailwind CSS v4 · TanStack Router & Query · vite-plugin-pwa (Workbox) · oxlint · Prettier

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

## Qualité

Audit Lighthouse mobile (simulation 4G ralentie), sur `npm run build` + `npm run preview`, le 10/12/2026 :

| Écran       | Performance | Accessibilité | Bonnes pratiques | SEO |
| ----------- | ----------- | ------------- | ---------------- | --- |
| Spots (`/`) | 98          | 100           | 100              | 100 |
| Fiche spot  | 100         | 100           | 100              | 100 |
| Planches    | 100         | 100           | 100              | 100 |
| Progression | 96          | 100           | 100              | 100 |

La version de Lighthouse utilisée n'a plus de catégorie « PWA » : l'installabilité a été vérifiée à la main (manifest, icônes 192/512/maskable, service worker, `apple-touch-icon`).

Scripts utiles (le serveur de dev doit tourner) : `node scripts/capture.mjs <nom> <chemin>` (captures + test de défilement horizontal), `node scripts/check-a11y.mjs` (contrôles d'accessibilité), `node scripts/contrast.mjs` (contrastes des couples de couleurs).
## Déploiement (Cloudflare Pages)

Le site est statique : `npm run build` produit `dist/`. `public/_redirects` (fallback SPA, pour que `/spots/...` ou `/profil` rechargés ne donnent pas de 404) et `public/_headers` (pas de cache long pour `index.html`, `sw.js` et le manifest, cache immuable pour `assets/`) sont copiés dans `dist/` au build.

Connecter le dépôt :

1. Tableau de bord Cloudflare → **Workers & Pages** → **Create** → onglet **Pages** → **Connect to Git**.
2. Autoriser GitHub et choisir le dépôt `BarbeauAxel/surfapp-front`, branche de production `main`.
3. Build settings : framework preset **None** ; build command `npm run build` ; build output directory `dist` ; root directory vide.
4. **Environment variables** (Production et Preview) : `NODE_VERSION` = `26`.
5. **Save and Deploy**. Chaque push sur `main` redéploie ; les autres branches ont une URL de prévisualisation.
## Documentation

Spécification du produit : [`docs/SPEC.md`](docs/SPEC.md). Maquette visuelle : `docs/maquette/maquette.html`.

## Vulnérabilités connues


pm audit signale 4 alertes modérées (`minimatch`, `glob`) dans `workbox-build`, dépendance de `vite-plugin-pwa`. Elles n'affectent que le build, pas le code servi aux utilisateurs. Un `overrides` de `minimatch` vers la v11 corrige l'alerte mais casse la génération du précache (`glob@11` incompatible) ; il n'est donc pas appliqué. À revoir quand `workbox-build` mettra à jour `glob`.
