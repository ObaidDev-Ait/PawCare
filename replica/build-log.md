# Build Log: PawCare

| Screen | Route | Date | Status | Notes |
| --- | --- | --- | --- | --- |
| S01 Accueil | `/` | 2026-12-18 | done | Hero, 3 étapes d'adoption, aperçu des 3 premiers animaux disponibles, états loading/empty/filled |
| S02 Catalogue | `/animaux` | 2026-12-18 | done | Filtre par espèce (`Tous`, `Chien`, `Chat`, `Lapin`), recherche nom/race, états loading/empty/error/filled |
| S03 Fiche + demande | `/animaux/[id]` | 2026-12-18 | done | Détails complets, badge statut, `DemandeForm` désactivé si déjà adopté, confirmation `EnAttente` |
| S04 Connexion admin | `/login` | 2026-12-18 | done | Authentification cookie `HttpOnly` + `SameSite=Strict`, redirection `/admin` si déjà connecté |
| S05 Tableau de bord | `/admin` | 2026-12-18 | done | 4 KPIs (`/api/stats`), taux d'adoption, 5 dernières demandes en attente, redirection `/login` sur `401` |
| S06 CRUD animaux | `/admin/animaux` | 2026-12-18 | done | Ajout, édition (`AnimalForm`), suppression protégée (`409 Conflict` si demandes existantes) |
| S07 Demandes d'adoption | `/admin/demandes` | 2026-12-18 | done | Filtrage par statut, acceptation transactionnelle (animal `Adopte` + refus autres `EnAttente`), refus |

## Vérifications exécutées
- `npm run lint` : 0 erreur, 0 avertissement.
- `npm run build` : compilation TypeScript + production Next.js 16 réussie sur toutes les routes (`/` à `/admin/demandes`).
- Tests bout-en-bout Next.js (`localhost:3000`) -> ASP.NET Core 10 (`localhost:5000`) -> SQL Server 2022 (`PawCareDb`) validés sur l'ensemble du flux et des 4 règles métier.
