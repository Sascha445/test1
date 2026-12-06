import { fouttekst } from './fouten';

// Haalt alle blogposts op via de Vite-proxy
export async function getBlogposts() {
    const response = await fetch('/api/blogposts');

    if (!response.ok) {
        throw new Error(`Blogposts konden niet worden geladen (status ${response.status})`);
    }

    return response.json();
}

// Haalt één blogpost op via het id. Geeft null terug bij 404 (onbekend id).
export async function getBlogpostById(id) {
    const response = await fetch(`/api/blogposts/${id}`);

    if (response.status === 404) {
        return null;
    }

    if (!response.ok) {
        throw new Error(`Blogpost kon niet worden geladen (status ${response.status})`);
    }

    return response.json();
}

// Maakt een nieuwe blogpost aan. Alleen Editor of Admin mag dit.
export async function createBlogpost(data) {
    const response = await fetch('/api/blogposts', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
    });
    if (!response.ok) throw new Error(`Opslaan mislukt (status ${response.status})`);
    return response.json();
}

// Wijzigt een bestaande blogpost
export async function updateBlogpost(id, data) {
    const response = await fetch(`/api/blogposts/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
    });
    if (!response.ok) throw new Error(`Wijzigen mislukt (status ${response.status})`);
    return response.json();
}

// Verwijdert een blogpost
export async function deleteBlogpost(id) {
    const response = await fetch(`/api/blogposts/${id}`, { method: 'DELETE' });
    if (!response.ok) throw new Error(`Verwijderen mislukt (status ${response.status})`);
}