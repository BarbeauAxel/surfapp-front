# Houle — Spécification du front (maquette fonctionnelle)

> Application PWA de prévisions de surf, zone pilote Vendée.
> Ce front est d'abord une **maquette fonctionnelle** : vrais écrans, vraie navigation, **données fictives**, **aucune logique métier ni appel API**. Le back (ASP.NET Core) sera conçu ensuite à partir des types définis ici.

## 1. Fichiers de référence

| Fichier | Rôle |
|---|---|
| `docs/maquette/maquette.html` | Les 5 écrans de référence côte à côte (HTML statique, 390 × 844). À ouvrir dans un navigateur. **C'est la source de vérité visuelle.** |
| `docs/reference/types.ts` | Types TypeScript des données attendues par le front, futur contrat de l'API. |
| `docs/reference/mock.ts` | Données fictives : 10 spots de Vendée, 3 planches, quêtes, badges. |

La maquette HTML est une **référence visuelle** : son code (classes CSS maison, SVG inline) ne doit pas être copié tel quel. Les écrans doivent être reconstruits proprement en composants React + Tailwind.

## 2. Écrans et routes

| Route | Écran | Contenu principal |
|---|---|---|
| `/bienvenue` | Onboarding (1er lancement) | 4 étapes avec barre de progression : 1. bienvenue, 2. âge / taille / poids, 3. « Tu surfes depuis » + niveau (Débutant, Intermédiaire, Confirmé, Expert), 4. première planche, ou « je n'en ai pas ». Pas de barre de navigation. |
| `/` | Spots (accueil) | En-tête bleu nuit avec salutation, badge de série, carte « Meilleur choix pour toi » (score, vagues, vent, marée, planche conseillée). Puis filtres (Tous, Favoris, Débutant OK) et liste des spots triés par score. Mention « Au-dessus de ton niveau » si nécessaire. |
| `/spots/$spotId` | Fiche spot | Retour, favori, nom, type de vague, score + libellé. Bloc « Pourquoi ce score » (+ et –). Tuiles Vagues, Houle, Vent, Eau. Graphique en barres des prévisions par jour (onglets jours). Courbe de marée avec fenêtre idéale. Carte « Ta planche idéale ici ». Bouton fixe « Enregistrer une session · +40 XP ». |
| `/planches` | Mes planches | Classement des planches pour les conditions du jour (% d'adéquation, explication dépliable), liste du quiver (type, volume, dimensions, ailerons), conseil location « Pas encore de planche ? », bouton Ajouter. |
| `/planches/nouvelle` | Ajouter une planche | Formulaire : type, longueur, volume, dimensions, ailerons. Non branché, simple retour à la liste. |
| `/progression` | Progression | Niveau + barre d'XP, série **hebdomadaire** (semaines faites, gelées ❄, en attente), quêtes de la semaine cochables, leçon du jour, grille de badges. |
| `/profil` | Profil | Infos physiques, niveau, préférences, lien « Refaire l'onboarding », mention des sources de données (Open-Meteo, CC BY 4.0). |

## 3. Navigation et responsive

- **Mobile (< 1024 px)** : barre d'onglets fixe en bas (Spots, Planches, Progrès, Profil), au-dessus de la safe area.
- **PC (≥ 1024 px)** : barre latérale fixe à gauche (logo + mêmes entrées), contenu centré, largeur max ~1024 px.
- Adaptations PC :
  - Spots : la carte « Meilleur choix » et la liste côte à côte, ou la liste en 2 colonnes.
  - Fiche spot : 2 colonnes (conditions et prévisions à gauche, marée et planche à droite).
  - Planches et progression : grilles de 2 colonnes.
  - Onboarding : carte centrée de 480 px de large maximum.
- Largeurs à tester : 360, 390, 430, 768, 1024, 1280, 1440 px. **Aucun défilement horizontal**, aucun texte coupé.

## 4. Design

Police : **Manrope** (400 à 800). Les icônes sont en SVG trait de 2 px, cohérentes avec la maquette, sans emoji dans l'interface (à l'exception du ❄ de la série gelée, que l'on peut remplacer par une icône).

| Jeton | Valeur | Usage |
|---|---|---|
| ink | `#0B1F33` | En-têtes, texte principal, boutons sombres |
| ink-2 | `#17344F` | Surfaces sur fond nuit |
| ink-3 | `#2A4A68` | Pistes de jauges sur fond nuit |
| mist | `#A9BCD0` | Texte secondaire sur fond nuit |
| slate | `#5B6B7C` | Texte secondaire sur fond clair |
| foam | `#F2F5F8` | Fond de l'app |
| line / edge | `#E3E9EF` / `#D3DCE5` | Séparateurs, bordures |
| sea | `#1667C4` | Action principale, onglet actif |
| sea-soft | `#E3EEFA` | Sélection |
| sky | `#8EC5FF` | Liens sur fond nuit |
| mint | `#5FD39B` | Jauges, points positifs |
| sun | `#FFB547` | Série, favori, points négatifs |

**Échelle de qualité du score** (toujours couleur + libellé texte, jamais la couleur seule) :

| Qualité | Fond | Texte | Barre |
|---|---|---|---|
| Faible | `#FDE8DD` | `#9A3A0E` | `#E8743B` |
| Correct | `#FFF3C7` | `#6B4F00` | `#E0B21A` |
| Bon | `#D9F2E6` | `#0E6B43` | `#1E9E63` |
| Très bon | `#D6E8FF` | `#0F4C9A` | `#1667C4` |

Rayons : 10–12 px pour les petites tuiles, 14–18 px pour les cartes, pilule pour les filtres. Espacements sur une base de 4 px.

## 5. Exigences de qualité

- **Fluidité** : transitions entre écrans via View Transitions (TanStack Router `defaultViewTransition`), animer uniquement `transform` et `opacity`, respecter `prefers-reduced-motion`. Pas de spinner plein écran : squelettes si un chargement est simulé.
- **Mobile** : `100dvh`, `env(safe-area-inset-*)`, `viewport-fit=cover`, zones tactiles ≥ 44 px, `touch-action: manipulation`, pas de zoom sur les champs (police ≥ 16 px dans les inputs).
- **Accessibilité** : vrais `<button>`, `<a>`, `<label>` ; `aria-label` sur les boutons icônes ; contraste texte ≥ 4.5:1 ; navigation clavier sur PC.
- **Performance** : coquille de l'app en cache (service worker), découpage des routes en lazy, graphiques en SVG maison (pas de librairie de graphiques). Objectif Lighthouse mobile ≥ 95 en Performance, Accessibilité, Bonnes pratiques et PWA.
- **Langue** : interface en français, nombres au format français (`1,4 m`).

## 6. Données (sans logique)

- Les types de `docs/reference/types.ts` vont dans `src/types/`.
- Les données fictives de `docs/reference/mock.ts` vont dans `src/mocks/`.
- Les composants **ne lisent jamais les mocks directement** : ils passent par des hooks (`useSpots()`, `useSpot(id)`, `useBoards()`, `useBoardRanking()`, `useProgress()`…) dans `src/api/`. Ces hooks utilisent TanStack Query avec une `queryFn` qui renvoie les mocks après un court délai simulé. Le jour où le back existe, seule la `queryFn` change.
- L'état d'interface local (filtre actif, jour sélectionné, quête cochée, étape d'onboarding) est autorisé. Il n'est pas persisté.
- Aucun calcul de score ou de recommandation dans le front : ces valeurs arrivent déjà calculées dans les données.

## 7. Hors périmètre de cette phase

Authentification, appels réels à une API, Open-Meteo, notifications push, persistance, calcul du score, déploiement.
