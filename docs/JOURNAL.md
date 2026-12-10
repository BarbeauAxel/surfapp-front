# Journal de développement

## Récapitulatif (session autonome du 10/12/2026)

### Écrans terminés
Tous les écrans de `docs/SPEC.md` : onboarding en 4 étapes (`/bienvenue`), Spots (`/`), fiche spot (`/spots/$spotId`), Mes planches (`/planches`), Ajouter une planche (`/planches/nouvelle`), Progression (`/progression`), Profil (`/profil`), page 404 et écran d'erreur. Navigation mobile (onglets + safe area) et PC (barre latérale ≥ 1024 px), routes en lazy, View Transitions, restauration du scroll, invite d'installation (Android/PC/iOS), bandeau hors ligne, états vides (favoris, quiver), squelettes de chargement.
Vérifié : aucun défilement horizontal sur 7 routes × 7 largeurs (360, 390, 430, 768, 1024, 1280, 1440), aucune erreur console, `npm run typecheck` / `lint` / `build` verts à chaque commit.

### Ce qui reste
- Mode sombre (`prefers-color-scheme`) : non fait (optionnel, en dernier dans la consigne).
- Motion a été retiré (inutilisé) : les animations (apparition des barres, jauges, dépliage, feuilles) sont en CSS, ce qui suffit et reste fluide.
- Pas de test sur appareil réel (iOS/Android) : l'invite d'installation a été testée avec un événement `beforeinstallprompt` simulé et un user-agent iPhone émulé.
- Aucun point **bloqué**.

### Décisions prises sans toi
- Ordre des commits 5/6 inversé : les routes (avec écrans provisoires) sont créées avant la coque, car les `Link` typés de la coque exigent que les routes existent. Les deux sont dans le même commit.
- Prénom fictif « Camille » à la place de « [Prénom] » du mock (l'interface doit rester présentable).
- « Meilleur choix pour toi » vient d'un hook dédié `useBestChoice()` (GET /api/spots/best) : le choix est fait par le serveur, car la maquette montre Sauveterre (7,4) alors que La Sauzaie (8,1) a un meilleur score mais est au-dessus du niveau. Aucune logique de recommandation dans le front.
- Accueil PC : la carte « Meilleur choix » est placée dans l'en-tête bleu nuit à droite de la salutation, la liste en dessous sur 2 colonnes.
- Encodage : PowerShell 5.1 lit en ANSI par défaut ; des accents ont été corrompus puis corrigés (types/mocks). Les BOM ajoutés par `Set-Content -Encoding utf8` ont été retirés. Les fichiers sont désormais écrits sans BOM.
- Contrat `TideInfo` étendu avec `idealStart` / `idealEnd` (HH:mm) : le front ne doit pas déduire la fenêtre idéale du libellé. Eau du mock passée de 13 à 15 °C pour correspondre à la maquette.

- `SegmentedControl` (onglets jours) : boutons à bascule (`aria-pressed`) plutôt que `role=tab`, car il n'y a pas de panneau d'onglet associé.
- Courbe de marée tracée par interpolation cosinus depuis les extrema fournis (période 12 h 25) : le back pourra renvoyer directement une série de points.
- Bordure des cases/radios non cochées assombrie (`--color-control` #7F91A4) pour atteindre 3:1 sur blanc (WCAG 1.4.11) ; les bordures de champs et cartes gardent la teinte de la maquette.
- Onglets du bas masqués sur la fiche spot et le formulaire d'ajout (barre d'action fixe à la place), comme la fiche spot de la maquette. Sur PC, le bouton de session est dans la colonne de droite.
- Mise à jour du service worker : remplacé le rechargement forcé par un bandeau « Nouvelle version disponible » (`registerType: 'prompt'`), différé pendant l'onboarding et le formulaire d'ajout.
- Police Manrope chargée sans bloquer le rendu (`media="print"` puis `all`) et `public/robots.txt` ajouté (Lighthouse SEO 92 → 100).
- La date de l'en-tête de l'accueil est la vraie date du jour (la maquette montrait « Mardi 20 octobre »). Les libellés de jours et de semaines viennent du mock (Auj./Ven./Sam./Dim./Lun., S45–S50).
- Texte du conseil de location rédigé librement (la spec ne le donne pas), sans nom de boutique.
- Captures de référence et d'écrans commitées dans `docs/captures/` (les captures pleine page montrent les barres fixes au milieu de la page : artefact de capture, pas un défaut).

### Écarts avec la maquette
| Écart | Justification |
| --- | --- |
| Onboarding en 4 écrans distincts (la maquette montre un seul écran « profil + niveau ») | La SPEC §2 décrit 4 étapes ; l'écran de la maquette correspond aux étapes 2 et 3 réunies. |
| Eau 15 °C, `idealStart`/`idealEnd` ajoutés au contrat | Alignement sur la maquette ; la fenêtre idéale doit venir du serveur. |
| Jours du graphique : Auj., Ven., Sam., Dim., Lun. (maquette : Auj., Mer., Jeu., Ven., Sam.) | Données du mock ; le jeudi 10/12 est « Auj. ». |
| Série S45–S50 (maquette S38–S43) | Données du mock. |
| Légende de qualité sous le graphique, légende de la courbe de marée | Couleur jamais seule (SPEC §4) : libellés texte ajoutés. |
| Écran Profil, formulaire d'ajout, 404 | Absents de la maquette : conçus dans le même langage visuel. |
| Chips et boutons à 44 px minimum de zone tactile (chips 36 px visuels + zone étendue) | SPEC §5. |

### Scores Lighthouse (mobile, `vite preview`)
| Écran | Perf. | Access. | Bonnes pratiques | SEO |
| --- | --- | --- | --- | --- |
| Spots | 98 | 100 | 100 | 100 |
| Fiche spot | 100 | 100 | 100 | 100 |
| Planches | 100 | 100 | 100 | 100 |
| Progression | 96 | 100 | 100 | 100 |

La version de Lighthouse n'a plus de catégorie « PWA » : installabilité vérifiée à la main (manifest, icônes, service worker, test de mise à jour via `scripts/check-sw-update.mjs`). Le LCP de 2,4–2,7 s sur Spots/Progression inclut le délai simulé de 300 ms des `queryFn`.

### Endpoints que le back devra fournir (déduits de `src/api/hooks.ts`)
| Hook | Méthode et route | Réponse (`src/types`) |
| --- | --- | --- |
| `useUser` | `GET /api/me` | `UserProfile` |
| `useSpots` | `GET /api/spots` | `SpotSummary[]` (déjà triés et scorés ; `aboveLevel`/`favorite` propres à l'utilisateur) |
| `useSpot(id)` | `GET /api/spots/{id}` | `SpotDetail` ; 404 si inconnu (le front affiche « Spot introuvable ») |
| `useBestChoice` | `GET /api/spots/best` | `BestChoice` (choix fait par le serveur) |
| `useBoards` | `GET /api/boards` | `Board[]` |
| `useBoardRanking` | `GET /api/boards/ranking` | `BoardRanking` (contexte + `BoardRecommendation[]` triées) |
| `useProgress` | `GET /api/progress` | `Progress` |

Écritures prévues par l'interface mais **non branchées** (aucun hook pour l'instant) : enregistrer une session (`POST /api/sessions`, +40 XP), ajouter une planche (`POST /api/boards`), terminer l'onboarding / modifier le profil (`PUT /api/me`), basculer un favori (`PUT`/`DELETE /api/spots/{id}/favorite`), cocher une quête (`PATCH /api/progress/quests/{id}`), préférences d'alertes (`PUT /api/me/preferences`).

## Problèmes rencontrés et contournements
- Encodage : PowerShell 5.1 lit en ANSI par défaut, ce qui a corrompu des accents dans les types et mocks ; corrigé et BOM retirés. Les fichiers sont ensuite écrits en UTF-8 sans BOM.
- Le Node du shell de l'agent était encore le 23 système (fnm non initialisé) ; activé à chaque commande via `fnm env`. À activer dans ton profil PowerShell.
- Lighthouse écrit `<nom>` (sans extension) pour une seule sortie JSON ; lecture adaptée. Les rapports bruts ont été supprimés (≈ 0,5 Mo chacun), seuls les scores sont conservés.
- `Stop-Process` a signalé « Accès refusé » sur le PID 0 (connexions en attente) en arrêtant le serveur de preview : sans conséquence.
- Un `git stash` / `stash pop` inutile a été lancé une fois par erreur ; aucun effet sur l'historique ni sur les fichiers.
- Aucun push n'a échoué.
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
- `c2df0eb` feat(pwa): rechargement automatique après mise à jour du service worker
- `6e0e50a` docs: journal et récapitulatif
- `b568c57` fix(pwa): mise à jour proposée au lieu d'un rechargement forcé
- `4e4b482` chore(deps): retrait de motion
- `cf7a8f5` chore(deploy): configuration Cloudflare Pages
- `f09edaf` feat(data): couverture France entière, régions et 44 spots, hooks useRegions et useSpots filtrés
- `3b3de43` feat(ui): feuille modale Sheet, liste de régions et sélecteur de zone
- `7f66c2c` feat(spots): zone de l'utilisateur, recherche, tri et liste groupée par région
- `8b9d5f0` feat(ui): WheelPicker, sélecteur à roue vertical avec scroll-snap
- `4abba71` feat(onboarding): roues de défilement, étape de zone et « Ta planche »
- `a8141cc` feat(profil): édition des mesures par roue et de la zone habituelle
- `6a10fc3` feat(planches): planche principale (badge, ordre, action et case à cocher)

## Évolutions « France entière », roues de défilement, planche principale

### Décisions
- **Un seul commit « données »** (types + mocks + hooks) au lieu de trois : tant que les trois ne vont pas ensemble, le typecheck/build casse.
- **Zone et région affichée** : état d'interface non persisté (`src/lib/zoneStore.ts`). `homeRegionId` vient de `user.preferences`, surchargé localement par l'onboarding ou le profil. La région affichée sur Spots suit la zone tant qu'on ne choisit pas autre chose.
- **Distance** : en km à vol d'oiseau depuis la ville pivot de la zone de l'utilisateur (calculée dans le « serveur » mock, jamais dans les composants).
- **Meilleur choix** : calculé côté mock « serveur » parmi les spots non « au-dessus du niveau » à moins de `maxDistanceKm` (100 km) de la zone ; le front l'affiche seulement.
- **Filtres Favoris / Débutant OK** restent côté client ; recherche, région et tri sont des paramètres du serveur.
- **Groupement par région** uniquement en « Toute la France » sans recherche ; en-têtes collants.
- **Performance** : `content-visibility:auto` sur les lignes, pas de virtualisation. Test avec 528 lignes : mise en page forcée 4 ms, 122 images en 2 s de défilement, 0 image longue (`scripts/check-perf-list.mjs`).
- **WheelPicker** : scroll-snap natif, valeur lue en fin de défilement (`scrollend`, repli par minuteur), ligne active marquée par attribut DOM (aucun rendu React pendant le défilement). Les valeurs croissent vers le bas ; ↑ augmente la valeur (convention APG des spinbuttons). Glisser à la souris géré par événements pointeur ; le clic retrouve la ligne par sa position (le pointeur capturé cible le conteneur).
- **Sheet** : le contenu n'est monté qu'une fois la boîte affichée, pour que les roues puissent se positionner (un `<dialog>` fermé est en `display:none`).
- **Onboarding** : 5 étapes (zone ajoutée en 4). « Utiliser ma position » est un faux appel (`useLocateRegion`, position fixe près de Nantes). « Je n'ai pas encore de planche » mène à `/planches#location` (conseil location).
- **Planche principale** : choix local dans le quiver (non persisté) ; la case du formulaire d'ajout n'est pas branchée.
- Lien « Open-Meteo » du profil : zone tactile portée à 44 px (vérifiée par `check-a11y.mjs`).

### Vérifications
`typecheck`, `lint`, `build` verts à chaque commit ; `check-wheel.mjs` (clavier, molette, glisser, clic, aria), `check-profile.mjs`, `check-boards.mjs`, `check-france.mjs`, `check-a11y.mjs` OK ; captures 360/390/768/1440 sans défilement horizontal (accueil, onboarding, profil, planches, nouvelle planche).

### Récapitulatif des changements de contrat
**Types**
- Nouveau `Region { id, name, facade: 'manche' | 'atlantique' | 'mediterranee', latitude, longitude, spotCount }`.
- `SpotSummary` : + `regionId`, `latitude`, `longitude`, `distanceKm` (remplace `driveMinutes`).
- `Board` : + `isMain: boolean` (une seule `true` par utilisateur).
- `TideInfo` : + `negligible: boolean` (Méditerranée).
- `UserPreferences` : `homeRegionId`, `maxDistanceKm`, `notifications`.
- Nouveaux `SpotSort = 'score' | 'distance'` et `SpotsQuery { regionId?, query?, sort }`.

**Endpoints déduits**
- `GET /api/regions` → `Region[]`.
- `GET /api/spots?regionId=&query=&sort=score|distance` → `SpotSummary[]` (`distanceKm` calculée depuis la zone de l'utilisateur ; recherche insensible à la casse et aux accents sur le nom du spot et de la commune ; sans `regionId` = toute la France).
- `GET /api/regions/nearest?lat=&lon=` → `Region` (« Utiliser ma position »).
- `GET /api/spots/best-choice` : calculé dans la zone de l'utilisateur, à moins de `maxDistanceKm`.
- `GET /api/boards` : renvoie `isMain` ; à prévoir : `PATCH /api/boards/{id}` `{ isMain: true }` (le serveur retire l'ancienne principale) et `isMain` dans `POST /api/boards`.
- `PATCH /api/me` : âge, taille, poids, `preferences.homeRegionId`.
