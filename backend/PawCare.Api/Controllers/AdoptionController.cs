using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using PawCare.Api.Data;
using PawCare.Api.Dtos;
using PawCare.Api.Models;
using PawCare.Api.Services;

namespace PawCare.Api.Controllers;

[ApiController]
[Route("api/adoptions")]
public class AdoptionController : ControllerBase
{
    private readonly ApplicationDbContext _db;
    private readonly AdoptionService _adoptionService;

    public AdoptionController(ApplicationDbContext db, AdoptionService adoptionService)
    {
        _db = db;
        _adoptionService = adoptionService;
    }

    [HttpPost]
    public async Task<ActionResult<DemandeDto>> Create([FromBody] CreateDemandeDto dto)
    {
        var result = await _adoptionService.CreerDemandeAsync(dto);

        return result.Outcome switch
        {
            AdoptionOutcome.NotFound => NotFound(new { message = result.Error }),
            AdoptionOutcome.Conflict => Conflict(new { message = result.Error }),
            AdoptionOutcome.Success => CreatedAtAction(nameof(GetAll), new { id = result.Demande!.Id }, result.Demande),
            _ => BadRequest()
        };
    }

    [Authorize]
    [HttpGet]
    public async Task<ActionResult<IEnumerable<DemandeDto>>> GetAll([FromQuery] string? statut)
    {
        var query = _db.Demandes
            .AsNoTracking()
            .Include(d => d.Animal)
            .AsQueryable();

        if (!string.IsNullOrWhiteSpace(statut))
        {
            if (!Enum.TryParse<StatutDemande>(statut, ignoreCase: true, out var parsedStatut))
            {
                return BadRequest(new { message = "Statut invalide. Valeurs acceptées : EnAttente, Acceptee, Refusee." });
            }
            query = query.Where(d => d.Statut == parsedStatut);
        }

        var demandes = await query
            .OrderByDescending(d => d.DateDemande)
            .ThenByDescending(d => d.Id)
            .Select(d => new DemandeDto
            {
                Id = d.Id,
                AnimalId = d.AnimalId,
                AnimalNom = d.Animal.Nom,
                AnimalEspece = d.Animal.Espece,
                AnimalRace = d.Animal.Race,
                AnimalStatut = d.Animal.Statut,
                NomAdoptant = d.NomAdoptant,
                Email = d.Email,
                Telephone = d.Telephone,
                DateDemande = d.DateDemande,
                Statut = d.Statut
            })
            .ToListAsync();

        return Ok(demandes);
    }

    [Authorize]
    [HttpPost("{id:int}/accepter")]
    public async Task<IActionResult> Accepter(int id)
    {
        var outcome = await _adoptionService.AccepterAvecResultatAsync(id);
        return outcome switch
        {
            AdoptionOutcome.NotFound => NotFound(new { message = "Demande d'adoption introuvable." }),
            AdoptionOutcome.Conflict => Conflict(new { message = "Cette demande ne peut plus être acceptée (déjà traitée ou animal déjà adopté)." }),
            AdoptionOutcome.Success => Ok(new { message = "Demande acceptée. L'animal est désormais adopté et les autres demandes en attente ont été refusées." }),
            _ => BadRequest()
        };
    }

    [Authorize]
    [HttpPost("{id:int}/refuser")]
    public async Task<IActionResult> Refuser(int id)
    {
        var outcome = await _adoptionService.RefuserAsync(id);
        return outcome switch
        {
            AdoptionOutcome.NotFound => NotFound(new { message = "Demande d'adoption introuvable." }),
            AdoptionOutcome.Conflict => Conflict(new { message = "Cette demande a déjà été traitée." }),
            AdoptionOutcome.Success => Ok(new { message = "Demande refusée." }),
            _ => BadRequest()
        };
    }
}
