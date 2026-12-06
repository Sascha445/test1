import { useState } from 'react';
import { createProject } from '../api/projecten';

export default function ProjectForm({ onOpgeslagen }) {
    const [titel, setTitel] = useState('');
    const [beschrijving, setBeschrijving] = useState('');
    const [categorie, setCategorie] = useState('');
    const [gitHubUrl, setGitHubUrl] = useState('');
    const [fout, setFout] = useState('');
    const [bezig, setBezig] = useState(false);

    async function handleSubmit(e) {
        e.preventDefault();
        setFout('');

        // Titel is verplicht. De API valideert dat niet, dus we doen het hier ook.
        if (!titel.trim()) {
            setFout('Titel is verplicht.');
            return;
        }

        setBezig(true);
        try {
            await createProject({
                titel,
                beschrijving,
                categorie,
                gitHubUrl,
                datum: new Date().toISOString(),
            });
            setTitel('');
            setBeschrijving('');
            setCategorie('');
            setGitHubUrl('');
            if (onOpgeslagen) onOpgeslagen();
        } catch (err) {
            setFout(err.message);
        } finally {
            setBezig(false);
        }
    }

    return (
        <form onSubmit={handleSubmit}>
            <h2>Nieuw project</h2>

            <label htmlFor="p-titel">Titel</label>
            <input id="p-titel" value={titel} onChange={(e) => setTitel(e.target.value)} />

            <label htmlFor="p-beschrijving">Beschrijving</label>
            <textarea id="p-beschrijving" value={beschrijving} onChange={(e) => setBeschrijving(e.target.value)} />

            <label htmlFor="p-categorie">Categorie</label>
            <input id="p-categorie" value={categorie} onChange={(e) => setCategorie(e.target.value)} />

            <label htmlFor="p-github">GitHub-URL</label>
            <input id="p-github" type="url" value={gitHubUrl} onChange={(e) => setGitHubUrl(e.target.value)} />

            <button type="submit" disabled={bezig}>
                {bezig ? 'Bezig...' : 'Opslaan'}
            </button>

            {fout && <p role="alert">{fout}</p>}
        </form>
    );
}