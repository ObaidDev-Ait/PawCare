using System.Security.Claims;
using Microsoft.AspNetCore.Authentication;
using Microsoft.AspNetCore.Authentication.Cookies;
using Microsoft.AspNetCore.Identity;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using PawCare.Api.Data;
using PawCare.Api.Dtos;
using PawCare.Api.Models;

namespace PawCare.Api.Controllers;

[ApiController]
[Route("api/account")]
public class AccountController : ControllerBase
{
    private readonly ApplicationDbContext _db;
    private readonly IPasswordHasher<Administrateur> _passwordHasher;

    public AccountController(
        ApplicationDbContext db,
        IPasswordHasher<Administrateur> passwordHasher)
    {
        _db = db;
        _passwordHasher = passwordHasher;
    }

    [HttpPost("login")]
    public async Task<ActionResult<UserSessionDto>> Login([FromBody] LoginDto dto)
    {
        var username = dto.NomUtilisateur.Trim();
        var admin = await _db.Administrateurs
            .FirstOrDefaultAsync(a => a.NomUtilisateur == username);

        if (admin is null)
        {
            return Unauthorized(new { message = "Nom d'utilisateur ou mot de passe incorrect." });
        }

        var verification = _passwordHasher.VerifyHashedPassword(admin, admin.MotDePasseHash, dto.MotDePasse);
        if (verification == PasswordVerificationResult.Failed)
        {
            return Unauthorized(new { message = "Nom d'utilisateur ou mot de passe incorrect." });
        }

        if (verification == PasswordVerificationResult.SuccessRehashNeeded)
        {
            admin.MotDePasseHash = _passwordHasher.HashPassword(admin, dto.MotDePasse);
            await _db.SaveChangesAsync();
        }

        var claims = new List<Claim>
        {
            new(ClaimTypes.NameIdentifier, admin.Id.ToString()),
            new(ClaimTypes.Name, admin.NomUtilisateur),
            new(ClaimTypes.Role, "Admin")
        };

        var identity = new ClaimsIdentity(claims, CookieAuthenticationDefaults.AuthenticationScheme);
        var principal = new ClaimsPrincipal(identity);

        await HttpContext.SignInAsync(
            CookieAuthenticationDefaults.AuthenticationScheme,
            principal,
            new AuthenticationProperties
            {
                IsPersistent = true,
                ExpiresUtc = DateTimeOffset.UtcNow.AddHours(8)
            });

        return Ok(new UserSessionDto
        {
            EstAuthentifie = true,
            NomUtilisateur = admin.NomUtilisateur
        });
    }

    [HttpPost("logout")]
    public async Task<IActionResult> Logout()
    {
        await HttpContext.SignOutAsync(CookieAuthenticationDefaults.AuthenticationScheme);
        return Ok(new { message = "Déconnexion réussie." });
    }

    [HttpGet("me")]
    public ActionResult<UserSessionDto> Me()
    {
        if (User.Identity?.IsAuthenticated != true)
        {
            return Unauthorized(new UserSessionDto
            {
                EstAuthentifie = false,
                NomUtilisateur = ""
            });
        }

        return Ok(new UserSessionDto
        {
            EstAuthentifie = true,
            NomUtilisateur = User.Identity.Name ?? "admin"
        });
    }
}
