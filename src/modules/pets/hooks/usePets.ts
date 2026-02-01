import { useInfiniteQuery } from '@tanstack/react-query';
import { petFacade } from '@/core/facade/pet.facade';

interface UsePetsParams {
    nome?: string;
    raca?: string;
    size?: number;
}

export function usePets(params: UsePetsParams = {}) {
    return useInfiniteQuery({
        queryKey: ['pets', params],
        queryFn: async ({ pageParam = 0 }) => {
            return petFacade.getAll({
                ...params,
                page: pageParam,
                size: params.size || 10
            });
        },
        initialPageParam: 0,
        getNextPageParam: (lastPage) => {
            // If current page is less than total pages - 1, return next page index
            if (lastPage.page < lastPage.pageCount - 1) {
                return lastPage.page + 1;
            }
            return undefined;
        },
    });
}
