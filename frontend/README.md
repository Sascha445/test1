# Opdracht 5: React-frontend

Sascha Hartman, 25016873

## Starten

Start eerst de API, in de map `Opdracht3WPFW`:

```
dotnet run
```

Start daarna de frontend, in de map `frontend`:

```
npm install
npm run dev
```

Open `http://localhost:5173`.

## Hoe het werkt

React vraagt gegevens op via `/api/...`. De Vite-proxy in `vite.config.js` stuurt dat door naar de API op `localhost:5281`.

Editor en Admin worden handmatig toegekend met `scripts/rol-toekennen.sql`. Log daarna opnieuw in.

## Build en tests

```
npm run build
```

In de map `Opdracht3WPFW`:

```
dotnet test
```

## Vóór deployment

- Cookies: `SameSite` en `Secure` instellen.
- CSRF: antiforgery-tokens overwegen.