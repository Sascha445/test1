import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { getBlogposts } from '../api/blogposts';
import BlogpostForm from './BlogpostForm';
import useKanSchrijven from '../api/useKanSchrijven';

export default function BlogpostsLijst() {
    const [blogposts, setBlogposts] = useState([]);
    const [laden, setLaden] = useState(true);
    const [fout, setFout] = useState('');
    const kanSchrijven = useKanSchrijven();

    // Haalt de lijst op. Ook aangeroepen na het aanmaken van een nieuwe blogpost.
    function laadBlogposts() {
        setLaden(true);
        getBlogposts()
            .then((data) => setBlogposts(data))
            .catch((err) => setFout(err.message))
            .finally(() => setLaden(false));
    }

    useEffect(() => {
        laadBlogposts();
    }, []);

    if (laden) return <p>Blogposts worden geladen...</p>;
    if (fout) return <p role="alert">Fout: {fout}</p>;

    return (
        <>
            {kanSchrijven && <BlogpostForm onOpgeslagen={laadBlogposts} />}

            {blogposts.length === 0 ? (
                <p>Er zijn nog geen blogposts.</p>
            ) : (
                <ul>
                    {blogposts.map((b) => (
                        <li key={b.id}>
                            <Link to={`/blogposts/${b.id}`}>{b.titel}</Link>
                        </li>
                    ))}
                </ul>
            )}
        </>
    );
}