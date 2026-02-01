import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { petFacade } from '@/core/facade/pet.facade';
import type { PetResponseCompletoDto } from '../types/pet.types';
import { useNavigate } from 'react-router-dom';
import { toast } from 'sonner';

export function usePetDetails(id: number) {
    const queryClient = useQueryClient();
    const navigate = useNavigate();

    const { data: pet, isLoading, error, refetch } = useQuery<PetResponseCompletoDto>({
        queryKey: ['pets', id],
        queryFn: () => petFacade.getById(id),
        enabled: !!id,
        retry: 1
    });

    const deleteMutation = useMutation({
        mutationFn: () => petFacade.deletePet(id),
        onSuccess: () => {
            toast.success('Pet excluído com sucesso!');
            queryClient.invalidateQueries({ queryKey: ['pets'] });
            navigate('/pets');
        },
        onError: () => {
            toast.error('Erro ao excluir o pet. Tente novamente.');
        }
    });

    return {
        pet,
        isLoading,
        error,
        deletePet: deleteMutation.mutateAsync,
        isDeleting: deleteMutation.isPending,
        refetch
    };
}
