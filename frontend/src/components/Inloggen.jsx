import { useState } from 'react';
import { login } from '../api/auth';

export default function Inloggen({ onIngelogd }) {
    const [email, setEmail] = useState('');
    const [wachtwoord, setWachtwoord] = useState('');
    const [fout, setFout] = useState('');
    const [bezig, setBezig] = useState(false);

    async function handleSubmit(e) {
        // Voorkomt dat de browser de pagina herlaadt (standaard gedrag van een formulier)
        e.preventDefault();
        setFout('');
        setBezig(true);

        try {
            await login(email, wachtwoord);
            // Laat de bovenliggende component weten dat er ingelogd is
            onIngelogd();
        } catch (err) {
            setFout(err.message);
        } finally {
            setBezig(false);
        }
    }

    return (
        <form onSubmit={handleSubmit}>
            <h2>Inloggen</h2>

            <label htmlFor="email">E-mailadres</label>
            <input
                id="email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
            />

            <label htmlFor="wachtwoord">Wachtwoord</label>
            <input
                id="wachtwoord"
                type="password"
                value={wachtwoord}
                onChange={(e) => setWachtwoord(e.target.value)}
                required
            />

            <button type="submit" disabled={bezig}>
                {bezig ? 'Bezig...' : 'Inloggen'}
            </button>

            {fout && <p role="alert">{fout}</p>}
        </form>
    );
}