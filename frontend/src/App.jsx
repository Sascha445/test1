import { Routes, Route, Link } from 'react-router-dom';
import ProjectenLijst from './components/ProjectenLijst';
import ProjectDetail from './components/ProjectDetail';
import BlogpostsLijst from './components/BlogpostsLijst';
import BlogpostDetail from './components/BlogpostDetail';
import Aanmeldstatus from './components/Aanmeldstatus';

import ProjectForm from './components/ProjectForm';

export default function App() {
    return (
        <>
            <nav>
                <Link to="/projecten">Projecten</Link> | <Link to="/blogposts">Blogposts</Link>
            </nav>

            <Aanmeldstatus />

            <ProjectForm onOpgeslagen={() => window.location.reload()} />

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