using System.ComponentModel.DataAnnotations;
using PawCare.Api.Models;

namespace PawCare.Api.Dtos;

public class AnimalDto
{
    public int Id { get; set; }
    public string Nom { get; set; } = "";
    public string Espece { get; set; } = "";
    public string Race { get; set; } = "";
    public int Age { get; set; }
    public string Sexe { get; set; } = "";
    public string Description { get; set; } = "";
    public string? Photo { get; set; }
    public StatutAnimal Statut { get; set; }
    public int NbDemandes { get; set; }
    public int NbDemandesEnAttente { get; set; }
}

public class AnimalInputDto
{
    [Required(ErrorMessage = "Le nom de l'animal est obligatoire.")]
    [StringLength(100, MinimumLength = 1, ErrorMessage = "Le nom doit contenir entre 1 et 100 caractères.")]
    public string Nom { get; set; } = "";

    [Required(ErrorMessage = "L'espèce est obligatoire.")]
    [StringLength(50, MinimumLength = 2, ErrorMessage = "L'espèce doit contenir entre 2 et 50 caractères.")]
    public string Espece { get; set; } = "";

    [Required(ErrorMessage = "La race est obligatoire.")]
    [StringLength(100, MinimumLength = 2, ErrorMessage = "La race doit contenir entre 2 et 100 caractères.")]
    public string Race { get; set; } = "";

    [Range(0, 40, ErrorMessage = "L'âge doit être compris entre 0 et 40 ans.")]
    public int Age { get; set; }

    [Required(ErrorMessage = "Le sexe est obligatoire.")]
    [StringLength(20, ErrorMessage = "Le sexe ne doit pas dépasser 20 caractères.")]
    public string Sexe { get; set; } = "";

    [Required(ErrorMessage = "La description est obligatoire.")]
    [StringLength(2000, MinimumLength = 10, ErrorMessage = "La description doit contenir au moins 10 caractères.")]
    public string Description { get; set; } = "";

    [StringLength(500, ErrorMessage = "Le lien photo ne doit pas dépasser 500 caractères.")]
    public string? Photo { get; set; }
}
