using Microsoft.EntityFrameworkCore;
using PawCare.Api.Data;
using PawCare.Api.Dtos;
using PawCare.Api.Models;

namespace PawCare.Api.Services;

public enum AdoptionOutcome
{
    Success,
    NotFound,
    Conflict
}

public record AdoptionCreationResult(AdoptionOutcome Outcome, DemandeDto? Demande = null, string? Error = null);

public class AdoptionService
{
    private readonly ApplicationDbContext _db;

    public AdoptionService(ApplicationDbContext db) => _db = db;

    public async Task<AdoptionCreationResult> CreerDemandeAsync(CreateDemandeDto dto)
    {
        var animal = await _db.Animaux.FirstOrDefaultAsync(a => a.Id == dto.AnimalId);
        if (animal is null)
        {
            return new AdoptionCreationResult(AdoptionOutcome.NotFound, null, "Animal introuvable.");
        }

        if (animal.Statut != StatutAnimal.Disponible)
        {
            return new AdoptionCreationResult(
                AdoptionOutcome.Conflict,
                null,
                "Cet animal a déjà été adopté et n'accepte plus de demande.");
        }

        var demande = new DemandeAdoption
        {
            AnimalId = animal.Id,
            NomAdoptant = dto.NomAdoptant.Trim(),
            Email = dto.Email.Trim(),
            Telephone = dto.Telephone.Trim(),
            DateDemande = DateTime.Now,
            Statut = StatutDemande.EnAttente
        };

        _db.Demandes.Add(demande);
        await _db.SaveChangesAsync();

        var resultDto = new DemandeDto
        {
            Id = demande.Id,
            AnimalId = animal.Id,
            AnimalNom = animal.Nom,
            AnimalEspece = animal.Espece,
            AnimalRace = animal.Race,
            AnimalStatut = animal.Statut,
            NomAdoptant = demande.NomAdoptant,
            Email = demande.Email,
            Telephone = demande.Telephone,
            DateDemande = demande.DateDemande,
            Statut = demande.Statut
        };

        return new AdoptionCreationResult(AdoptionOutcome.Success, resultDto);
    }

    public async Task<bool> AccepterAsync(int demandeId)
    {
        return await AccepterAvecResultatAsync(demandeId) == AdoptionOutcome.Success;
    }

    public async Task<AdoptionOutcome> AccepterAvecResultatAsync(int demandeId)
    {
        var demande = await _db.Demandes
            .Include(d => d.Animal)
            .ThenInclude(a => a.Demandes)
            .FirstOrDefaultAsync(d => d.Id == demandeId);

        if (demande is null)
        {
            return AdoptionOutcome.NotFound;
        }

        if (demande.Statut != StatutDemande.EnAttente || demande.Animal.Statut != StatutAnimal.Disponible)
        {
            return AdoptionOutcome.Conflict;
        }

        demande.Statut = StatutDemande.Acceptee;
        demande.Animal.Statut = StatutAnimal.Adopte;

        foreach (var autre in demande.Animal.Demandes.Where(d =>
            d.Id != demande.Id && d.Statut == StatutDemande.EnAttente))
        {
            autre.Statut = StatutDemande.Refusee;
        }

        // SaveChanges est transactionnel : tout ou rien
        try
        {
            await _db.SaveChangesAsync();
            return AdoptionOutcome.Success;
        }
        catch (DbUpdateException)
        {
            return AdoptionOutcome.Conflict;
        }
    }

    public async Task<AdoptionOutcome> RefuserAsync(int demandeId)
    {
        var demande = await _db.Demandes.FirstOrDefaultAsync(d => d.Id == demandeId);
        if (demande is null)
        {
            return AdoptionOutcome.NotFound;
        }

        if (demande.Statut != StatutDemande.EnAttente)
        {
            return AdoptionOutcome.Conflict;
        }

        demande.Statut = StatutDemande.Refusee;
        await _db.SaveChangesAsync();
        return AdoptionOutcome.Success;
    }
}
