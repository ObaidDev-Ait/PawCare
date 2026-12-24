using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using PawCare.Api.Data;
using PawCare.Api.Dtos;
using PawCare.Api.Models;

namespace PawCare.Api.Controllers;

[ApiController]
[Route("api")]
public class HomeController : ControllerBase
{
    private readonly ApplicationDbContext _db;

    public HomeController(ApplicationDbContext db) => _db = db;

    [Authorize]
    [HttpGet("stats")]
    public async Task<ActionResult<StatsDto>> GetStats()
    {
        var totalAnimaux = await _db.Animaux.CountAsync();
        var animauxDisponibles = await _db.Animaux.CountAsync(a => a.Statut == StatutAnimal.Disponible);
        var animauxAdoptes = await _db.Animaux.CountAsync(a => a.Statut == StatutAnimal.Adopte);

        var totalDemandes = await _db.Demandes.CountAsync();
        var demandesEnAttente = await _db.Demandes.CountAsync(d => d.Statut == StatutDemande.EnAttente);
        var demandesAcceptees = await _db.Demandes.CountAsync(d => d.Statut == StatutDemande.Acceptee);
        var demandesRefusees = await _db.Demandes.CountAsync(d => d.Statut == StatutDemande.Refusee);

        return Ok(new StatsDto
        {
            TotalAnimaux = totalAnimaux,
            AnimauxDisponibles = animauxDisponibles,
            AnimauxAdoptes = animauxAdoptes,
            TotalDemandes = totalDemandes,
            DemandesEnAttente = demandesEnAttente,
            DemandesAcceptees = demandesAcceptees,
            DemandesRefusees = demandesRefusees
        });
    }
}
