using Microsoft.EntityFrameworkCore;
using Opdracht3WPFW.Data;
using Opdracht3WPFW.Endpoints;
using Opdracht3WPFW.Services;

using Microsoft.AspNetCore.Identity;
using Opdracht3WPFW.Auth;

var builder = WebApplication.CreateBuilder(args);

//bij tests wordt SQL Server niet geregistreerd, zodat de test zijn eigen database gebruikt
if (!builder.Environment.IsEnvironment("Testing"))
{
    builder.Services.AddDbContext<AppDbContext>(options =>
        options.UseSqlServer(builder.Configuration.GetConnectionString("DefaultConnection")));
}

builder.Services.AddIdentity<IdentityUser, IdentityRole>()
    .AddEntityFrameworkStores<AppDbContext>();

//zet de cookie-redirects om naar statuscodes zodat de API 401/403 stuurt
builder.Services.ConfigureApplicationCookie(options =>
{
    //anoniem > 401
    options.Events.OnRedirectToLogin = context =>
    {
        context.Response.StatusCode = StatusCodes.Status401Unauthorized;
        return Task.CompletedTask;
    };

    //ingelogd maar zonder de juiste rol > 403
    options.Events.OnRedirectToAccessDenied = context =>
    {
        context.Response.StatusCode = StatusCodes.Status403Forbidden;
        return Task.CompletedTask;
    };
});

//registreert de autorisatieservices
builder.Services.AddAuthorization();

//policy: alleen ingelogde gebruikers met rol Editor of Admin mogen schrijven
builder.Services.AddAuthorizationBuilder()
    .AddPolicy("EditorOrAdmin", policy => policy.RequireRole(Roles.Editor, Roles.Admin));


builder.Services.AddScoped<ProjectService>();
builder.Services.AddScoped<BlogpostService>();

builder.Services.AddEndpointsApiExplorer();
builder.Services.AddSwaggerGen();

var app = builder.Build();

// Past migraties toe bij het opstarten, behalve in de testomgeving
if (!app.Environment.IsEnvironment("Testing"))
{
    using (var scope = app.Services.CreateScope())
    {
        var db = scope.ServiceProvider.GetRequiredService<AppDbContext>();
        await db.Database.MigrateAsync();
    }
}

//maak rollen als die er nog niet zijn (scoped zodat ze niet blijven hangen maar wel bij elkaar blijven)
using (var scope = app.Services.CreateScope())
{
    var roleManager = scope.ServiceProvider.GetRequiredService<RoleManager<IdentityRole>>();

    foreach (var role in new[] { Roles.Gast, Roles.Editor, Roles.Admin })
    {
        if (!await roleManager.RoleExistsAsync(role))
            await roleManager.CreateAsync(new IdentityRole(role));
    }
}

app.UseSwagger();
app.UseSwaggerUI();

//leest cookie en zet de gebruiker op het request. volgorde: authenticatie > autorisatie is belanngrijk.
app.UseAuthentication();
app.UseAuthorization();

app.MapProjectEndpoints();
app.MapBlogpostEndpoints();
app.MapAuthEndpoints();

app.Run();

//maakt de Program-klasse zichtbaar voor het testproject
public partial class Program { }