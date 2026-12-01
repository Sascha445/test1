using Microsoft.AspNetCore.Identity;
using Microsoft.AspNetCore.Identity.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore;
using Opdracht3WPFW.Models;

namespace Opdracht3WPFW.Data;

//krijgt van IdentityDbContext zodat de identity tabellen in het model komen
public class AppDbContext : IdentityDbContext<IdentityUser>
{
    public AppDbContext(DbContextOptions<AppDbContext> options)
        : base(options)
    {
    }

    public DbSet<Project> Projects { get; set; } = null!;
    public DbSet<Blogpost> Blogposts { get; set; } = null!;

    protected override void OnModelCreating(ModelBuilder modelBuilder)
    {
        //verplicht, moet voor identity tabellen
        base.OnModelCreating(modelBuilder);
    }
}