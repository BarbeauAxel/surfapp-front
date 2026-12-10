# CLAUDE.md

## Produit

« Houle » (nom provisoire) : PWA de prévisions de surf en français, mobile et PC, zone pilote Vendée. Phase actuelle : **front seul, maquette fonctionnelle** (données fictives, aucune logique métier, aucun appel API). Le back ASP.NET Core sera conçu ensuite à partir des types du front.

Références : `docs/SPEC.md` (produit) et `docs/maquette/maquette.html` (visuel, source de vérité). Types et données de référence dans `docs/reference/`. Le code de la maquette HTML n'est pas à copier : on reconstruit en composants React + Tailwind.

## Stack

React + TypeScript strict + Vite · Tailwind CSS v4 (`@tailwindcss/vite`, jetons dans `@theme` de `src/index.css`, pas de `tailwind.config.js`) · TanStack Router (routes en code, `src/routes/router.tsx`, `defaultViewTransition`) · TanStack Query · vite-plugin-pwa (`autoUpdate`) · Motion · oxlint · Prettier.
Interdits : Next.js, librairie de composants UI, librairie de graphiques (SVG maison).

## Structure

```
src/routes/      routes et écrans (lazy)
src/components/  composants réutilisables
src/api/         hooks TanStack Query (seul point d'accès aux données)
src/types/       types du contrat de données (depuis docs/reference/types.ts)
src/mocks/       données fictives (depuis docs/reference/mock.ts)
src/styles/      styles partagés au-delà de index.css
scripts/         scripts utilitaires (icônes PWA)
```

## Commandes

`npm run dev` · `build` · `preview` · `lint` · `format` · `typecheck` · `icons` (régénère les icônes depuis `public/icon.svg`).

## Conventions

- Commits en Conventional Commits, message en français (ex. `feat(spots): liste des spots avec filtres`).
- Un commit = un changement cohérent. `npm run build` et `npm run lint` doivent passer avant chaque commit.
- Push sur `origin main` après chaque commit ou petit groupe de commits.
- Les composants ne lisent jamais `src/mocks` directement : uniquement via des hooks de `src/api` (`queryFn` renvoyant les mocks après un court délai simulé).
- Aucun calcul de score ou de recommandation dans le front.
- Qualité (détails dans SPEC §5) : animer seulement `transform`/`opacity`, respecter `prefers-reduced-motion`, zones tactiles ≥ 44 px, inputs ≥ 16 px, contraste ≥ 4.5:1, couleur du score toujours accompagnée d'un libellé, nombres au format français.

## État

Phase maquette terminée : tous les écrans de `docs/SPEC.md` sont construits, voir `docs/JOURNAL.md` (décisions, écarts avec la maquette, endpoints déduits des hooks). Test de mise à jour du service worker : `node scripts/check-sw-update.mjs` (nécessite `npm run build` + `npm run preview` sur le port 4173).

## À faire

- Mode sombre (`prefers-color-scheme`) : non fait.
- Motion est installé mais non utilisé : les animations sont en CSS (apparition des barres, des jauges, dépliage). À employer seulement si un besoin apparaît.
- Brancher le vrai back : ne changer que les `queryFn` de `src/api/hooks.ts`.