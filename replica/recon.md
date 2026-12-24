# Recon map: PawCare (Web Application)

Scope: Gestion d'un refuge et parcours complet d'adoption d'animaux abandonnés (catalogue public, fiche animal + demande d'adoption, espace administrateur avec CRUD et validation transactionnelle des demandes).
For: Équipe PawCare (3 membres) — remplace les vues Razor ASP.NET Core MVC initiales par un frontend Next.js 16 devant une API ASP.NET Core 10.
Date: 2026-12-18

## Sources

| # | source | URL / référence | notes |
| --- | --- | --- | --- |
| 1 | Cahier d'architecture technique PawCare | Document PDF fourni (7 pages) | Spécification complète : écrans, routes API, modèles EF Core, règles métier, démonstration |

## Core loop

Un responsable ajoute un animal disponible au catalogue, un visiteur consulte sa fiche et soumet une demande d'adoption, le responsable accepte la demande et l'animal passe automatiquement au statut « Adopté » (en refusant les demandes concurrentes).

## Screens

| ID | screen | route / how to reach | purpose | key components | states seen |
| --- | --- | --- | --- | --- | --- |
| S01 | Accueil | `/` | Présenter la mission, le flux en 3 étapes et les animaux mis en avant | `Navbar`, Hero, 3 étapes, grille `AnimalCard` | loading, empty, filled |
| S02 | Catalogue des animaux | `/animaux` | Parcourir les animaux disponibles avec filtres par espèce et recherche | `Navbar`, filtres espèce, recherche, grille `AnimalCard` | loading, empty, filled, error |
| S03 | Fiche animal + demande | `/animaux/[id]` | Consulter les détails d'un animal et déposer une demande d'adoption | `Navbar`, fiche détaillée, badge statut, `DemandeForm` | loading, filled, adopted-disabled, submitted, error, 404 |
| S04 | Connexion administrateur | `/login` | Authentifier un responsable via cookie `HttpOnly` | `Navbar`, formulaire login, encart démo | default, loading, error, authenticated-redirect |
| S05 | Tableau de bord admin | `/admin` | Visualiser les KPIs du refuge et les dernières demandes en attente | `Navbar`, 4 cartes KPI, liste demandes en attente | loading, empty, filled, error, 401-redirect |
| S06 | Gestion CRUD des animaux | `/admin/animaux` | Créer, modifier et supprimer les animaux (avec protection si demandes existantes) | `Navbar`, `AnimalForm`, tableau CRUD, badges statut | loading, empty, filled, create-form, edit-form, conflict-409, 401-redirect |
| S07 | Gestion des demandes | `/admin/demandes` | Filtrer les demandes et accepter ou refuser les candidatures en attente | `Navbar`, onglets statut, cartes demandes, boutons Accepter/Refuser | loading, empty, filled, processing, conflict-409, 401-redirect |

## Flows

```text
F01 Visiteur consulte le catalogue et dépose une demande d'adoption
    S01 (Accueil) -> S02 (Catalogue) -> S03 (Fiche + DemandeForm) -> Confirmation EnAttente
    happy path clicks: 3 (+ saisie formulaire)
    edge: animal déjà adopté (409), champs invalides (400), animal introuvable (404)

F02 Responsable se connecte et consulte le tableau de bord
    S01 -> S04 (Login) -> S05 (Tableau de bord)
    happy path clicks: 2 (+ identifiants)
    edge: identifiants invalides (401), session expirée -> redirection /login

F03 Responsable ajoute / modifie / supprime un animal
    S05 -> S06 (Admin Animaux) -> AnimalForm -> Liste mise à jour (visible sur S02)
    happy path clicks: 3
    edge: suppression d'un animal ayant des demandes (409 Conflict via DeleteBehavior.Restrict)

F04 Responsable accepte une demande d'adoption
    S05 -> S07 (Admin Demandes) -> Clic Accepter -> Animal = Adopte, Demande = Acceptee, autres EnAttente = Refusee
    happy path clicks: 2
    edge: concurrence d'acceptation sur le même animal (index unique filtré -> 409)

F05 Responsable refuse une demande d'adoption
    S07 (Admin Demandes) -> Clic Refuser -> Demande = Refusee
    happy path clicks: 1
    edge: demande déjà traitée (409)
```

## Components

| component | variants | states | used on |
| --- | --- | --- | --- |
| `Navbar` | visiteur, administrateur, mobile menu | default, active link, authenticated, mobile-open | S01–S07 |
| `AnimalCard` | disponible, adopté | default, hover, fallback-image | S01, S02 |
| `AnimalForm` | création, édition | default, submitting, validation-error | S06 |
| `DemandeForm` | actif, désactivé (adopté) | default, submitting, submitted, error | S03 |

## Inferred data model

```text
Animal            Id (PK), Nom, Espece, Race, Age (int), Sexe, Description, Photo (nullable), Statut (Disponible | Adopte)
                  evidence: S02 catalogue, S03 fiche, S06 CRUD, Section 4 & 6 du PDF
                  confidence: high

DemandeAdoption   Id (PK), AnimalId (FK -> Animal.Id, Restrict), NomAdoptant, Email, Telephone, DateDemande, Statut (EnAttente | Acceptee | Refusee)
                  evidence: S03 formulaire, S07 gestion demandes, Section 4 & 6 du PDF
                  confidence: high

Administrateur    Id (PK), NomUtilisateur (Unique), MotDePasseHash
                  evidence: S04 login, Section 4 & 6 du PDF
                  confidence: high
```

Relationships: `Animal 1 — n DemandeAdoption` (suppression restreinte si des demandes existent; au plus 1 demande `Acceptee` par `AnimalId`).

## Feature matrix

See `replica/features.csv`. Must: 11, should: 3, could: 1, skip: 2.

## Out of scope (cannot or should not be cloned)

- Gestion médicale complète (carnet de vaccination, consultations vétérinaires) — marquée *Facultatif* dans la spec initiale.
- Notifications SMS / IA — marquées *Hors périmètre* dans la spec initiale.

## Size

Screens 7, flows 5, entities 3. Hard parts: intégrité transactionnelle d'adoption unique (concurrence + index unique filtré SQL Server), proxy mono-origine cookie `SameSite=Strict`, interdiction de suppression avec `DeleteBehavior.Restrict`. Size: S (réalisé et vérifié).
