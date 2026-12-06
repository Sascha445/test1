import { useState } from 'react';
import { createBlogpost, updateBlogpost } from '../api/blogposts';

// Zonder blogpost: nieuw aanmaken. Met blogpost: bewerken (velden vooraf ingevuld).
export default function BlogpostForm({ blogpost, onOpgeslagen }) {
    const bewerken = Boolean(blogpost);

    const [titel, setTitel] = useState(blogpost?.titel ?? '');
    const [inhoud, setInhoud] = useState(blogpost?.inhoud ?? '');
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
            const data = {
                titel,
                inhoud,
                publicatiedatum: bewerken ? blogpost.publicatiedatum : new Date().toISOString(),
            };

            if (bewerken) {
                await updateBlogpost(blogpost.id, data);
            } else {
                await createBlogpost(data);
                setTitel('');
                setInhoud('');
            }

            if (onOpgeslagen) onOpgeslagen();
        } catch (err) {
            setFout(err.message);
        } finally {
            setBezig(false);
        }
    }

    return (
        <form onSubmit={handleSubmit}>
            <h2>{bewerken ? 'Blogpost bewerken' : 'Nieuwe blogpost'}</h2>

            <label htmlFor="bp-titel">Titel</label>
            <input id="bp-titel" value={titel} onChange={(e) => setTitel(e.target.value)} />

            <label htmlFor="bp-inhoud">Inhoud</label>
            <textarea id="bp-inhoud" value={inhoud} onChange={(e) => setInhoud(e.target.value)} />

            <button type="submit" disabled={bezig}>
                {bezig ? 'Bezig...' : 'Opslaan'}
            </button>

            {fout && <p role="alert">{fout}</p>}
        </form>
    );
}