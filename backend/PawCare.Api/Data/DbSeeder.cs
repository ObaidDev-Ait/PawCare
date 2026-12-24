using Microsoft.AspNetCore.Identity;
using Microsoft.EntityFrameworkCore;
using PawCare.Api.Models;

namespace PawCare.Api.Data;

public static class DbSeeder
{
    public static async Task SeedAsync(IServiceProvider services, IConfiguration configuration)
    {
        using var scope = services.CreateScope();
        var db = scope.ServiceProvider.GetRequiredService<ApplicationDbContext>();
        var hasher = scope.ServiceProvider.GetRequiredService<IPasswordHasher<Administrateur>>();

        await db.Database.MigrateAsync();

        if (!await db.Administrateurs.AnyAsync())
        {
            var username = configuration["SeedAdmin:Username"] ?? "admin";
            var password = configuration["SeedAdmin:Password"] ?? "PawCare2026!";

            var admin = new Administrateur
            {
                NomUtilisateur = username
            };
            admin.MotDePasseHash = hasher.HashPassword(admin, password);

            db.Administrateurs.Add(admin);
            await db.SaveChangesAsync();
        }

        if (!await db.Animaux.AnyAsync())
        {
            var animaux = new List<Animal>
            {
                new()
                {
                    Nom = "Bella",
                    Espece = "Chien",
                    Race = "Golden Retriever",
                    Age = 2,
                    Sexe = "Femelle",
                    Description = "Bella est une chienne douce, sociable et très affectueuse. Elle adore les promenades au parc et s'entend à merveille avec les enfants.",
                    Photo = "/animals/chien-golden.svg",
                    Statut = StatutAnimal.Disponible
                },
                new()
                {
                    Nom = "Milo",
                    Espece = "Chat",
                    Race = "Européen tigré",
                    Age = 1,
                    Sexe = "Mâle",
                    Description = "Milo est un jeune chat curieux et joueur qui apprécie autant les séances de jeu que les longues siestes au soleil.",
                    Photo = "/animals/chat-tigre.svg",
                    Statut = StatutAnimal.Disponible
                },
                new()
                {
                    Nom = "Rocky",
                    Espece = "Chien",
                    Race = "Berger Australien",
                    Age = 3,
                    Sexe = "Mâle",
                    Description = "Rocky est dynamique, intelligent et très loyal. Idéal pour une famille active aimant la nature et les randonnées.",
                    Photo = "/animals/chien-berger.svg",
                    Statut = StatutAnimal.Disponible
                },
                new()
                {
                    Nom = "Luna",
                    Espece = "Chat",
                    Race = "Siamois",
                    Age = 4,
                    Sexe = "Femelle",
                    Description = "Luna est calme, élégante et très câline. Elle recherche un foyer paisible où elle pourra recevoir beaucoup d'attention.",
                    Photo = "/animals/chat-siamois.svg",
                    Statut = StatutAnimal.Disponible
                },
                new()
                {
                    Nom = "Oscar",
                    Espece = "Chien",
                    Race = "Beagle",
                    Age = 5,
                    Sexe = "Mâle",
                    Description = "Oscar est un compagnon joyeux, gourmand et facile à vivre. Propre et habitué à la vie en appartement comme en maison.",
                    Photo = "/animals/chien-beagle.svg",
                    Statut = StatutAnimal.Disponible
                },
                new()
                {
                    Nom = "Nala",
                    Espece = "Chat",
                    Race = "Maine Coon",
                    Age = 2,
                    Sexe = "Femelle",
                    Description = "Nala a déjà trouvé sa famille pour la vie grâce au refuge PawCare et profite désormais d'un grand jardin.",
                    Photo = "/animals/chat-mainecoon.svg",
                    Statut = StatutAnimal.Adopte
                }
            };

            db.Animaux.AddRange(animaux);
            await db.SaveChangesAsync();

            var nala = animaux.First(a => a.Nom == "Nala");
            var bella = animaux.First(a => a.Nom == "Bella");

            db.Demandes.AddRange(
                new DemandeAdoption
                {
                    AnimalId = nala.Id,
                    NomAdoptant = "Camille Laurent",
                    Email = "camille.laurent@example.com",
                    Telephone = "06 12 34 56 78",
                    DateDemande = DateTime.Now.AddDays(-5),
                    Statut = StatutDemande.Acceptee
                },
                new DemandeAdoption
                {
                    AnimalId = bella.Id,
                    NomAdoptant = "Lucas Bernard",
                    Email = "lucas.bernard@example.com",
                    Telephone = "06 98 76 54 32",
                    DateDemande = DateTime.Now.AddDays(-1),
                    Statut = StatutDemande.EnAttente
                }
            );

            await db.SaveChangesAsync();
        }
    }
}
