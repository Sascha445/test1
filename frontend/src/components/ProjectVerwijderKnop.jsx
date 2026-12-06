import { useState } from 'react';
import { deleteProject } from '../api/projecten';

// Toont een verwijderknop. Eerst een bevestiging, daarna pas de DELETE-aanroep.
export default function ProjectVerwijderKnop({ id, onVerwijderd }) {
    const [bevestigen, setBevestigen] = useState(false);
    const [fout, setFout] = useState('');
    const [bezig, setBezig] = useState(false);

    async function handleVerwijderen() {
        setFout('');
        setBezig(true);
        try {
            await deleteProject(id);
            if (onVerwijderd) onVerwijderd();
        } catch (err) {
            setFout(err.message);
            setBezig(false);
        }
    }

    if (!bevestigen) {
        return <button onClick={() => setBevestigen(true)}>Verwijderen</button>;
    }

    return (
        <div role="alertdialog" aria-label="Bevestig verwijderen">
            <p>Weet je zeker dat je dit project wilt verwijderen?</p>
            <button onClick={handleVerwijderen} disabled={bezig}>
                {bezig ? 'Bezig...' : 'Ja, verwijderen'}
            </button>
            <button onClick={() => setBevestigen(false)} disabled={bezig}>
                Annuleren
            </button>
            {fout && <p role="alert">{fout}</p>}
        </div>
    );
}