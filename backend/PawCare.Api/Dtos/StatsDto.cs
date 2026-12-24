namespace PawCare.Api.Dtos;

public class StatsDto
{
    public int TotalAnimaux { get; set; }
    public int AnimauxDisponibles { get; set; }
    public int AnimauxAdoptes { get; set; }
    public int TotalDemandes { get; set; }
    public int DemandesEnAttente { get; set; }
    public int DemandesAcceptees { get; set; }
    public int DemandesRefusees { get; set; }
}
