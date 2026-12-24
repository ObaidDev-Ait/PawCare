namespace PawCare.Api.Models;

public class DemandeAdoption
{
    public int Id { get; set; }
    public string NomAdoptant { get; set; } = "";
    public string Email { get; set; } = "";
    public string Telephone { get; set; } = "";
    public DateTime DateDemande { get; set; } = DateTime.Now;
    public StatutDemande Statut { get; set; } = StatutDemande.EnAttente;
    public int AnimalId { get; set; }
    public Animal Animal { get; set; } = null!;
}
