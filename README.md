# TripSaver Monorepo

TripSaver est un petit terrain d’expérimentation travel-tech qui assemble un client React (Vite + TypeScript) et une API Express afin de proposer des idées de séjours (hôtels, restaurants, vols). Le projet a été mené en parallèle d’autres missions pour monter en compétence sur l’écosystème moderne JS tout en soignant la qualité (tests, CI, gestion des secrets).

![Aperçu TripSaver](docs/tripsaver-home.png)

## Fonctionnalités
- Application front typée (React 18) connectée à une API Express 4.
- Visualisations Mapbox avec messages de repli lorsque la clé n’est pas configurée.
- Scripts partagés pour le lint, le typage et les tests côté front/back.
- Gestion stricte des variables d’environnement (fichiers `.env.example`, logger commun, client HTTP encapsulé).

## Stack technique
| Couche | Détails |
| --- | --- |
| Front-end | React 18, Vite 4, TypeScript 4.9, React Router 6, React Testing Library + Jest 29 |
| Back-end | Node.js 20, Express 4, Axios, Jest + Supertest |
| Outils | pnpm 10 (CI), npm 9+, scripts custom (`scripts/`), GitHub Actions |

## Structure du dépôt
```
.
├── front-main/        # SPA Vite + React
├── back-main/         # API Express
├── docs/              # Captures d’écran et assets
├── scripts/           # Scripts mutualisés lint/typecheck
└── README.md
```

## Mise en route
### Prérequis
- Node.js 20.19.x
- npm 9.x (ou pnpm 10.x si vous souhaitez coller à la CI)

### Installation & lancement
```bash
# Front
cd front-main
npm install
cp .env.example .env
npm run dev

# Back
cd ../back-main
npm install
cp .env.example .env
npm run dev
```

### Build & vérifications
```bash
cd front-main
npm run build
npm run lint
npm run typecheck
npm run test        # npm run test:ci pour reproduire la CI

cd ../back-main
npm run start       # exécution sans hot reload
npm run lint
npm run typecheck
npm run test        # npm run test:ci disponible également
```

## Variables d’environnement
| Application | Variable | Obligatoire | Description |
| --- | --- | --- | --- |
| front-main | `BASEURL` | ✅ | URL de l’API (défaut `http://localhost:8888/api`). |
| front-main | `MAPBOX_API_KEY` | ⚠️ | Jeton public Mapbox pour afficher la carte (sinon message explicatif). |
| back-main | `AMADEUS_BASE_URL` | ✅ | URL Amadeus (sandbox conseillée). |
| back-main | `AMADEUS_API_KEY` | ✅ | Identifiant client Amadeus. |
| back-main | `AMADEUS_API_SECRET` | ✅ | Secret client Amadeus. |
| back-main | `GOOGLE_API_KEY` | ⚠️ | Clé Google Places pour enrichir les restaurants (fallback sinon). |

Copiez toujours les `.env.example` avant de démarrer localement et ne commitez jamais vos `.env`.

## Qualité & tests
- Front-end : `npm run lint`, `npm run typecheck`, `npm run test`, `npm run test:coverage`, `npm run build`.
- Back-end : `npm run lint`, `npm run typecheck`, `npm run test`, `npm run test:coverage`, `npm run start`.
- La CI GitHub Actions utilise pnpm, met en cache les dépendances, lance lint/typecheck/tests (en `--runInBand`) et construit le bundle Vite.
- Couverture actuelle ~47 % (front) / ~76 % (back). L’amélioration n’est pas prévue à court terme mais la base reste exploitable.

## Documentation liée
- [Guide front-end](front-main/README.md)
- [Guide back-end](back-main/README.md)

## Dépannage
- **API introuvable** : vérifiez `BASEURL` côté front (`http://localhost:8888/api` par défaut).
- **Carte absente** : configurez `MAPBOX_API_KEY` ou laissez le message pédagogique guider l’utilisateur.
- **Jetons Amadeus expirés** : regénérez `AMADEUS_API_KEY/SECRET` (les tokens expirent rapidement).
- **Avertissements npm proxy** : bruit d’environnement, sans impact sur l’installation.

## Statut du projet & feuille de route
- Projet amorcé il y a quelques années pour progresser sur React/Express : il reste figé et aucune nouvelle fonctionnalité n’est planifiée.
- Les objectifs initiaux (qualité, CI, docs, sécurisation des variables) sont atteints ; seules d’éventuelles retouches documentaires pourraient arriver.
- Pas de roadmap produit : pas d’infra, d’authentification ou de persistance prévues.

## Licence & remerciements
- Code distribué sous [licence MIT](LICENSE.md) — © 2025 Samuel Cadau.
- Les captures utilisent des visuels personnels hébergés dans `docs/`. Les cartes s’appuient sur Mapbox lorsque la clé est fournie, et les données vols/restaurants proviennent des proxys Amadeus/Google exposés par l’API Express.
