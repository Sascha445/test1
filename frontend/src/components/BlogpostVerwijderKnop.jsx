import { useState } from 'react';
import { deleteBlogpost } from '../api/blogposts';

// Eerste klik vraagt om bevestiging, pas daarna gaat de DELETE naar de API
export default function BlogpostVerwijderKnop({ id, onVerwijderd }) {
    const [bevestigen, setBevestigen] = useState(false);
    const [fout, setFout] = useState('');
    const [bezig, setBezig] = useState(false);

    async function handleVerwijderen() {
        setFout('');
        setBezig(true);
        try {
            await deleteBlogpost(id);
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
            <p>Weet je zeker dat je deze blogpost wilt verwijderen?</p>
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