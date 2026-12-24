using System.ComponentModel.DataAnnotations;
using PawCare.Api.Models;

namespace PawCare.Api.Dtos;

public class DemandeDto
{
    public int Id { get; set; }
    public int AnimalId { get; set; }
    public string AnimalNom { get; set; } = "";
    public string AnimalEspece { get; set; } = "";
    public string AnimalRace { get; set; } = "";
    public StatutAnimal AnimalStatut { get; set; }
    public string NomAdoptant { get; set; } = "";
    public string Email { get; set; } = "";
    public string Telephone { get; set; } = "";
    public DateTime DateDemande { get; set; }
    public StatutDemande Statut { get; set; }
}

public class CreateDemandeDto
{
    [Range(1, int.MaxValue, ErrorMessage = "Animal invalide.")]
    public int AnimalId { get; set; }

    [Required(ErrorMessage = "Le nom complet est obligatoire.")]
    [StringLength(120, MinimumLength = 2, ErrorMessage = "Le nom doit contenir entre 2 et 120 caractères.")]
    public string NomAdoptant { get; set; } = "";

    [Required(ErrorMessage = "L'adresse email est obligatoire.")]
    [EmailAddress(ErrorMessage = "Adresse email invalide.")]
    [StringLength(150, ErrorMessage = "L'email ne doit pas dépasser 150 caractères.")]
    public string Email { get; set; } = "";

    [Required(ErrorMessage = "Le numéro de téléphone est obligatoire.")]
    [StringLength(30, MinimumLength = 6, ErrorMessage = "Le numéro de téléphone doit contenir entre 6 et 30 caractères.")]
    public string Telephone { get; set; } = "";
}
