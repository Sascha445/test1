import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { getBlogpostById } from '../api/blogposts';

export default function BlogpostDetail() {
    // Het id uit de URL, bijvoorbeeld 3 bij /blogposts/3
    const { id } = useParams();

    const [blogpost, setBlogpost] = useState(null);
    const [laden, setLaden] = useState(true);
    const [fout, setFout] = useState('');
    const [bestaat, setBestaat] = useState(true);

    // Opnieuw laden als het id verandert. "actief" negeert antwoorden van eerdere verzoeken.
    useEffect(() => {
        let actief = true;
        setLaden(true);
        setFout('');

        getBlogpostById(id)
            .then((data) => {
                if (!actief) return;
                if (data === null) {
                    setBestaat(false);
                } else {
                    setBestaat(true);
                    setBlogpost(data);
                }
            })
            .catch((err) => {
                if (actief) setFout(err.message);
            })
            .finally(() => {
                if (actief) setLaden(false);
            });

        return () => {
            actief = false;
        };
    }, [id]);

    if (laden) return <p>Blogpost wordt geladen...</p>;
    if (fout) return <p role="alert">Fout: {fout}</p>;
    if (!bestaat) return <p>Deze blogpost bestaat niet.</p>;

    return (
        <article>
            <h1>{blogpost.titel}</h1>
            <p>{blogpost.inhoud}</p>
            <p>Gepubliceerd: {new Date(blogpost.publicatiedatum).toLocaleDateString('nl-NL')}</p>
        </article>
    );
}