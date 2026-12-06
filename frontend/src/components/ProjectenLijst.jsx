import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { getProjecten } from '../api/projecten';
import ProjectForm from './ProjectForm';
import useKanSchrijven from '../api/useKanSchrijven';

export default function ProjectenLijst() {
    const [projecten, setProjecten] = useState([]);
    const [laden, setLaden] = useState(true);
    const [fout, setFout] = useState('');
    const kanSchrijven = useKanSchrijven();

    useEffect(() => {
        getProjecten()
            .then((data) => setProjecten(data))
            .catch((err) => setFout(err.message))
            .finally(() => setLaden(false));
    }, []);

    if (laden) return <p>Projecten worden geladen...</p>;
    if (fout) return <p role="alert">Fout: {fout}</p>;

    return (
        <>
            {kanSchrijven && <ProjectForm onOpgeslagen={() => window.location.reload()} />}

            {projecten.length === 0 ? (
                <p>Er zijn nog geen projecten.</p>
            ) : (
                <ul>
                    {projecten.map((p) => (
                        <li key={p.id}>
                            <Link to={`/projecten/${p.id}`}>{p.titel}</Link>
                        </li>
                    ))}
                </ul>
            )}
        </>
    );
}