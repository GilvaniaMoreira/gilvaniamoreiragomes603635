import { useInfiniteQuery } from '@tanstack/react-query';
import { petService } from '@/modules/pets/services/pet.service';

interface UsePetsParams {
    nome?: string;
    raca?: string;
    size?: number;
}

export function usePets(params: UsePetsParams = {}) {
    return useInfiniteQuery({
        queryKey: ['pets', params],
        queryFn: async ({ pageParam = 0 }) => {
            return petService.getAll({
                ...params,
                page: pageParam,
                size: params.size || 10
            });
        },
        initialPageParam: 0,
        getNextPageParam: (lastPage) => {
            if (lastPage.page < lastPage.pageCount - 1) {
                return lastPage.page + 1;
            }
            return undefined;
        },
    });
}
