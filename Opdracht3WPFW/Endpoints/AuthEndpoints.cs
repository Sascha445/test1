using Microsoft.AspNetCore.Identity;
using Opdracht3WPFW.Auth;

namespace Opdracht3WPFW.Endpoints;

//alleen velden die de gebruiker mag opgeven. Geen rol, dus die kan niet worden meegestuurd.
public record RegisterRequest(string Email, string Password);
public record LoginRequest(string Email, string Password);

public static class AuthEndpoints
{
    public static void MapAuthEndpoints(this WebApplication app)
    {
        var auth = app.MapGroup("/auth");

        //registratie: maakt de gebruiker aan en geeft altijd de rol Gast
        auth.MapPost("/register", async (RegisterRequest request, UserManager<IdentityUser> userManager) =>
        {
            //userName en Email krijgen dezelfde waarde, zodat login met e-mail werkt
            var user = new IdentityUser { UserName = request.Email, Email = request.Email };

            //CreateAsync hasht het wachtwoord en controleert de eisen (lengte, enz.)
            var result = await userManager.CreateAsync(user, request.Password);
            if (!result.Succeeded)
                return Results.BadRequest(result.Errors);

            //vaste rol Gast. Editor en Admin kunnen via deze route nooit worden toegekend.
            await userManager.AddToRoleAsync(user, Roles.Gast);

            return Results.Ok(new { user.Email });
        });

        //login: controleert het wachtwoord en zet bij succes het authenticatiecookie
        auth.MapPost("/login", async (LoginRequest request, SignInManager<IdentityUser> signInManager) =>
        {
            //isPersistent: false = cookie verdwijnt bij sluiten van de browser
            //lockoutOnFailure: false = geen tijdelijke blokkade na foute pogingen (niet in de opdracht)
            var result = await signInManager.PasswordSignInAsync(
                request.Email, request.Password, isPersistent: false, lockoutOnFailure: false);

            return result.Succeeded ? Results.Ok() : Results.Unauthorized();
        });
    }
}