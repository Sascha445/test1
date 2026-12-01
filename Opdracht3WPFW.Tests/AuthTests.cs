using System.Net;
using System.Net.Http.Json;
using Microsoft.AspNetCore.Identity;
using Microsoft.Extensions.DependencyInjection;
using Xunit;

namespace Opdracht3WPFW.Tests;

public class AuthTests : IClassFixture<CustomWebApplicationFactory>
{
	private readonly CustomWebApplicationFactory _factory;

	public AuthTests(CustomWebApplicationFactory factory)
	{
		_factory = factory;
	}

	//registreren: 200, en de nieuwe gebruiker krijgt de rol Gast
	[Fact]
	public async Task Register_NieuweGebruiker_Geeft200EnRolGast()
	{
		//arrange
		var client = _factory.CreateClient();
		var email = "registratie1@test.nl";

		//act
		var response = await client.PostAsJsonAsync("/auth/register",
			new { email, password = "Wachtwoord1!" });

		//assert: statuscode, en daarna de rol in de database
		Assert.Equal(HttpStatusCode.OK, response.StatusCode);

		using var scope = _factory.Services.CreateScope();
		var userManager = scope.ServiceProvider.GetRequiredService<UserManager<IdentityUser>>();
		var user = await userManager.FindByEmailAsync(email);
		var rollen = await userManager.GetRolesAsync(user!);
		Assert.Contains("Gast", rollen);
	}

	//login met fout wachtwoord: 401
	[Fact]
	public async Task Login_FoutWachtwoord_Geeft401()
	{
		//arrange: eerst een geldige gebruiker registreren
		var client = _factory.CreateClient();
		await client.PostAsJsonAsync("/auth/register",
			new { email = "login1@test.nl", password = "Wachtwoord1!" });

		//act: inloggen met een verkeerd wachtwoord
		var response = await client.PostAsJsonAsync("/auth/login",
			new { email = "login1@test.nl", password = "FoutWachtwoord1!" });

		//assert
		Assert.Equal(HttpStatusCode.Unauthorized, response.StatusCode);
	}
}