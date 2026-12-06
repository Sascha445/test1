using System.Security.Claims;
using Microsoft.AspNetCore.Identity;
using Opdracht3WPFW.Auth;

namespace Opdracht3WPFW.Endpoints;

public record RegisterRequest(string Email, string Password);
public record LoginRequest(string Email, string Password);

public static class AuthEndpoints
{
    public static void MapAuthEndpoints(this WebApplication app)
    {
        var auth = app.MapGroup("/auth");

        auth.MapPost("/register", async (RegisterRequest request, UserManager<IdentityUser> userManager) =>
        {
            var user = new IdentityUser { UserName = request.Email, Email = request.Email };

            var result = await userManager.CreateAsync(user, request.Password);
            if (!result.Succeeded)
                return Results.BadRequest(result.Errors);

            await userManager.AddToRoleAsync(user, Roles.Gast);

            return Results.Ok(new { user.Email });
        });

        auth.MapPost("/login", async (LoginRequest request, SignInManager<IdentityUser> signInManager) =>
        {
            var result = await signInManager.PasswordSignInAsync(
                request.Email, request.Password, isPersistent: false, lockoutOnFailure: false);

            return result.Succeeded ? Results.Ok() : Results.Unauthorized();
        });

        // Geeft de ingelogde gebruiker en zijn rollen terug. Zonder cookie geeft dit 401.
        auth.MapGet("/me", async (ClaimsPrincipal principal, UserManager<IdentityUser> userManager) =>
        {
            var user = await userManager.GetUserAsync(principal);
            if (user is null)
                return Results.Unauthorized();

            var rollen = await userManager.GetRolesAsync(user);
            return Results.Ok(new { user.Email, Rollen = rollen });
        }).RequireAuthorization();

        // Verwijdert het authenticatiecookie
        auth.MapPost("/logout", async (SignInManager<IdentityUser> signInManager) =>
        {
            await signInManager.SignOutAsync();
            return Results.Ok();
        });
    }
}