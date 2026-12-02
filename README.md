# Opdracht 4 WPFW

Sascha Hartman, 25016873

## Starten

Vanuit de map `Opdracht3WPFW`:

```
dotnet user-secrets init
dotnet user-secrets set "ConnectionStrings:DefaultConnection" "Server=(localdb)\mssqllocaldb;Database=Opdracht3WPFW;Trusted_Connection=True;TrustServerCertificate=True;"
dotnet ef database update
dotnet run
```

Open daarna `http://localhost:(POORT)/swagger`. De poort staat in de terminal.

## Gebruikers en rollen

- Bij registratie krijgt een gebruiker de rol Gast (`POST /auth/register`).
- Editor en Admin worden handmatig toegekend met `scripts/rol-toekennen.sql` in SSMS. Vul het e-mailadres en de rol in en voer het uit.
- Log daarna opnieuw in (`POST /auth/login`), anders geldt de nieuwe rol nog niet.
- Bij het opstarten worden de rollen Gast, Editor en Admin aangemaakt als ze nog niet bestaan.

## Voor Tests

Vanuit de map `Opdracht3WPFW`:

```
dotnet test
```