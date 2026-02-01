import { Routes, Route } from 'react-router-dom';
import { PetsListPage } from './pages/PetsListPage';

export default function PetsModule() {
    return (
        <Routes>
            <Route path="/" element={<PetsListPage />} />
            {/* Future routes: /new, /:id, etc */}
        </Routes>
    );
}
