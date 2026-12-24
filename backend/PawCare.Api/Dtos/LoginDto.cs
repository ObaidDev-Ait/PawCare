using System.ComponentModel.DataAnnotations;

namespace PawCare.Api.Dtos;

public class LoginDto
{
    [Required(ErrorMessage = "Le nom d'utilisateur est obligatoire.")]
    public string NomUtilisateur { get; set; } = "";

    [Required(ErrorMessage = "Le mot de passe est obligatoire.")]
    public string MotDePasse { get; set; } = "";
}

public class UserSessionDto
{
    public bool EstAuthentifie { get; set; }
    public string NomUtilisateur { get; set; } = "";
}
