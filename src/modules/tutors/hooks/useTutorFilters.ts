import { useLocalStorage } from "@/shared/hooks/useLocalStorage"

export interface TutorFiltersState {
    nome: string
    [key: string]: string
}

export function useTutorFilters() {
    const [filters, setFilters] = useLocalStorage<TutorFiltersState>('tutor-filters', {
        nome: ''
    })

    const setFilter = (key: keyof TutorFiltersState, value: string) => {
        setFilters(prev => ({ ...prev, [key]: value }))
    }

    const clearFilters = () => {
        setFilters({ nome: '' })
    }

    return {
        filters,
        setFilter,
        setFilters,
        clearFilters
    }
}
