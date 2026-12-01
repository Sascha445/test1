using System.Net;
using System.Net.Http.Json;
using System.Text.Json;
using Microsoft.AspNetCore.Identity;
using Microsoft.Extensions.DependencyInjection;
using Opdracht3WPFW.Auth;
using Xunit;

namespace Opdracht3WPFW.Tests;

//alle tests in deze klasse gebruiken dezelfde factory (één app-instantie)
public class BlogpostTests : IClassFixture<CustomWebApplicationFactory>
{
    private readonly CustomWebApplicationFactory _factory;

    public BlogpostTests(CustomWebApplicationFactory factory)
    {
        _factory = factory;
    }

    //publieke GET: geen login nodig, dus 200
    [Fact]
    public async Task GetBlogposts_Anoniem_Geeft200()
    {
        //arrange: client zonder login
        var client = _factory.CreateClient();

        //act
        var response = await client.GetAsync("/blogposts");

        //assert
        Assert.Equal(HttpStatusCode.OK, response.StatusCode);
    }

    //onbekend id: 404
    [Fact]
    public async Task GetBlogpost_OnbekendId_Geeft404()
    {
        //arrange
        var client = _factory.CreateClient();

        //act
        var response = await client.GetAsync("/blogposts/99999");

        //assert
        Assert.Equal(HttpStatusCode.NotFound, response.StatusCode);
    }

    //helper: registreert een gebruiker, koppelt de rol (bij Editor/Admin) en logt in.
    //elke aanroep geeft een nieuwe client, dus eigen cookies.
    private async Task<HttpClient> LoginAlsAsync(string email, string rol)
    {
        var client = _factory.CreateClient();

        //registreren: de app geeft de gebruiker altijd de rol Gast
        var registerResponse = await client.PostAsJsonAsync("/auth/register",
            new { email, password = "Wachtwoord1!" });
        registerResponse.EnsureSuccessStatusCode();

        //voor Editor of Admin koppelen we de extra rol vóór het inloggen
        if (rol != Roles.Gast)
        {
            using var scope = _factory.Services.CreateScope();
            var userManager = scope.ServiceProvider.GetRequiredService<UserManager<IdentityUser>>();
            var user = await userManager.FindByEmailAsync(email);
            await userManager.AddToRoleAsync(user!, rol);
        }

        //inloggen: het cookie blijft in deze client
        var loginResponse = await client.PostAsJsonAsync("/auth/login",
            new { email, password = "Wachtwoord1!" });
        loginResponse.EnsureSuccessStatusCode();

        return client;
    }

    //helper: maakt via de API een blogpost aan als Editor en geeft het id terug
    private async Task<int> MaakBlogpostAsync(HttpClient client)
    {
        var response = await client.PostAsJsonAsync("/blogposts",
            new { titel = "Origineel", inhoud = "Tekst", publicatiedatum = DateTime.UtcNow });
        response.EnsureSuccessStatusCode();

        var json = await response.Content.ReadFromJsonAsync<JsonElement>();
        return json.GetProperty("id").GetInt32();
    }

    //anoniem: geen login, dus 401
    [Fact]
    public async Task PostBlogpost_Anoniem_Geeft401()
    {
        //arrange: client zonder login
        var client = _factory.CreateClient();
        var nieuwBlogpost = new { titel = "Test", inhoud = "Tekst", publicatiedatum = DateTime.UtcNow };

        //act
        var response = await client.PostAsJsonAsync("/blogposts", nieuwBlogpost);

        //assert
        Assert.Equal(HttpStatusCode.Unauthorized, response.StatusCode);
    }

    //ingelogd als Gast, zonder Editor- of Admin-rol: 403
    [Fact]
    public async Task PostBlogpost_AlsGast_Geeft403()
    {
        //arrange
        var client = await LoginAlsAsync("blogGast1@test.nl", Roles.Gast);
        var nieuwBlogpost = new { titel = "Test", inhoud = "Tekst", publicatiedatum = DateTime.UtcNow };

        //act
        var response = await client.PostAsJsonAsync("/blogposts", nieuwBlogpost);

        //assert
        Assert.Equal(HttpStatusCode.Forbidden, response.StatusCode);
    }

    //editor mag aanmaken: 201
    [Fact]
    public async Task PostBlogpost_AlsEditor_Geeft201()
    {
        //arrange
        var client = await LoginAlsAsync("blogEditor1@test.nl", Roles.Editor);
        var nieuwBlogpost = new { titel = "Test", inhoud = "Tekst", publicatiedatum = DateTime.UtcNow };

        //act
        var response = await client.PostAsJsonAsync("/blogposts", nieuwBlogpost);

        //assert
        Assert.Equal(HttpStatusCode.Created, response.StatusCode);
    }

    //editor wijzigt een blogpost: 200, en de nieuwe titel staat daarna in de database
    [Fact]
    public async Task PutBlogpost_AlsEditor_Geeft200EnWijzigtData()
    {
        //arrange
        var client = await LoginAlsAsync("blogEditor2@test.nl", Roles.Editor);
        var id = await MaakBlogpostAsync(client);
        var wijziging = new { titel = "Gewijzigd", inhoud = "Nieuwe tekst", publicatiedatum = DateTime.UtcNow };

        //act
        var response = await client.PutAsJsonAsync($"/blogposts/{id}", wijziging);

        //assert: statuscode, en daarna het effect op de data
        Assert.Equal(HttpStatusCode.OK, response.StatusCode);

        var opgehaald = await client.GetFromJsonAsync<JsonElement>($"/blogposts/{id}");
        Assert.Equal("Gewijzigd", opgehaald.GetProperty("titel").GetString());
    }

    //editor verwijdert een blogpost: 204, en daarna geeft GET 404
    [Fact]
    public async Task DeleteBlogpost_AlsEditor_Geeft204EnVerwijdertData()
    {
        //arrange
        var client = await LoginAlsAsync("blogEditor3@test.nl", Roles.Editor);
        var id = await MaakBlogpostAsync(client);

        //act
        var response = await client.DeleteAsync($"/blogposts/{id}");

        //assert: statuscode, en daarna een GET die 404 geeft
        Assert.Equal(HttpStatusCode.NoContent, response.StatusCode);

        var opgehaald = await client.GetAsync($"/blogposts/{id}");
        Assert.Equal(HttpStatusCode.NotFound, opgehaald.StatusCode);
    }

    //bestaand id: 200
    [Fact]
    public async Task GetBlogpostById_BestaandId_Geeft200()
    {
        //arrange: een blogpost aanmaken als Editor
        var client = await LoginAlsAsync("blogGetEditor1@test.nl", Roles.Editor);
        var id = await MaakBlogpostAsync(client);

        //act
        var response = await client.GetAsync($"/blogposts/{id}");

        //assert
        Assert.Equal(HttpStatusCode.OK, response.StatusCode);
    }
}