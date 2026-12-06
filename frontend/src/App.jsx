import { Routes, Route, Link } from 'react-router-dom';
import ProjectenLijst from './components/ProjectenLijst';
import ProjectDetail from './components/ProjectDetail';
export default function App() {
    return (
        <>
            <nav>
                <Link to="/projecten">Projecten</Link>
            </nav>

            <Routes>
                <Route path="/projecten" element={<ProjectenLijst />} />
                <Route path="/projecten/:id" element={<ProjectDetail />} />

                {/* Elke onbekende URL krijgt deze melding */}
                <Route path="*" element={<p>Deze pagina bestaat niet.</p>} />
            </Routes>
        </>
    );
}