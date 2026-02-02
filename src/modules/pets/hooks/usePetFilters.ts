import { useLocalStorage } from '@/shared/hooks/useLocalStorage';

export interface PetFiltersState {
    nome: string;
    raca: string;
}

export function usePetFilters() {
    const [filters, setFilters] = useLocalStorage<PetFiltersState>('pet-filters', {
        nome: '',
        raca: '',
    });

    const setFilter = (key: keyof PetFiltersState, value: string) => {
        setFilters((prev) => ({ ...prev, [key]: value }));
    };

    const clearFilters = () => {
        setFilters({ nome: '', raca: '' });
    };

    return {
        filters,
        setFilter,
        setFilters, // Expose raw setter or a bulk update method
        clearFilters,
    };
}
