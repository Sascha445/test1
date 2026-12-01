using Microsoft.AspNetCore.Hosting;
using Microsoft.AspNetCore.Mvc.Testing;
using Microsoft.EntityFrameworkCore;
using Microsoft.Extensions.DependencyInjection;
using Opdracht3WPFW.Data;

namespace Opdracht3WPFW.Tests;

//start de echte API, maar met een eigen InMemory-database voor de tests
public class CustomWebApplicationFactory : WebApplicationFactory<Program>
{
	protected override void ConfigureWebHost(IWebHostBuilder builder)
	{
		//omgeving "Testing": Program.cs registreert dan geen SQL Server
		builder.UseEnvironment("Testing");

		builder.ConfigureServices(services =>
		{
			//eigen InMemory-database, los van je echte database
			services.AddDbContext<AppDbContext>(options =>
				options.UseInMemoryDatabase("TestDb"));
		});
	}
}