# PawCare — Gestion et adoption d'animaux abandonnés

Application web complète construite avec **ASP.NET Core 10 Web API (C#)**, **Entity Framework Core + SQL Server** et **Next.js 16 (App Router, TypeScript, Tailwind CSS)**.

## Architecture

```
Navigateur ──▶ Next.js 16 (localhost:3000) ──[rewrite /api/*]──▶ ASP.NET Core 10 API (localhost:5000) ──▶ SQL Server (PawCareDb)
```

Une seule origine exposée au navigateur via le proxy Next.js (`/api/:path*`), permettant l'authentification administrateur par cookie `HttpOnly` + `SameSite=Strict` sans CORS ni JWT.

## Structure du projet

- `backend/PawCare.Api/` — API REST (.NET 10), modèles EF Core, `ApplicationDbContext`, `AdoptionService`, `DbSeeder`, contrôleurs sécurisés (`[Authorize]`).
- `frontend/` — Interface visiteur et espace administrateur Next.js 16 (`app/`, `components/`, `lib/`).

## Prérequis & Base de données

- [.NET 10 SDK](https://dotnet.microsoft.com/)
- Node.js 20+
- SQL Server (la chaîne de connexion dans `backend/PawCare.Api/appsettings.json` pointe sur `Server=.;Database=PawCareDb;Trusted_Connection=True;TrustServerCertificate=True`; adaptez `Server=.\\SQLEXPRESS` si votre instance locale utilise SQL Server Express).

## Lancement

### 1. Backend (.NET 10)

```powershell
cd backend/PawCare.Api
dotnet ef database update
dotnet run
```

L'API démarre sur `http://localhost:5000`, applique les migrations si nécessaire et initialise la base (`DbSeeder`) avec :
- Un jeu de 6 animaux de démonstration et 2 demandes initiales.
- Un compte administrateur par défaut :
  - **Utilisateur** : `admin`
  - **Mot de passe** : `PawCare2026!` *(haché en base via `PasswordHasher<Administrateur>`)*

### 2. Frontend (Next.js 16)

Dans un second terminal :

```powershell
cd frontend
npm install
npm run dev
```

Ouvrez `http://localhost:3000`.

## Règles métier garanties côté serveur

1. **Un animal ne peut être adopté qu'une seule fois** : vérification dans `AdoptionService` + index unique filtré `[Statut] = 'Acceptee'` sur `AnimalId`.
2. **Accepter une demande refuse automatiquement les autres demandes en attente** pour le même animal dans une transaction `SaveChangesAsync`.
3. **Aucune nouvelle demande sur un animal déjà adopté** (`409 Conflict`).
4. **Impossible de supprimer un animal ayant des demandes d'adoption** (`AnimalController` + `DeleteBehavior.Restrict`, `409 Conflict`).
