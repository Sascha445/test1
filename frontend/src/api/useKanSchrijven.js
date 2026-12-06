import { useEffect, useState } from 'react';
import { getMe } from './auth';
import { isSchrijver } from './rollen';

// Geeft true als de ingelogde gebruiker Editor of Admin is. Haalt de status zelf op.
export default function useKanSchrijven() {
    const [kan, setKan] = useState(false);

    useEffect(() => {
        getMe()
            .then((gebruiker) => setKan(isSchrijver(gebruiker)))
            .catch(() => setKan(false));
    }, []);

    return kan;
}