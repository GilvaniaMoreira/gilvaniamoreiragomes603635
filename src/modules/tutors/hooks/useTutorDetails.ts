import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { tutorFacade } from '@/core/facade/tutor.facade';
import { TutorResponseComPetsDto } from '../types/tutor.types';
import { useNavigate } from 'react-router-dom';
import { toast } from 'sonner';

export function useTutorDetails(id: number) {
    const queryClient = useQueryClient();
    const navigate = useNavigate();

    const { data: tutor, isLoading, error, refetch } = useQuery<TutorResponseComPetsDto>({
        queryKey: ['tutors', id],
        queryFn: () => tutorFacade.getById(id),
        enabled: !!id,
        retry: 1
    });

    const deleteMutation = useMutation({
        mutationFn: () => tutorFacade.delete(id),
        onSuccess: () => {
            toast.success('Tutor excluído com sucesso!');
            queryClient.invalidateQueries({ queryKey: ['tutors'] });
            navigate('/tutors');
        },
        onError: () => {
            toast.error('Erro ao excluir o tutor. Tente novamente.');
        }
    });

    const unlinkPetMutation = useMutation({
        mutationFn: ({ petId }: { petId: number }) => tutorFacade.unlinkPet(id, petId),
        onSuccess: () => {
            toast.success('Pet desvinculado com sucesso!');
            queryClient.invalidateQueries({ queryKey: ['tutors', id] });
            // Also invalidate pets list as they might status change if showed there
            queryClient.invalidateQueries({ queryKey: ['pets'] });
        },
        onError: () => {
            toast.error('Erro ao desvincular pet.');
        }
    });

    return {
        tutor,
        isLoading,
        error,
        deleteTutor: deleteMutation.mutateAsync,
        isDeleting: deleteMutation.isPending,
        unlinkPet: unlinkPetMutation.mutateAsync,
        isUnlinking: unlinkPetMutation.isPending,
        refetch
    };
}
