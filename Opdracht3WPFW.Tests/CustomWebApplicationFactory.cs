using Microsoft.AspNetCore.Hosting;
using Microsoft.AspNetCore.Mvc.Testing;
using Microsoft.EntityFrameworkCore;
using Microsoft.Extensions.DependencyInjection;
using Opdracht3WPFW.Data;

namespace Opdracht3WPFW.Tests;

//start de echte API, maar met een eigen InMemory-database voor de tests
public class CustomWebApplicationFactory : WebApplicationFactory<Program>
{
    //unieke naam per factory, zodat testklassen die parallel draaien elkaars database niet delen
    private readonly string _dbNaam = Guid.NewGuid().ToString();

    protected override void ConfigureWebHost(IWebHostBuilder builder)
    {
        //omgeving "Testing": Program.cs registreert dan geen SQL Server
        builder.UseEnvironment("Testing");

        builder.ConfigureServices(services =>
        {
            //eigen InMemory-database, los van de echte database en van andere factories
            services.AddDbContext<AppDbContext>(options =>
                options.UseInMemoryDatabase(_dbNaam));
        });
    }
}