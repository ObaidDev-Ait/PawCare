<div align="center">

  <h1>🐾 PawCare</h1>
  <p><strong>A Web Platform for Managing and Adopting Abandoned Animals</strong></p>

  <p>
    <img src="https://img.shields.io/badge/Status-In_Development-orange?style=for-the-badge" alt="Status: In Development" />
    <a href="https://dotnet.microsoft.com">
      <img src="https://img.shields.io/badge/.NET-10-512BD4?style=for-the-badge&logo=dotnet&logoColor=white" alt=".NET 10" />
    </a>
    <a href="https://nextjs.org">
      <img src="https://img.shields.io/badge/Next.js-16-black?style=for-the-badge&logo=next.js&logoColor=white" alt="Next.js 16" />
    </a>
    <a href="https://www.typescriptlang.org/">
      <img src="https://img.shields.io/badge/TypeScript-007ACC?style=for-the-badge&logo=typescript&logoColor=white" alt="TypeScript" />
    </a>
    <a href="https://tailwindcss.com">
      <img src="https://img.shields.io/badge/Tailwind_CSS-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white" alt="Tailwind CSS" />
    </a>
    <a href="https://www.microsoft.com/sql-server">
      <img src="https://img.shields.io/badge/SQL_Server-CC2927?style=for-the-badge" alt="SQL Server" />
    </a>
  </p>

  <p>
    <a href="#-getting-started">Getting Started</a> •
    <a href="#-features">Features</a> •
    <a href="#-tech-stack">Tech Stack</a> •
    <a href="#-api-reference">API</a> •
    <a href="#-team">Team</a>
  </p>

</div>

---

## 📖 Overview

**PawCare** helps shelters manage abandoned animals and find them a new home. Visitors browse the available animals and send an adoption request. Administrators manage the catalogue, review the requests and follow the activity from a dashboard.

The project is built around one complete scenario:

> An administrator adds a dog → a visitor views its profile → the visitor requests adoption → the administrator accepts → the animal becomes **Adopted**.

---

## 📋 Table of Contents

- [Overview](#-overview)
- [Features](#-features)
- [Tech Stack](#-tech-stack)
- [Architecture](#-architecture)
- [Project Structure](#-project-structure)
- [Database](#-database)
- [API Reference](#-api-reference)
- [Getting Started](#-getting-started)
  - [Prerequisites](#prerequisites)
  - [Installation](#installation)
- [Configuration](#-configuration)
- [Contributing](#-contributing)
- [Roadmap](#-roadmap)
- [Team](#-team)
- [License](#-license)

---

## ✨ Features

| Category | Highlights |
| :--- | :--- |
| 🐶 **Animal Catalogue** | Browse the available animals and open a detailed profile for each one. |
| 🔍 **Search and Filters** | Filter by species, age and sex, or search the catalogue. |
| 📝 **Adoption Requests** | Send a request directly from an animal's profile. |
| 🛠 **Animal Management** | Add, edit and delete animals (administrators only). |
| ✅ **Request Management** | Accept or refuse adoption requests. |
| 🔒 **Single Adoption Rule** | An animal can only be adopted once. Accepting a request refuses the other pending ones. |
| 📊 **Dashboard** | Number of available animals, adopted animals and pending requests. |
| 🔑 **Admin Login** | Cookie authentication protects the administration area. |
| 📱 **Responsive Design** | Layout adapted to desktop, tablet and mobile. |

---

## 🛠 Tech Stack

### Backend
- **ASP.NET Core Web API (.NET 10)**: REST API written in C#
- **Entity Framework Core**: Data access and migrations
- **SQL Server**: Relational database

### Frontend
- **Next.js 16**: React framework with the App Router
- **TypeScript**: Type-safe code
- **Tailwind CSS**: Utility-first responsive styling

---

## 🧭 Architecture

```mermaid
flowchart LR
    A[Browser] --> B["Next.js<br/>localhost:3000"]
    B -->|"proxy /api/*"| C["ASP.NET Core API<br/>localhost:5000"]
    C -->|EF Core| D[(SQL Server)]
```

The browser only talks to Next.js, which forwards every `/api` call to the backend. This avoids CORS configuration and lets a simple cookie handle authentication.

---

## 📂 Project Structure

```text
PawCare/
├── backend/
│   └── PawCare.Api/
│       ├── Controllers/      # Animal, Adoption, Account and Home (stats)
│       ├── Models/           # Animal, DemandeAdoption, Administrateur
│       ├── Dtos/             # Data exchanged with the frontend
│       ├── Services/         # AdoptionService (business rules)
│       ├── Data/             # ApplicationDbContext, DbSeeder
│       ├── Migrations/       # EF Core migrations
│       └── Program.cs
└── frontend/
    ├── app/                  # Pages: home, animaux, login, admin
    ├── components/           # Navbar, AnimalCard, AnimalForm, DemandeForm
    ├── lib/                  # API client and shared types
    ├── public/animals/       # Animal pictures
    └── next.config.ts        # Proxy to the backend
```

---

## 🗃 Database

```mermaid
erDiagram
    Animal ||--o{ DemandeAdoption : receives
    Animal {
        int Id PK
        string Nom
        string Espece
        string Race
        int Age
        string Sexe
        string Description
        string Photo
        string Statut
    }
    DemandeAdoption {
        int Id PK
        int AnimalId FK
        string NomAdoptant
        string Email
        string Telephone
        datetime DateDemande
        string Statut
    }
    Administrateur {
        int Id PK
        string NomUtilisateur
        string MotDePasseHash
    }
```

---

## 🔌 API Reference

| Method | Route | Access |
| :--- | :--- | :--- |
| `GET` | `/api/animals?statut=Disponible` | Public |
| `GET` | `/api/animals/{id}` | Public |
| `POST` | `/api/animals` | Admin |
| `PUT` / `DELETE` | `/api/animals/{id}` | Admin |
| `POST` | `/api/adoptions` | Public |
| `GET` | `/api/adoptions` | Admin |
| `POST` | `/api/adoptions/{id}/accepter` | Admin |
| `POST` | `/api/adoptions/{id}/refuser` | Admin |
| `POST` | `/api/account/login` | Public |
| `POST` | `/api/account/logout` | Public |
| `GET` | `/api/account/me` | Current session |
| `GET` | `/api/stats` | Admin |

---

## 🚀 Getting Started

### Prerequisites

- [.NET SDK 10](https://dotnet.microsoft.com/download)
- [Node.js](https://nodejs.org/) `v20.9` or higher
- [SQL Server Express](https://www.microsoft.com/sql-server/sql-server-downloads)

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/ObaidDev-Ait/PawCare.git
   cd PawCare
   ```

2. **Set the connection string** (see [Configuration](#-configuration))

3. **Start the API**
   ```bash
   cd backend/PawCare.Api
   dotnet user-secrets set "SeedAdmin:Password" "your-admin-password"
   dotnet run
   ```
   The first start creates the database, the administrator account and some demo animals.

4. **Start the frontend** in a second terminal, from the `PawCare` folder
   ```bash
   cd frontend
   npm install
   npm run dev
   ```

5. **Open** [http://localhost:3000](http://localhost:3000)

---

## ⚙ Configuration

The API reads its settings from `backend/PawCare.Api/appsettings.json` and, in development, from `appsettings.Development.json`, which takes priority. See `appsettings.Example.json` for a template:

```json
{
  "ConnectionStrings": {
    "Default": "Server=.\\SQLEXPRESS;Database=PawCareDb;Trusted_Connection=True;TrustServerCertificate=True"
  }
}
```

> 💡 **Note**: Change `Server` to match your SQL Server instance (`.` for a default instance, `.\SQLEXPRESS` for Express). The first start needs `SeedAdmin:Password`, stored with `dotnet user-secrets` so that it is never committed. The username is `admin` unless you set `SeedAdmin:Username`.

---

## 🤝 Contributing

1. Create a branch from `main`
   ```bash
   git checkout -b feature/your-feature
   ```
2. Commit and push your work
   ```bash
   git add .
   git commit -m "Add your feature"
   git push -u origin feature/your-feature
   ```
3. Open a **Pull Request** to `main` and wait for one approval before merging

---

## 🌍 Roadmap

**Version 1**
- [x] Database and models
- [x] Animal catalogue and management
- [x] Search and filters
- [x] Adoption requests
- [x] Admin login and dashboard

**Later**
- [ ] 🩺 Medical records
- [ ] 🔔 Notifications

---

## 👥 Team

| Member | Role | Responsibility |
| :--- | :--- | :--- |
| **Obaid Ait Mattou** ([@ObaidDev-Ait](https://github.com/ObaidDev-Ait)) | Project Manager | Coordination and code review |
| **Lina Belarbi** | Developer | Dashboard builder |
| **Imane Benaddi** | Developer | Architecture builder and idea management |

- 🌐 **Portfolio**: [obaid-portfolio.vercel.app](https://obaid-portfolio.vercel.app)
- ✉️ **Email**: [rebelestoobaid@gmail.com](mailto:rebelestoobaid@gmail.com)

---

## 📄 License

Distributed under the **MIT License**. See `LICENSE` for more information.

<div align="center">
  <p>Crafted with ❤️ by the PawCare team</p>
</div>
