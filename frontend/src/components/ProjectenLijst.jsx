import { useEffect, useState } from 'react';
import { getProjecten } from '../api/projecten';

export default function ProjectenLijst() {
    // state: de data, de laadstatus en eventuele foutmelding
    const [projecten, setProjecten] = useState([]);
    const [laden, setLaden] = useState(true);
    const [fout, setFout] = useState('');

    // useEffect: haalt de data op zodra de component verschijnt
    useEffect(() => {
        getProjecten()
            .then((data) => setProjecten(data))
            .catch((err) => setFout(err.message))
            .finally(() => setLaden(false));
    }, []);

    if (laden) return <p>Projecten worden geladen...</p>;
    if (fout) return <p role="alert">Fout: {fout}</p>;
    if (projecten.length === 0) return <p>Er zijn nog geen projecten.</p>;

    return (
        <ul>
            {projecten.map((p) => (
                <li key={p.id}>{p.titel}</li>
            ))}
        </ul>
    );
}