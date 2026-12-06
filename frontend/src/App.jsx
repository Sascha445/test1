import { Routes, Route, Link } from 'react-router-dom';
import ProjectenLijst from './components/ProjectenLijst';
import ProjectDetail from './components/ProjectDetail';
import BlogpostsLijst from './components/BlogpostsLijst';
import BlogpostDetail from './components/BlogpostDetail';

import Inloggen from './components/Inloggen';

export default function App() {
    return (
        <>
            <nav>
                <Link to="/projecten">Projecten</Link> | <Link to="/blogposts">Blogposts</Link>
            </nav>

            <Inloggen onIngelogd={() => alert('Ingelogd')} />

            <Routes>
                <Route path="/projecten" element={<ProjectenLijst />} />
                <Route path="/projecten/:id" element={<ProjectDetail />} />
                <Route path="/blogposts" element={<BlogpostsLijst />} />
                <Route path="/blogposts/:id" element={<BlogpostDetail />} />
                <Route path="*" element={<p>Deze pagina bestaat niet.</p>} />
            </Routes>
        </>
    );
}