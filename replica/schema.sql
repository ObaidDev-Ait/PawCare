-- Schéma SQL Server généré par la migration EF Core Initial (20261218065159_Initial)

CREATE TABLE [Administrateurs] (
    [Id] int NOT NULL IDENTITY,
    [NomUtilisateur] nvarchar(100) NOT NULL,
    [MotDePasseHash] nvarchar(500) NOT NULL,
    CONSTRAINT [PK_Administrateurs] PRIMARY KEY ([Id])
);

CREATE TABLE [Animaux] (
    [Id] int NOT NULL IDENTITY,
    [Nom] nvarchar(100) NOT NULL,
    [Espece] nvarchar(50) NOT NULL,
    [Race] nvarchar(100) NOT NULL,
    [Age] int NOT NULL,
    [Sexe] nvarchar(20) NOT NULL,
    [Description] nvarchar(2000) NOT NULL,
    [Photo] nvarchar(500) NULL,
    [Statut] nvarchar(20) NOT NULL,
    CONSTRAINT [PK_Animaux] PRIMARY KEY ([Id])
);

CREATE TABLE [Demandes] (
    [Id] int NOT NULL IDENTITY,
    [NomAdoptant] nvarchar(120) NOT NULL,
    [Email] nvarchar(150) NOT NULL,
    [Telephone] nvarchar(30) NOT NULL,
    [DateDemande] datetime2 NOT NULL,
    [Statut] nvarchar(20) NOT NULL,
    [AnimalId] int NOT NULL,
    CONSTRAINT [PK_Demandes] PRIMARY KEY ([Id]),
    CONSTRAINT [FK_Demandes_Animaux_AnimalId] FOREIGN KEY ([AnimalId]) REFERENCES [Animaux] ([Id]) ON DELETE NO ACTION
);

CREATE UNIQUE INDEX [IX_Administrateurs_NomUtilisateur] ON [Administrateurs] ([NomUtilisateur]);

CREATE UNIQUE INDEX [IX_Demandes_AnimalId] ON [Demandes] ([AnimalId]) WHERE [Statut] = 'Acceptee';
