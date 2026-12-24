# Architecture: PawCare

## Stack

| layer | choice | why |
| --- | --- | --- |
| web | Next.js 16 (App Router) + TypeScript + Tailwind CSS v4 | UI réactive, routage App Router, proxy `/api/*` intégré pour une origine unique |
| backend | ASP.NET Core 10 Web API (C#) | Contrôleurs REST typés, validation DTO, `PasswordHasher`, injection de dépendances |
| database | SQL Server 2022 (`PawCareDb`) | Exigence du cahier des charges, support natif des index uniques filtrés |
| ORM | Entity Framework Core 10 | Migrations versionnées, `DeleteBehavior.Restrict`, transactions `SaveChangesAsync` |
| auth | Cookie Authentication (`HttpOnly`, `SameSite=Strict`) | Aucun JWT exposé au JS client, aucun CORS nécessaire grâce au proxy Next.js |
| hosting (local) | `localhost:3000` (Next.js) + `localhost:5000` (Kestrel) | Architecture 2 processus simple sans configuration réseau complexe |

## Schema

Tables: 3 (`Animaux`, `Demandes`, `Administrateurs`). Access rules: vérification d'identité par cookie `[Authorize]` sur tous les contrôleurs d'administration (plus d'isolation côté API que côté pages UI).

Voir [schema.sql](./schema.sql) (correspondant à la migration EF Core `20261218065159_Initial`).

## API

| method path | does | who | input | output | flow |
| --- | --- | --- | --- | --- | --- |
| `GET /api/animals?statut=Disponible` | Liste filtrable des animaux | Public | Query `statut`, `espece`, `q` | `200 AnimalDto[]` / `400` | F01, F03 |
| `GET /api/animals/{id}` | Fiche détaillée d'un animal | Public | Route `id` | `200 AnimalDto` / `404` | F01 |
| `POST /api/animals` | Ajoute un animal | Admin `[Authorize]` | `AnimalInputDto` | `201 AnimalDto` / `400` / `401` | F03 |
| `PUT /api/animals/{id}` | Modifie un animal | Admin `[Authorize]` | Route `id`, `AnimalInputDto` | `200 AnimalDto` / `400` / `401` / `404` | F03 |
| `DELETE /api/animals/{id}` | Supprime un animal sans demande | Admin `[Authorize]` | Route `id` | `204` / `401` / `404` / `409` | F03 |
| `POST /api/adoptions` | Dépose une demande d'adoption | Public | `CreateDemandeDto` | `201 DemandeDto` / `400` / `404` / `409` | F01 |
| `GET /api/adoptions` | Liste les demandes (avec animal) | Admin `[Authorize]` | Query `statut` | `200 DemandeDto[]` / `401` | F04, F05 |
| `POST /api/adoptions/{id}/accepter` | Accepte la demande, adopte l'animal, refuse les autres | Admin `[Authorize]` | Route `id` | `200` / `401` / `404` / `409` | F04 |
| `POST /api/adoptions/{id}/refuser` | Refuse une demande en attente | Admin `[Authorize]` | Route `id` | `200` / `401` / `404` / `409` | F05 |
| `POST /api/account/login` | Vérifie le mot de passe haché et émet le cookie | Public | `LoginDto` | `200 UserSessionDto` / `401` | F02 |
| `POST /api/account/logout` | Supprime le cookie de session | Public | — | `200` | F02 |
| `GET /api/account/me` | Retourne la session courante | Public / Session | Cookie | `200 UserSessionDto` / `401` | F02 |
| `GET /api/stats` | Statistiques globales du refuge | Admin `[Authorize]` | — | `200 StatsDto` / `401` | F02 |

Webhooks in: aucun. Webhooks out: aucun. Jobs: aucun (démarrage synchrone `DbSeeder.SeedAsync` au boot).

## The parts that bite

- **Concurrence à l'acceptation** : si deux responsables acceptent deux demandes pour le même animal simultanément, l'index unique filtré `IX_Demandes_AnimalId WHERE [Statut] = 'Acceptee'` fait échouer la seconde transaction (`DbUpdateException` -> `409 Conflict`).
- **Redirection 302 par défaut de CookieAuth** : surchargée via `OnRedirectToLogin` et `OnRedirectToAccessDenied` pour retourner `401` / `403` JSON au lieu d'une redirection HTML vers `/Account/Login`.
- **Suppression d'animal référencé** : garantie à deux niveaux (`AnyAsync` dans `AnimalController` + `DeleteBehavior.Restrict` en base).
- **Encodage & proxy** : `next.config.ts` (`cacheComponents: false`, `rewrites`) transfère les requêtes et cookies sur la même origine `localhost:3000`.

## Build order

1. **Vertical slice** : Modèles EF Core + `ApplicationDbContext` + migration SQL Server + `AnimalController` + `AdoptionController` + catalogue & fiche.
2. **Must-haves** : Authentification cookie (`AccountController`), CRUD admin (`/admin/animaux`), gestion des demandes (`/admin/demandes`).
3. **Should-haves** : Tableau de bord (`HomeController` `/api/stats` + `/admin`), illustrations locales SVG, filtres catalogue.
4. **Fixes from replica-entrepreneur** : à intégrer après l'analyse `replica/fixes.md`.
