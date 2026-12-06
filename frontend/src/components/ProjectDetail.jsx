import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { getProjectById } from '../api/projecten';
import ProjectVerwijderKnop from './ProjectVerwijderKnop';
import ProjectBewerkForm from './ProjectBewerkForm';

export default function ProjectDetail() {
    // Het id uit de URL, bijvoorbeeld 3 bij /projecten/3
    const { id } = useParams();
    const navigate = useNavigate();

    const [project, setProject] = useState(null);
    const [laden, setLaden] = useState(true);
    const [fout, setFout] = useState('');
    const [bestaat, setBestaat] = useState(true);

    const [bewerken, setBewerken] = useState(false);

    // Opnieuw ophalen zodra het id verandert, zodat het juiste project verschijnt
    useEffect(() => {
        let actief = true;
        setLaden(true);
        setFout('');

        getProjectById(id)
            .then((data) => {
                if (!actief) return;
                if (data === null) {
                    setBestaat(false);
                } else {
                    setBestaat(true);
                    setProject(data);
                }
            })
            .catch((err) => {
                if (actief) setFout(err.message);
            })
            .finally(() => {
                if (actief) setLaden(false);
            });

        // Opruimen: een antwoord van een eerder verzoek negeren
        return () => {
            actief = false;
        };
    }, [id]);

    if (laden) return <p>Project wordt geladen...</p>;
    if (fout) return <p role="alert">Fout: {fout}</p>;
    if (!bestaat) return <p>Dit project bestaat niet.</p>;

    return (
        <article>
            <h1>{project.titel}</h1>
            <p>{project.beschrijving}</p>
            <p>Categorie: {project.categorie}</p>
            <p>Datum: {new Date(project.datum).toLocaleDateString('nl-NL')}</p>
            <p>
                <a href={project.gitHubUrl}>GitHub</a>
            </p>
            {bewerken ? (
                <ProjectBewerkForm
                    project={project}
                    onOpgeslagen={() => {
                        setBewerken(false);
                        // Herlaad de projectgegevens zodat de nieuwe waarden zichtbaar zijn
                        getProjectById(id).then(setProject);
                    }}
                />
            ) : (
                <>
                    <button onClick={() => setBewerken(true)}>Bewerken</button>
                    <ProjectVerwijderKnop id={project.id} onVerwijderd={() => navigate('/projecten')} />
                </>
            )}
        </article>
    );
}