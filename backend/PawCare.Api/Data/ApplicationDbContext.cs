using Microsoft.EntityFrameworkCore;
using PawCare.Api.Models;

namespace PawCare.Api.Data;

public class ApplicationDbContext : DbContext
{
    public ApplicationDbContext(DbContextOptions<ApplicationDbContext> o)
        : base(o) { }

    public DbSet<Animal> Animaux => Set<Animal>();
    public DbSet<DemandeAdoption> Demandes => Set<DemandeAdoption>();
    public DbSet<Administrateur> Administrateurs => Set<Administrateur>();

    protected override void OnModelCreating(ModelBuilder b)
    {
        b.Entity<Animal>(entity =>
        {
            entity.Property(a => a.Nom).HasMaxLength(100).IsRequired();
            entity.Property(a => a.Espece).HasMaxLength(50).IsRequired();
            entity.Property(a => a.Race).HasMaxLength(100).IsRequired();
            entity.Property(a => a.Sexe).HasMaxLength(20).IsRequired();
            entity.Property(a => a.Description).HasMaxLength(2000).IsRequired();
            entity.Property(a => a.Photo).HasMaxLength(500);
            entity.Property(a => a.Statut)
                .HasConversion<string>()
                .HasMaxLength(20);
        });

        b.Entity<DemandeAdoption>(entity =>
        {
            entity.Property(d => d.NomAdoptant).HasMaxLength(120).IsRequired();
            entity.Property(d => d.Email).HasMaxLength(150).IsRequired();
            entity.Property(d => d.Telephone).HasMaxLength(30).IsRequired();
            entity.Property(d => d.Statut)
                .HasConversion<string>()
                .HasMaxLength(20);

            entity.HasOne(d => d.Animal)
                .WithMany(a => a.Demandes)
                .HasForeignKey(d => d.AnimalId)
                .OnDelete(DeleteBehavior.Restrict);

            // Une seule demande acceptée par animal
            entity.HasIndex(d => d.AnimalId)
                .IsUnique()
                .HasFilter("[Statut] = 'Acceptee'");
        });

        b.Entity<Administrateur>(entity =>
        {
            entity.Property(a => a.NomUtilisateur).HasMaxLength(100).IsRequired();
            entity.Property(a => a.MotDePasseHash).HasMaxLength(500).IsRequired();
            entity.HasIndex(a => a.NomUtilisateur).IsUnique();
        });
    }
}
