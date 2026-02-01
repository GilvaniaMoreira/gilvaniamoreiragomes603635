import { Routes, Route } from 'react-router-dom';
import { PetsListPage } from './pages/PetsListPage';
import { PetDetailsPage } from './pages/PetDetailsPage';
import { PetSavePage } from './pages/PetSavePage';

export default function PetsModule() {
    return (
        <Routes>
            <Route path="/" element={<PetsListPage />} />
            <Route path="/new" element={<PetSavePage />} />
            <Route path="/:id" element={<PetDetailsPage />} />
            <Route path="/:id/edit" element={<PetSavePage />} />
        </Routes>
    );
}
