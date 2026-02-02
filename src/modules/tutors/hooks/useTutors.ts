import { useInfiniteQuery } from '@tanstack/react-query';
import { tutorFacade } from '@/core/facade/tutor.facade';

interface UseTutorsParams {
    nome?: string;
    size?: number;
}

export function useTutors(params: UseTutorsParams = {}) {
    return useInfiniteQuery({
        queryKey: ['tutors', params],
        queryFn: async ({ pageParam = 0 }) => {
            return tutorFacade.getAll({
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
