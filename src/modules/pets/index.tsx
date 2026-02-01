import { Routes, Route } from 'react-router-dom';
import { PetsListPage } from './pages/PetsListPage';
import { PetDetailsPage } from './pages/PetDetailsPage';

export default function PetsModule() {
    return (
        <Routes>
            <Route path="/" element={<PetsListPage />} />
            <Route path="/:id" element={<PetDetailsPage />} />
        </Routes>
    );
}
