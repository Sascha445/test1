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