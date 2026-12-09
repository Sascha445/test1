# Opdracht 6 WPFW

Sascha Hartman, 25016873

Live: https://web.lemonbay-60669c80.swedencentral.azurecontainerapps.io/

## Lokaal starten

Vanuit de hoofdmap (`test1`):

```
docker compose up --build
```

Open daarna `http://localhost:8080`.

De database staat in een volume (`sqldata`). Gebruik bij het stoppen `docker compose down`, niet `down -v`, anders is je data weg.

## Configuratie

Het wachtwoord van de database staat in een `.env`-bestand in de hoofdmap:

```
SA_PASSWORD=jouw_wachtwoord
```

Het `.env`-bestand staat in `.gitignore`. Zie `.env.example` voor het voorbeeld.

## Gebruikers en rollen

- Bij registratie krijgt een gebruiker de rol Gast (`POST /auth/register`).
- Editor en Admin worden handmatig toegekend met `scripts/rol-toekennen.sql`. Vul het e-mailadres en de rol in en voer het uit.
- Log daarna opnieuw in, anders geldt de nieuwe rol nog niet.

## Publiceren

Bij elke push draait `.github/workflows/ci.yml`:

1. De backendtests en de React-build (`verify`).
2. De images bouwen en naar ghcr.io pushen (`images`).
3. Op `main`: Azure bijwerken (`deploy`).

## Voor tests

Vanuit de map `Opdracht3WPFW`:

```
dotnet test
```