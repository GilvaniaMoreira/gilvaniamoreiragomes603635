import { useInfiniteQuery } from '@tanstack/react-query';
import { tutorService } from '@/modules/tutors/services/tutor.service';

interface UseTutorsParams {
    nome?: string;
    size?: number;
}

export function useTutors(params: UseTutorsParams = {}) {
    return useInfiniteQuery({
        queryKey: ['tutors', params],
        queryFn: async ({ pageParam = 0 }) => {
            return tutorService.getAll({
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
