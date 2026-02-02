import { Routes, Route } from "react-router-dom"
import { TutorsListPage } from "./pages/TutorsListPage"
import { TutorSavePage } from "./pages/TutorSavePage"
import { TutorDetailsPage } from "./pages/TutorDetailsPage"

export default function TutorsModule() {
    return (
        <Routes>
            <Route path="/" element={<TutorsListPage />} />
            <Route path="/new" element={<TutorSavePage />} />
            <Route path="/:id" element={<TutorDetailsPage />} />
            <Route path="/:id/edit" element={<TutorSavePage />} />
        </Routes>
    )
}
