namespace PawCare.Api.Models;

public class Animal
{
    public int Id { get; set; }
    public string Nom { get; set; } = "";
    public string Espece { get; set; } = "";
    public string Race { get; set; } = "";
    public int Age { get; set; }
    public string Sexe { get; set; } = "";
    public string Description { get; set; } = "";
    public string? Photo { get; set; }
    public StatutAnimal Statut { get; set; } = StatutAnimal.Disponible;
    public List<DemandeAdoption> Demandes { get; set; } = new();
}
