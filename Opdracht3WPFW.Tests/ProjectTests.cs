using System.Net;
using System.Net.Http.Json;
using Microsoft.AspNetCore.Identity;
using Opdracht3WPFW.Auth;
using Xunit;
using Microsoft.Extensions.DependencyInjection;
using System.Text.Json;

namespace Opdracht3WPFW.Tests;

//alle tests in deze klasse gebruiken dezelfde factory (één app-instantie)
public class ProjectTests : IClassFixture<CustomWebApplicationFactory>
{
    private readonly CustomWebApplicationFactory _factory;

    public ProjectTests(CustomWebApplicationFactory factory)
    {
        _factory = factory;
    }

    //publieke GET: geen login nodig, dus 200
    [Fact]
    public async Task GetProjecten_Anoniem_Geeft200()
    {
        //arrange: client zonder login
        var client = _factory.CreateClient();

        //act: lijst opvragen
        var response = await client.GetAsync("/projecten");

        //assert
        Assert.Equal(HttpStatusCode.OK, response.StatusCode);
    }

    //helper: maakt een gebruiker met de gegeven rol aan en geeft een client die is ingelogd.
    //elke aanroep geeft een nieuwe client, dus eigen cookies.
    private async Task<HttpClient> LoginAlsAsync(string email, string rol)
    {
        var client = _factory.CreateClient();

        //registreren: de app geeft de gebruiker altijd de rol Gast
        var registerResponse = await client.PostAsJsonAsync("/auth/register",
            new { email, password = "Wachtwoord1!" });
        registerResponse.EnsureSuccessStatusCode();

        //voor Editor of Admin koppelen we de extra rol in de testdatabase.
        //dit moet vóór het inloggen, want het cookie wordt bij het inloggen opgebouwd.
        if (rol != Roles.Gast)
        {
            using var scope = _factory.Services.CreateScope();
            var userManager = scope.ServiceProvider.GetRequiredService<UserManager<IdentityUser>>();
            var user = await userManager.FindByEmailAsync(email);
            await userManager.AddToRoleAsync(user!, rol);
        }

        //inloggen: het cookie uit het antwoord blijft in deze client
        var loginResponse = await client.PostAsJsonAsync("/auth/login",
            new { email, password = "Wachtwoord1!" });
        loginResponse.EnsureSuccessStatusCode();

        return client;
    }

    //helper: maakt via de API een project aan als Editor en geeft het id terug
    private async Task<int> MaakProjectAsync(HttpClient client)
    {
        var response = await client.PostAsJsonAsync("/projecten",
            new { titel = "Origineel", beschrijving = "B", categorie = "Test", gitHubUrl = "https://github.com/test", datum = DateTime.UtcNow });
        response.EnsureSuccessStatusCode();

        var json = await response.Content.ReadFromJsonAsync<JsonElement>();
        return json.GetProperty("id").GetInt32();
    }

    //editor mag aanmaken: 201
    [Fact]
    public async Task PostProject_AlsEditor_Geeft201()
    {
        //arrange
        var client = await LoginAlsAsync("editor1@test.nl", Roles.Editor);
        var nieuwProject = new
        {
            titel = "Testproject",
            beschrijving = "Beschrijving",
            categorie = "Test",
            gitHubUrl = "https://github.com/test",
            datum = DateTime.UtcNow
        };

        //act
        var response = await client.PostAsJsonAsync("/projecten", nieuwProject);

        //assert
        Assert.Equal(HttpStatusCode.Created, response.StatusCode);
    }

    //anoniem: geen login, dus 401
    [Fact]
    public async Task PostProject_Anoniem_Geeft401()
    {
        //arrange: client zonder login
        var client = _factory.CreateClient();
        var nieuwProject = new { titel = "Testproject", beschrijving = "B", categorie = "Test", gitHubUrl = "https://github.com/test", datum = DateTime.UtcNow };

        //act
        var response = await client.PostAsJsonAsync("/projecten", nieuwProject);

        //assert
        Assert.Equal(HttpStatusCode.Unauthorized, response.StatusCode);
    }

    //ingelogd als Gast, zonder Editor- of Admin-rol: 403
    [Fact]
    public async Task PostProject_AlsGast_Geeft403()
    {
        //arrange: ingelogd, maar alleen rol Gast
        var client = await LoginAlsAsync("gast1@test.nl", Roles.Gast);
        var nieuwProject = new { titel = "Testproject", beschrijving = "B", categorie = "Test", gitHubUrl = "https://github.com/test", datum = DateTime.UtcNow };

        //act
        var response = await client.PostAsJsonAsync("/projecten", nieuwProject);

        //assert
        Assert.Equal(HttpStatusCode.Forbidden, response.StatusCode);
    }

    //admin mag ook aanmaken: 201
    [Fact]
    public async Task PostProject_AlsAdmin_Geeft201()
    {
        //arrange: ingelogd als Admin, met een ander e-mailadres dan de Editor-test
        var client = await LoginAlsAsync("admin1@test.nl", Roles.Admin);
        var nieuwProject = new { titel = "Adminproject", beschrijving = "B", categorie = "Test", gitHubUrl = "https://github.com/test", datum = DateTime.UtcNow };

        //act
        var response = await client.PostAsJsonAsync("/projecten", nieuwProject);

        //assert
        Assert.Equal(HttpStatusCode.Created, response.StatusCode);
    }

    //editor wijzigt een project: 200, en de nieuwe titel staat in de database
    [Fact]
    public async Task PutProject_AlsEditor_Geeft200EnWijzigtData()
    {
        //arrange
        var client = await LoginAlsAsync("editor2@test.nl", Roles.Editor);
        var id = await MaakProjectAsync(client);
        var wijziging = new { titel = "Gewijzigd", beschrijving = "Nieuw", categorie = "Test", gitHubUrl = "https://github.com/test", datum = DateTime.UtcNow };

        //act
        var response = await client.PutAsJsonAsync($"/projecten/{id}", wijziging);

        //assert: statuscode, en daarna het effect op de data
        Assert.Equal(HttpStatusCode.OK, response.StatusCode);

        var opgehaald = await client.GetFromJsonAsync<JsonElement>($"/projecten/{id}");
        Assert.Equal("Gewijzigd", opgehaald.GetProperty("titel").GetString());
    }

    //editor verwijdert een project: 204, en daarna geeft GET 404
    [Fact]
    public async Task DeleteProject_AlsEditor_Geeft204EnVerwijdertData()
    {
        //arrange
        var client = await LoginAlsAsync("editor3@test.nl", Roles.Editor);
        var id = await MaakProjectAsync(client);

        //act
        var response = await client.DeleteAsync($"/projecten/{id}");

        //assert: statuscode, en daarna een GET die 404 geeft
        Assert.Equal(HttpStatusCode.NoContent, response.StatusCode);

        var opgehaald = await client.GetAsync($"/projecten/{id}");
        Assert.Equal(HttpStatusCode.NotFound, opgehaald.StatusCode);
    }

    //bestaand id: 200
    [Fact]
    public async Task GetProjectById_BestaandId_Geeft200()
    {
        //arrange: een project aanmaken als Editor
        var client = await LoginAlsAsync("getEditor1@test.nl", Roles.Editor);
        var id = await MaakProjectAsync(client);

        //act
        var response = await client.GetAsync($"/projecten/{id}");

        //assert
        Assert.Equal(HttpStatusCode.OK, response.StatusCode);
    }

    //onbekend id: 404
    [Fact]
    public async Task GetProjectById_OnbekendId_Geeft404()
    {
        //arrange
        var client = _factory.CreateClient();

        //act
        var response = await client.GetAsync("/projecten/99999");

        //assert
        Assert.Equal(HttpStatusCode.NotFound, response.StatusCode);
    }
}