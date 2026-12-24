# Backend Checklist: PawCare (`backend/PawCare.Api`)

## Authentification & Sessions
- Cookies sécurisés : `HttpOnly = true`, `SameSite = SameSiteMode.Strict`, expiration glissante 8h (`PawCare.Auth`).
- Pas de redirection HTML `302` sur appel API non authentifié : `OnRedirectToLogin` retourne `401 Unauthorized`, `OnRedirectToAccessDenied` retourne `403 Forbidden`.
- Mots de passe administrateur hachés via `IPasswordHasher<Administrateur>` (`Microsoft.AspNetCore.Identity`). Aucun mot de passe en clair stocké en base.
- Protection `[Authorize]` appliquée sur tous les endpoints sensibles (`POST/PUT/DELETE /api/animals`, `GET /api/adoptions`, `POST /api/adoptions/{id}/accepter|refuser`, `GET /api/stats`).

## Base de données & Règles métier
- SGBD : SQL Server 2022 (`PawCareDb`), migrations EF Core 10 (`20261218065159_Initial`).
- `DeleteBehavior.Restrict` sur `DemandeAdoption -> Animal` + contrôle `AnyAsync` dans `AnimalController.Delete` (`409 Conflict`).
- Index unique filtré `IX_Demandes_AnimalId` (`WHERE [Statut] = 'Acceptee'`) garantissant au niveau SGBD qu'un animal ne peut avoir qu'une seule demande acceptée.
- `AdoptionService.AccepterAvecResultatAsync` exécute le passage en `Acceptee` / `Adopte` / `Refusee` dans un `SaveChangesAsync()` transactionnel.
- `DbSeeder.SeedAsync` initialise le compte admin (`SeedAdmin:Username` / `SeedAdmin:Password` ou valeur dev par défaut) et un jeu de 6 animaux + 2 demandes si la base est vide.

## Security checklist (adaptée au périmètre PawCare)
- [x] validation serveur par DataAnnotations (`[Required]`, `[EmailAddress]`, `[Range]`, `[StringLength]`) sur tous les DTO d'entrée (`AnimalInputDto`, `CreateDemandeDto`, `LoginDto`)
- [x] réponses JSON exposant exclusivement des DTO (`AnimalDto`, `DemandeDto`, `UserSessionDto`, `StatsDto`), jamais les entités EF Core (pas de fuite de `MotDePasseHash` ni de cycles JSON)
- [x] autorisation `[Authorize]` vérifiée côté serveur sur toutes les routes admin (testée avec requête anonyme -> `401`)
- [x] cookies `HttpOnly` + `SameSite=Strict` + proxy Next.js mono-origine (pas de CORS wildcard, pas de JWT en `localStorage`)
- [x] aucune donnée sensible dans les URL ou logs (`POST /api/account/login` en corps JSON)
- [x] modèle de configuration exemple fourni ([appsettings.Example.json](../backend/PawCare.Api/appsettings.Example.json))
- [ ] rate limiting explicite (`AddRateLimiter`) sur `POST /api/account/login` et `POST /api/adoptions` (recommandé avant mise en production publique)
- [ ] audit `dotnet list package --vulnerable` et HTTPS/HSTS derrière reverse proxy en production
- [ ] paiements / uploads fichiers / emails tiers : non applicables dans le périmètre MVP (aucun processeur externe connecté)
