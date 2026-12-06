import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { getBlogposts } from '../api/blogposts';
import BlogpostForm from './BlogpostForm';

export default function BlogpostsLijst() {
    // state: de lijst, of er geladen wordt, en een eventuele foutmelding
    const [blogposts, setBlogposts] = useState([]);
    const [laden, setLaden] = useState(true);
    const [fout, setFout] = useState('');

    // useEffect met lege [] draait één keer, bij het tonen van de pagina
    useEffect(() => {
        getBlogposts()
            .then((data) => setBlogposts(data))
            .catch((err) => setFout(err.message))
            .finally(() => setLaden(false));
    }, []);

    if (laden) return <p>Blogposts worden geladen...</p>;
    if (fout) return <p role="alert">Fout: {fout}</p>;
    if (blogposts.length === 0) return <p>Er zijn nog geen blogposts.</p>;

    return (
        <ul>
            {blogposts.map((b) => (
                <li key={b.id}>
                    <Link to={`/blogposts/${b.id}`}>{b.titel}</Link>
                </li>
            ))}
        </ul>
    );
}