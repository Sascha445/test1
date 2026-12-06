import { useState } from 'react';
import { register } from '../api/auth';

export default function Registreren({ onGeregistreerd }) {
    const [email, setEmail] = useState('');
    const [wachtwoord, setWachtwoord] = useState('');
    const [fout, setFout] = useState('');
    const [succes, setSucces] = useState('');
    const [bezig, setBezig] = useState(false);

    async function handleSubmit(e) {
        e.preventDefault();
        setFout('');
        setSucces('');
        setBezig(true);

        try {
            await register(email, wachtwoord);
            setSucces('Account aangemaakt. Je kunt nu inloggen.');
            if (onGeregistreerd) onGeregistreerd();
        } catch (err) {
            setFout(err.message);
        } finally {
            setBezig(false);
        }
    }

    return (
        <form onSubmit={handleSubmit}>
            <h2>Registreren</h2>

            <label htmlFor="reg-email">E-mailadres</label>
            <input
                id="reg-email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
            />

            <label htmlFor="reg-wachtwoord">Wachtwoord</label>
            <input
                id="reg-wachtwoord"
                type="password"
                value={wachtwoord}
                onChange={(e) => setWachtwoord(e.target.value)}
                required
            />

            <button type="submit" disabled={bezig}>
                {bezig ? 'Bezig...' : 'Registreren'}
            </button>

            {fout && <p role="alert">{fout}</p>}
            {succes && <p role="status">{succes}</p>}
        </form>
    );
}