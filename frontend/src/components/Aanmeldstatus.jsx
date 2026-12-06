import { useEffect, useState } from 'react';
import Inloggen from './Inloggen';
import Registreren from './Registreren';
import { getMe, logout } from '../api/auth';

import ProjectForm from './ProjectForm';

import { isSchrijver as heeftSchrijfrechten } from '../api/rollen';

export default function Aanmeldstatus() {
    const [gebruiker, setGebruiker] = useState(null);
    const [laden, setLaden] = useState(true);
    const [fout, setFout] = useState('');
    // Welk formulier zichtbaar is wanneer niemand is ingelogd
    const [toonRegistreren, setToonRegistreren] = useState(false);

    const isSchrijver = gebruiker?.rollen?.some((r) => r === 'Editor' || r === 'Admin');

    const kanSchrijven = heeftSchrijfrechten(gebruiker);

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
        return (
            <div>
                {toonRegistreren ? (
                    <>
                        <Registreren onGeregistreerd={() => setToonRegistreren(false)} />
                        <button onClick={() => setToonRegistreren(false)}>Naar inloggen</button>
                    </>
                ) : (
                    <>
                        <Inloggen onIngelogd={() => getMe().then(setGebruiker)} />
                        <button onClick={() => setToonRegistreren(true)}>Nog geen account? Registreren</button>
                    </>
                )}
            </div>
        );
    }

    return (
        <div>
            <p>Ingelogd als {gebruiker.email}. Rollen: {gebruiker.rollen?.join(', ')}</p>
            <button onClick={handleUitloggen}>Uitloggen</button>

            {/* Alleen Editor en Admin zien het schrijfformulier. De API controleert dit ook. */}
            {isSchrijver && <ProjectForm onOpgeslagen={() => window.location.reload()} />}
        </div>
    );
}