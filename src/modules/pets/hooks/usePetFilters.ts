import { useState } from 'react';

export interface PetFiltersState {
    nome: string;
    raca: string;
}

export function usePetFilters() {
    const [filters, setFilters] = useState<PetFiltersState>({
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
