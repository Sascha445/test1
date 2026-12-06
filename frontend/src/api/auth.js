// Registreert een nieuwe gebruiker. De API geeft die altijd de rol Gast.
export async function register(email, password) {
    const response = await fetch('/api/auth/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
    });

    // 400 betekent bijvoorbeeld dat het e-mailadres al bestaat of het wachtwoord niet voldoet
    if (!response.ok) {
        const fouten = await response.json();
        throw new Error(fouten.map((f) => f.description).join(' '));
    }

    return response.json();
}

// Logt in. Bij succes zet de API het cookie; de browser bewaart en stuurt het zelf mee.
export async function login(email, password) {
    const response = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
    });

    if (response.status === 401) {
        throw new Error('E-mailadres of wachtwoord klopt niet.');
    }

    if (!response.ok) {
        throw new Error(`Inloggen mislukt (status ${response.status})`);
    }
}

// Haalt de ingelogde gebruiker op. Geeft null terug als niemand is ingelogd (401).
export async function getMe() {
    const response = await fetch('/api/auth/me');

    if (response.status === 401) {
        return null;
    }

    if (!response.ok) {
        throw new Error(`Aanmeldstatus kon niet worden opgehaald (status ${response.status})`);
    }

    return response.json();
}

// Logt uit. De API verwijdert het cookie.
export async function logout() {
    const response = await fetch('/api/auth/logout', { method: 'POST' });

    if (!response.ok) {
        throw new Error(`Uitloggen mislukt (status ${response.status})`);
    }
}