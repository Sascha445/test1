.// Haalt alle projecten op via de Vite-proxy (/api wordt doorgestuurd naar de backend)
export async function getProjecten() {
    const response = await fetch('/api/projecten');

    // Bij een fout (bijv. 500) gooien we een error, zodat de component die kan tonen
    if (!response.ok) {
        throw new Error(`Projecten konden niet worden geladen (status ${response.status})`);
    }

    return response.json();
}