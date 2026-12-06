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