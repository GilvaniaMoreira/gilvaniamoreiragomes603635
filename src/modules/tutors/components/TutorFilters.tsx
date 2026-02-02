import { EntityFilters } from "@/shared/components/EntityFilters"
import { TutorFiltersState } from "../hooks/useTutorFilters"
import { useMemo } from "react"

interface TutorFiltersProps {
    filters: TutorFiltersState
    onFiltersChange: (filters: TutorFiltersState) => void
    onClear: () => void
}

export function TutorFilters({ filters, onFiltersChange, onClear }: TutorFiltersProps) {
    const filterOptions = useMemo(() => [
        { label: "Nome", value: "nome" }
    ], [])

    return (
        <EntityFilters
            filters={filters}
            onFiltersChange={onFiltersChange}
            onClear={onClear}
            filterOptions={filterOptions}
            placeholder="Buscar tutor..."
        />
    )
}
