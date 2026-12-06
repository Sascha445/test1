import { Routes, Route, Link } from 'react-router-dom';
import ProjectenLijst from './components/ProjectenLijst';

export default function App() {
    return (
        <>
            <nav>
                <Link to="/projecten">Projecten</Link>
            </nav>

            <Routes>
                <Route path="/projecten" element={<ProjectenLijst />} />

                {/* Elke onbekende URL krijgt deze melding */}
                <Route path="*" element={<p>Deze pagina bestaat niet.</p>} />
            </Routes>
        </>
    );
}