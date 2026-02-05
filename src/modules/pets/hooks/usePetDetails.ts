import { useQuery } from '@tanstack/react-query';
import { petService } from '@/modules/pets/services/pet.service';
import type { PetResponseCompletoDto } from '../types/pet.types';

export function usePetDetails(id: number) {
    const { data: pet, isLoading, error, refetch } = useQuery<PetResponseCompletoDto>({
        queryKey: ['pets', id],
        queryFn: () => petService.getById(id),
        enabled: !!id,
        retry: 1
    });

    return {
        pet,
        isLoading,
        error,
        refetch
    };
}
