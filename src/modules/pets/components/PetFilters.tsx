import { EntityFilters } from "@/shared/components/EntityFilters"
import { useMemo } from "react"

interface PetFiltersProps {
    filters: { nome: string; raca: string }
    onFiltersChange: (filters: { nome: string; raca: string }) => void
    onClear: () => void
}

export function PetFilters({ filters, onFiltersChange, onClear }: PetFiltersProps) {
    const filterOptions = useMemo(() => [
        { label: 'Nome', value: 'nome' },
        { label: 'Raça', value: 'raca' },
    ], [])

    return (
        <EntityFilters
            filters={filters}
            onFiltersChange={onFiltersChange}
            onClear={onClear}
            filterOptions={filterOptions}
            placeholder="Buscar pet..."
        />
    )
}
