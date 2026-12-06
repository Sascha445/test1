import { useEffect, useState } from 'react';
import Inloggen from './Inloggen';
import { getMe, logout } from '../api/auth';

export default function Aanmeldstatus() {
    // null = niemand ingelogd, anders het object van /auth/me
    const [gebruiker, setGebruiker] = useState(null);
    const [laden, setLaden] = useState(true);
    const [fout, setFout] = useState('');

    // Bij het laden van de pagina (ook na verversen) vragen we de API wie er is ingelogd
    useEffect(() => {
        getMe()
            .then((data) => setGebruiker(data))
            .catch((err) => setFout(err.message))
            .finally(() => setLaden(false));
    }, []);

    async function handleUitloggen() {
        try {
            await logout();
            setGebruiker(null);
        } catch (err) {
            setFout(err.message);
        }
    }

    if (laden) return <p>Aanmeldstatus wordt gecontroleerd...</p>;
    if (fout) return <p role="alert">Fout: {fout}</p>;

    if (!gebruiker) {
        return <Inloggen onIngelogd={() => getMe().then(setGebruiker)} />;
    }

    return (
        <div>
            <p>Ingelogd als {gebruiker.email}. Rollen: {gebruiker.rollen?.join(', ')}</p>
            <button onClick={handleUitloggen}>Uitloggen</button>
        </div>
    );
}