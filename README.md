# DNA — Front (plateforme de streaming vidéo)

> Interface web façon « plateforme de streaming » pour parcourir et lire une médiathèque personnelle (films, séries, animés), construite en React 19 + Vite.

![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-7-646CFF?logo=vite&logoColor=white)
![Video.js](https://img.shields.io/badge/Video.js-8.23-1b8bd8)
![HLS](https://img.shields.io/badge/streaming-HLS.js-orange)
![Tailwind](https://img.shields.io/badge/Tailwind-3-38B2AC?logo=tailwindcss&logoColor=white)

## Contexte

Projet personnel (2025), pensé comme une application de streaming vidéo « maison ». Ce dépôt est la partie **front** ; la partie serveur est dans [`dna-back`](https://github.com/clurgen/dna-back).

## Fonctionnalités

- Page d'accueil avec **carrousel « hero »** (visuels et logos venant de TMDb), rails horizontaux et mise en avant d'une œuvre.
- Catalogue filtrable par type : films, séries, animés, séries-animées, ou tout le catalogue.
- Pages de détail d'une œuvre, d'un épisode et d'un film.
- **Lecteur vidéo** basé sur Video.js + HLS : attente de la disponibilité du flux (le serveur répond « 202 » tant que le transcodage n'est pas prêt, le lecteur réessaie toutes les 2 s), choix de piste audio, habillage inspiré des lecteurs de streaming.
- **Pré-roll publicitaire simulé** avec compte à rebours et bouton « passer » après N secondes (paramétrable).
- Indicateur de chargement global branché sur les intercepteurs Axios.
- Pages « Équipe » et « FAQ ».

## Stack technique

| Domaine | Outils |
|---|---|
| Framework | React 19, React Router 7 |
| Build | Vite 7 |
| Vidéo | Video.js 8, hls.js, thèmes `@videojs/themes` |
| Réseau | Axios (instance partagée + intercepteurs) |
| Style | CSS par composant, Tailwind 3 / PostCSS |
| Qualité | ESLint 9, Prettier (+ plugin Tailwind) |
| État | Zustand est présent dans les dépendances [À COMPLÉTER : usage réel à vérifier] |

## Architecture

```
src/
├── App.jsx                  routes
├── components/
│   ├── common/              Header, Footer, Layout, Button, mappers
│   ├── pages/               Home, OeuvresPages, OeuvresDetail, EpisodeDetail,
│   │                        FilmDetail, LecteurVideo, equipe/ (Équipe, FAQ)
│   └── ui/                  HeroCarousel, Rail, Grid, Spotlight, WorkCard
├── css/                     un fichier par zone (header, hero, player, preroll…)
└── lib/http-loading.jsx     instance Axios + loader global
```

## Installation et lancement

Prérequis : Node.js récent et le back [`dna-back`](https://github.com/clurgen/dna-back) démarré.

```bash
npm install
```

Créer un fichier `.env` (non versionné) avec :

```
VITE_API_URL=<URL de l'API, avec « / » final>      # ex. http://localhost:3000/api/
VITE_VIDEOS_URL=<URL de base des flux HLS>          # ex. http://localhost:3000/videos/
```

```bash
npm run dev       # développement
npm run build     # production
npm run lint
```

*Les noms de variables viennent du code ; les valeurs ci-dessus sont des exemples cohérents avec le back, à confirmer.* [À COMPLÉTER]

## Captures d'écran

[À COMPLÉTER : capture de l'accueil et du carrousel]
[À COMPLÉTER : capture du lecteur]

## Ce que ce projet m'a appris

- Intégrer de la **lecture vidéo adaptative (HLS)** dans une SPA React et gérer un cycle de vie de lecteur (création/destruction, refs, états asynchrones).
- Structurer un front en composants réutilisables avec une identité visuelle cohérente.
- Brancher un front sur une API maison et gérer les états d'attente (flux en cours de préparation).

## Pistes d'amélioration

- Le champ de recherche de l'en-tête navigue vers `/search?q=…` mais aucune route correspondante n'est déclarée dans `App.jsx`.
- Un chemin Windows absolu est codé en dur dans `LecteurVideo.jsx` pour reconstruire l'URL du flux : à remplacer par une URL relative fournie par l'API.
- Variable `REACT_APP_CDN_BASE` lue via `import.meta.env` dans `mappers/hero.js` : en Vite, seules les variables `VITE_*` sont exposées.
- Ajouter des tests, des états d'erreur utilisateur, et passer en TypeScript.
- Retirer les dépendances inutilisées (`dotenv`, `videojs`, `prettier` en dépendance de production).
- Compléter ce README du lien vers une démo.
