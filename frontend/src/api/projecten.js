// Haalt alle projecten op via de Vite-proxy (/api wordt doorgestuurd naar de backend)
export async function getProjecten() {
    const response = await fetch('/api/projecten');

    // Bij een fout (bijv. 500) gooien we een error, zodat de component die kan tonen
    if (!response.ok) {
        throw new Error(`Projecten konden niet worden geladen (status ${response.status})`);
    }

    return response.json();
}

// Haalt één project op via het id uit de URL
export async function getProjectById(id) {
    const response = await fetch(`/api/projecten/${id}`);

    // 404 betekent dat het id niet bestaat; die melding tonen we apart in de component
    if (response.status === 404) {
        return null;
    }

    if (!response.ok) {
        throw new Error(`Project kon niet worden geladen (status ${response.status})`);
    }

    return response.json();
}

// Maakt een nieuw project aan. Alleen Editor of Admin mag dit; anders 401 of 403.
export async function createProject(data) {
    const response = await fetch('/api/projecten', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
    });
    if (!response.ok) throw new Error(`Opslaan mislukt (status ${response.status})`);
    return response.json();
}

// Wijzigt een bestaand project
export async function updateProject(id, data) {
    const response = await fetch(`/api/projecten/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
    });
    if (!response.ok) throw new Error(`Wijzigen mislukt (status ${response.status})`);
    return response.json();
}

// Verwijdert een project
export async function deleteProject(id) {
    const response = await fetch(`/api/projecten/${id}`, { method: 'DELETE' });
    if (!response.ok) throw new Error(`Verwijderen mislukt (status ${response.status})`);
}