namespace PawCare.Api.Models;

public class Administrateur
{
    public int Id { get; set; }
    public string NomUtilisateur { get; set; } = "";
    public string MotDePasseHash { get; set; } = "";
}
