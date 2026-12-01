using System.Net;
using Xunit;

namespace Opdracht3WPFW.Tests;

public class ProjectTests : IClassFixture<CustomWebApplicationFactory>
{
    private readonly CustomWebApplicationFactory _factory;

    public ProjectTests(CustomWebApplicationFactory factory)
    {
        _factory = factory;
    }

    [Fact]
    public async Task GetProjecten_Anoniem_Geeft200()
    {
        //arrange: een HTTP-client van de test-app
        var client = _factory.CreateClient();

        //act: publieke GET-route aanroepen
        var response = await client.GetAsync("/projecten");

        //assert: GET is publiek, dus 200
        Assert.Equal(HttpStatusCode.OK, response.StatusCode);
    }
}