# TripSaver Front-End

Interface React 18 (Vite + TypeScript) dédiée à la consultation d’idées de voyages : hôtels, restaurants, vols et récapitulatif. Ce module a servi à renforcer mes compétences sur l’écosystème front moderne (router, tests, accessibilité, gestion des variables d’environnement).

## Fonctionnalités
- Pages Hotels/Restaurants/Flights/Recap avec données contextualisées.
- Client HTTP Axios encapsulé (gestion d’erreurs, logger commun).
- Intégration Mapbox avec messages de fallback en français.
- Suites Jest + React Testing Library pour les scénarios critiques (affichages, erreurs, Mapbox).

## Stack & structure
| Élément | Détails |
| --- | --- |
| Framework | React 18 + React Router 6 |
| Build | Vite 4, TypeScript 4.9 strict |
| Tests | Jest 29, React Testing Library 14 |
| Styles | Sass |

```
front-main/
├── src/
│   ├── api/            # client Axios + helpers
│   ├── pages/          # vues hôtels/restaurants/vols/récap
│   ├── tests/          # suites Jest/RTL
│   └── utils/          # logger, enums, helpers
├── public/             # assets statiques
└── vite.config.ts
```

## Mise en route
### Prérequis
- Node.js 20.19.x
- npm 9.x (ou pnpm 10.x)

### Installation & dev
```bash
cd front-main
npm install
cp .env.example .env
npm run dev
```

### Vérifications
```bash
npm run build
npm run lint
npm run typecheck
npm run test         # mode standard
npm run test:ci      # jest --runInBand (comme la CI)
npm run test:coverage
```

## Variables d’environnement
| Variable | Obligatoire | Description |
| --- | --- | --- |
| `BASEURL` | ✅ | URL de l’API Express (défaut `http://localhost:8888/api`). |
| `MAPBOX_API_KEY` | ⚠️ | Jeton public Mapbox ; sinon la carte affiche un message pédagogique. |

Créez toujours un `.env` local à partir de `.env.example`. Ne commitez jamais de secret.

## Qualité, accessibilité & UX
- Lint (`npm run lint`) et typage (`npm run typecheck`) garantissent la cohérence TypeScript.
- Tests orientés composants critiques (listes, placeholders Mapbox, clients HTTP).
- Les placeholders Mapbox et cartes de résultats maintiennent la structure visuelle pour limiter les sauts de contenu.
- Les contenus sont majoritairement en français avec contraste suffisant pour une lecture confortable.

## Dépannage
- **Carte absente** : vérifier `MAPBOX_API_KEY`. Sans clé, le placeholder reste volontaire.
- **Erreurs API** : confirmer que le serveur Express tourne (voir `../back-main/README.md`) et que `BASEURL` correspond.
- **Échecs tsc** : lancer `npm run typecheck` pour identifier les fichiers problématiques avant `npm run build`.
- **Tests instables** : utiliser `npm run test:ci` pour reproduire l’exécution en série.

## Statut & feuille de route
- Projet datant de quelques années, maintenu comme vitrine technique. Aucun ajout fonctionnel n’est prévu.
- Les objectifs initiaux (React 18, Vite, tests Jest/RTL, bonnes pratiques env) sont remplis ; seules des retouches documentaires pourraient survenir.
- Hors scope définitif : mode hors-ligne, authentification, internationalisation complète ou refonte UI.

## Licence & remerciements
- Code sous licence [MIT](../LICENSE.md) — © 2025 Samuel Cadau.
- Les cartes s’appuient sur Mapbox ; les suggestions proviennent du proxy Express (Amadeus/Google) décrit dans le README racine.
- Captures disponibles dans `../docs/` pour illustrer l’interface.
