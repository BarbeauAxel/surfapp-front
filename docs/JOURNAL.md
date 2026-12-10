# Journal de développement

> Récapitulatif final en tête (rempli à la fin). Ensuite : commits, décisions, problèmes.

## Récapitulatif

_À compléter en fin de session._

## Décisions prises en autonomie

- Captures de référence générées avec Playwright (Chromium) : `scripts/capture-reference.mjs` → `docs/captures/reference/`.
- Script npm `check` ajouté (typecheck + lint + build) pour la vérification avant commit.

## Problèmes rencontrés / Bloqué

_(aucun pour l'instant)_

## Commits

- `972bafe` chore: Playwright, captures de référence et journal
- `4cb54c2` feat(types): types du domaine
- `8de3b93` feat(mocks): données fictives des spots, planches et progression
- `617fb1b` feat(api): hooks de données simulées avec TanStack Query
- `379dc74` feat(ui): primitives, icônes et utilitaires de format
- `6f70b49` feat(router): routes lazy, coque responsive et transitions
- `bdc30a5` feat(spots): en-tête et carte meilleur choix
- `0e1770a` feat(spots): liste des spots et filtres
- `30eda07` feat(spots): mise en page PC en deux colonnes alignées
- `31d9c90` feat(spot): en-tête, score et explication
- `cd6442c` feat(spot): tuiles de conditions
- `0a3cdde` feat(spot): graphique des prévisions par jour
- `cada832` feat(spot): courbe de marée et fenêtre idéale
- `d072c9a` feat(spot): planche idéale et bouton de session fixe
- `c754119` feat(spot): mise en page PC en deux colonnes
- `3b6a833` feat(planches): classement du jour (lignes dépliables)
- `5a5eeea` feat(planches): quiver et conseil de location
- `2b68e77` feat(planches): formulaire d'ajout (non branché)
- `4b0302f` feat(progression): niveau, XP et série hebdomadaire
- `255dd2d` feat(progression): quêtes, leçon du jour et badges
- `95d15d0` feat(profil): écran profil
- `c855e11` feat(onboarding): parcours en 4 étapes avec redirection au premier lancement
- `f662895` feat(pwa): invite d'installation (Android, PC et iOS)
- `a9e6450` perf: préchargement des onglets principaux au repos
- `9a31fad` fix(a11y): focus visible, contraste des cases et boutons à bascule
- `56b0890` chore: audit Lighthouse mobile, robots.txt et police non bloquante
- `f5dee82` feat(pwa): bandeau hors ligne et états vides
