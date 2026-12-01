using Microsoft.AspNetCore.Hosting;
using Microsoft.AspNetCore.Mvc.Testing;
using Microsoft.EntityFrameworkCore;
using Microsoft.Extensions.DependencyInjection;
using Opdracht3WPFW.Data;
using Xunit;

//testklassen draaien na elkaar, zodat de rollen maar één keer worden aangemaakt
[assembly: CollectionBehavior(DisableTestParallelization = true)]

namespace Opdracht3WPFW.Tests;

public class CustomWebApplicationFactory : WebApplicationFactory<Program>
{
    protected override void ConfigureWebHost(IWebHostBuilder builder)
    {
        //omgeving "Testing": Program.cs registreert dan geen SQL Server
        builder.UseEnvironment("Testing");

        builder.ConfigureServices(services =>
        {
            //InMemory-database, los van de echte database
            services.AddDbContext<AppDbContext>(options =>
                options.UseInMemoryDatabase("TestDb"));
        });
    }
}