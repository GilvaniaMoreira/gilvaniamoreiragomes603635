import { useQuery } from '@tanstack/react-query';
import { tutorService } from '@/modules/tutors/services/tutor.service';
import { TutorResponseComPetsDto } from '../types/tutor.types';


export function useTutorDetails(id: number) {
    const { data: tutor, isLoading, error, refetch } = useQuery<TutorResponseComPetsDto>({
        queryKey: ['tutors', id],
        queryFn: () => tutorService.getById(id),
        enabled: !!id,
        retry: 1
    });

    return {
        tutor,
        isLoading,
        error,
        refetch
    };
}
