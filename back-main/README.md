# TripSaver Back-End

API Express 4 jouant le rôle de proxy entre le front React, Amadeus (vols/hôtels) et Google Places (restaurants). Ce module a été construit pour pratiquer la structuration de services, la journalisation et la sécurisation des variables d’environnement.

## Fonctionnalités
- Routes REST `/api/flights`, `/api/hotels`, `/api/restaurants`, `/api/airports`, plus `/api/healthz`.
- Logger centralisé et middleware d’erreurs cohérent.
- Services isolés pour Amadeus/Google afin de simplifier les tests et les mocks.
- Suites Jest + Supertest couvrant l’initialisation Express et les services critiques.

## Stack & structure
| Élément | Détails |
| --- | --- |
| Runtime | Node.js 20 |
| Framework | Express 4 |
| HTTP client | Axios |
| Tests | Jest 29 + Supertest |

```
back-main/
├── routes/                # Définition des endpoints
├── services/              # Interaction avec Amadeus / Google
├── utils/                 # Logger, client Amadeus, auth
├── app.js / server.js
└── services/*.test.js     # Suites Jest/Supertest
```

## Mise en route
### Prérequis
- Node.js 20.19.x
- npm 9.x (ou pnpm 10.x)

### Installation & exécution
```bash
cd back-main
npm install
cp .env.example .env
npm run dev          # écoute sur http://localhost:8888
```

### Vérifications
```bash
npm run start        # démarrage sans hot reload
npm run lint
npm run typecheck
npm run test
npm run test:ci      # jest --runInBand
npm run test:coverage
```

## Variables d’environnement
| Variable | Obligatoire | Description |
| --- | --- | --- |
| `PORT` | ⚠️ | Défaut `8888`. Ajustez-le si nécessaire. |
| `AMADEUS_BASE_URL` | ✅ | Endpoint Amadeus (sandbox recommandée). |
| `AMADEUS_API_KEY` | ✅ | Client ID Amadeus. |
| `AMADEUS_API_SECRET` | ✅ | Secret Amadeus. |
| `GOOGLE_API_KEY` | ⚠️ | Active la récupération d’adresses/restaurants enrichis. |

Copiez `.env.example` avant toute exécution locale et gardez vos secrets hors Git.

## API en bref
| Méthode | Chemin | Description |
| --- | --- | --- |
| `GET` | `/api/healthz` | Vérification de l’état (`{ status: "ok" }`). |
| `GET` | `/api/flights` | Recherche de vols (paramètres Amadeus). |
| `GET` | `/api/hotels` | Recherche d’hôtels par ville ou géolocalisation. |
| `GET` | `/api/restaurants/search/by-geocode` | Restaurants autour d’un point. |
| `GET` | `/api/airports` | Auto-complétion d’aéroports. |

Les contrôleurs propagent les erreurs vers le middleware central pour garder des messages homogènes.

## Qualité & tests
- `npm run lint`/`typecheck` alignent la base de code sur les conventions partagées.
- `npm run test`/`test:ci` couvrent routes et services (couverture ~76 %).
- Scripts partagés dans `../scripts/` pour garder la parité front/back.

## Dépannage
- **401 Amadeus** : régénérez les identifiants sandbox et vérifiez les variables.
- **GOOGLE_API_KEY absent** : les restaurants utilisent un jeu de données fallback ; fournissez la clé pour activer les requêtes temps réel.
- **Conflit de port** : modifiez `PORT` dans `.env`.
- **Échec CI** : exécutez `npm run test:ci` localement pour reproduire la commande GitHub Actions.

## Statut & feuille de route
- Projet historique (quelques années) destiné à l’apprentissage : plus de mise à jour fonctionnelle prévue.
- Les objectifs atteints (proxy stateless, gestion des secrets, couverture de tests) servent désormais de référence documentaire.
- Pas de plans pour ajouter persistance, authentification ou scripts de déploiement.

## Licence & remerciements
- Code sous licence [MIT](../LICENSE.md) — © 2025 Samuel Cadau.
- L’API consomme Amadeus et Google Places ; assurez-vous de respecter leurs conditions d’utilisation si vous l’étendez.
