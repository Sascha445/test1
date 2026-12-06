import { useState } from 'react';
import { updateProject } from '../api/projecten';

// Toont een formulier met de huidige waarden van het project. Na opslaan roept het onOpgeslagen aan.
export default function ProjectBewerkForm({ project, onOpgeslagen }) {
    const [titel, setTitel] = useState(project.titel);
    const [beschrijving, setBeschrijving] = useState(project.beschrijving);
    const [categorie, setCategorie] = useState(project.categorie);
    const [gitHubUrl, setGitHubUrl] = useState(project.gitHubUrl);
    const [fout, setFout] = useState('');
    const [bezig, setBezig] = useState(false);

    async function handleSubmit(e) {
        e.preventDefault();
        setFout('');

        if (!titel.trim()) {
            setFout('Titel is verplicht.');
            return;
        }

        setBezig(true);
        try {
            await updateProject(project.id, {
                titel,
                beschrijving,
                categorie,
                gitHubUrl,
                datum: project.datum,
            });
            if (onOpgeslagen) onOpgeslagen();
        } catch (err) {
            setFout(err.message);
        } finally {
            setBezig(false);
        }
    }

    return (
        <form onSubmit={handleSubmit}>
            <h2>Project bewerken</h2>

            <label htmlFor="b-titel">Titel</label>
            <input id="b-titel" value={titel} onChange={(e) => setTitel(e.target.value)} />

            <label htmlFor="b-beschrijving">Beschrijving</label>
            <textarea id="b-beschrijving" value={beschrijving} onChange={(e) => setBeschrijving(e.target.value)} />

            <label htmlFor="b-categorie">Categorie</label>
            <input id="b-categorie" value={categorie} onChange={(e) => setCategorie(e.target.value)} />

            <label htmlFor="b-github">GitHub-URL</label>
            <input id="b-github" value={gitHubUrl} onChange={(e) => setGitHubUrl(e.target.value)} />

            <button type="submit" disabled={bezig}>
                {bezig ? 'Bezig...' : 'Opslaan'}
            </button>

            {fout && <p role="alert">{fout}</p>}
        </form>
    );
}