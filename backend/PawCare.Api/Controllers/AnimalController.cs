using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using PawCare.Api.Data;
using PawCare.Api.Dtos;
using PawCare.Api.Models;

namespace PawCare.Api.Controllers;

[ApiController]
[Route("api/animals")]
public class AnimalController : ControllerBase
{
    private readonly ApplicationDbContext _db;

    public AnimalController(ApplicationDbContext db) => _db = db;

    [HttpGet]
    public async Task<ActionResult<IEnumerable<AnimalDto>>> GetAll(
        [FromQuery] string? statut,
        [FromQuery] string? espece,
        [FromQuery] string? q)
    {
        var query = _db.Animaux.AsNoTracking().AsQueryable();

        if (!string.IsNullOrWhiteSpace(statut))
        {
            if (!Enum.TryParse<StatutAnimal>(statut, ignoreCase: true, out var parsedStatut))
            {
                return BadRequest(new { message = "Statut invalide. Valeurs acceptées : Disponible, Adopte." });
            }
            query = query.Where(a => a.Statut == parsedStatut);
        }

        if (!string.IsNullOrWhiteSpace(espece) && !espece.Equals("Tous", StringComparison.OrdinalIgnoreCase))
        {
            var especeTrim = espece.Trim();
            query = query.Where(a => a.Espece == especeTrim);
        }

        if (!string.IsNullOrWhiteSpace(q))
        {
            var term = q.Trim();
            query = query.Where(a =>
                a.Nom.Contains(term) ||
                a.Race.Contains(term) ||
                a.Espece.Contains(term));
        }

        var animaux = await query
            .OrderByDescending(a => a.Id)
            .Select(a => new AnimalDto
            {
                Id = a.Id,
                Nom = a.Nom,
                Espece = a.Espece,
                Race = a.Race,
                Age = a.Age,
                Sexe = a.Sexe,
                Description = a.Description,
                Photo = a.Photo,
                Statut = a.Statut,
                NbDemandes = a.Demandes.Count,
                NbDemandesEnAttente = a.Demandes.Count(d => d.Statut == StatutDemande.EnAttente)
            })
            .ToListAsync();

        return Ok(animaux);
    }

    [HttpGet("{id:int}")]
    public async Task<ActionResult<AnimalDto>> GetById(int id)
    {
        var animal = await _db.Animaux
            .AsNoTracking()
            .Where(a => a.Id == id)
            .Select(a => new AnimalDto
            {
                Id = a.Id,
                Nom = a.Nom,
                Espece = a.Espece,
                Race = a.Race,
                Age = a.Age,
                Sexe = a.Sexe,
                Description = a.Description,
                Photo = a.Photo,
                Statut = a.Statut,
                NbDemandes = a.Demandes.Count,
                NbDemandesEnAttente = a.Demandes.Count(d => d.Statut == StatutDemande.EnAttente)
            })
            .FirstOrDefaultAsync();

        if (animal is null)
        {
            return NotFound(new { message = "Animal introuvable." });
        }

        return Ok(animal);
    }

    [Authorize]
    [HttpPost]
    public async Task<ActionResult<AnimalDto>> Create([FromBody] AnimalInputDto dto)
    {
        var animal = new Animal
        {
            Nom = dto.Nom.Trim(),
            Espece = dto.Espece.Trim(),
            Race = dto.Race.Trim(),
            Age = dto.Age,
            Sexe = dto.Sexe.Trim(),
            Description = dto.Description.Trim(),
            Photo = string.IsNullOrWhiteSpace(dto.Photo) ? null : dto.Photo.Trim(),
            Statut = StatutAnimal.Disponible
        };

        _db.Animaux.Add(animal);
        await _db.SaveChangesAsync();

        return CreatedAtAction(nameof(GetById), new { id = animal.Id }, ToDto(animal, 0, 0));
    }

    [Authorize]
    [HttpPut("{id:int}")]
    public async Task<ActionResult<AnimalDto>> Update(int id, [FromBody] AnimalInputDto dto)
    {
        var animal = await _db.Animaux
            .Include(a => a.Demandes)
            .FirstOrDefaultAsync(a => a.Id == id);

        if (animal is null)
        {
            return NotFound(new { message = "Animal introuvable." });
        }

        animal.Nom = dto.Nom.Trim();
        animal.Espece = dto.Espece.Trim();
        animal.Race = dto.Race.Trim();
        animal.Age = dto.Age;
        animal.Sexe = dto.Sexe.Trim();
        animal.Description = dto.Description.Trim();
        animal.Photo = string.IsNullOrWhiteSpace(dto.Photo) ? null : dto.Photo.Trim();

        await _db.SaveChangesAsync();

        return Ok(ToDto(
            animal,
            animal.Demandes.Count,
            animal.Demandes.Count(d => d.Statut == StatutDemande.EnAttente)));
    }

    [Authorize]
    [HttpDelete("{id:int}")]
    public async Task<IActionResult> Delete(int id)
    {
        var animal = await _db.Animaux.FirstOrDefaultAsync(a => a.Id == id);
        if (animal is null)
        {
            return NotFound(new { message = "Animal introuvable." });
        }

        var hasDemandes = await _db.Demandes.AnyAsync(d => d.AnimalId == id);
        if (hasDemandes)
        {
            return Conflict(new
            {
                message = "Impossible de supprimer cet animal car il possède des demandes d'adoption."
            });
        }

        _db.Animaux.Remove(animal);
        try
        {
            await _db.SaveChangesAsync();
            return NoContent();
        }
        catch (DbUpdateException)
        {
            return Conflict(new
            {
                message = "Impossible de supprimer cet animal car il possède des demandes d'adoption."
            });
        }
    }

    private static AnimalDto ToDto(Animal a, int nbDemandes, int nbDemandesEnAttente) => new()
    {
        Id = a.Id,
        Nom = a.Nom,
        Espece = a.Espece,
        Race = a.Race,
        Age = a.Age,
        Sexe = a.Sexe,
        Description = a.Description,
        Photo = a.Photo,
        Statut = a.Statut,
        NbDemandes = nbDemandes,
        NbDemandesEnAttente = nbDemandesEnAttente
    };
}
