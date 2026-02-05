import { useMutation, useQueryClient } from '@tanstack/react-query';
import { petService } from '@/modules/pets/services/pet.service';
import { PetRequestDto, PetResponseDto } from '../types/pet.types';
import { toast } from 'sonner';

export function usePetMutations() {
    const queryClient = useQueryClient();

    const createMutation = useMutation<PetResponseDto, Error, PetRequestDto>({
        mutationFn: (data: PetRequestDto) => petService.create(data),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['pets'] });
            toast.success('Pet criado com sucesso!');
        },
        onError: (error) => {
            console.error('Error creating pet:', error);
            toast.error('Erro ao criar pet. Tente novamente.');
            throw error;
        }
    });

    const updateMutation = useMutation<PetResponseDto, Error, { id: number; data: PetRequestDto }>({
        mutationFn: ({ id, data }: { id: number; data: PetRequestDto }) => petService.update(id, data),
        onSuccess: (_, variables) => {
            queryClient.invalidateQueries({ queryKey: ['pets'] });
            queryClient.invalidateQueries({ queryKey: ['pets', variables.id] });
            toast.success('Pet atualizado com sucesso!');
        },
        onError: (error) => {
            console.error('Error updating pet:', error);
            toast.error('Erro ao atualizar pet. Tente novamente.');
            throw error;
        }
    });

    const deleteMutation = useMutation({
        mutationFn: (id: number) => petService.delete(id),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['pets'] });
            toast.success('Pet excluído com sucesso!');
        },
        onError: (error) => {
            console.error('Error deleting pet:', error);
            toast.error('Erro ao excluir pet.');
            throw error;
        }
    });

    const uploadPhotoMutation = useMutation({
        mutationFn: ({ petId, file }: { petId: number; file: File }) => petService.uploadPhoto(petId, file),
        onSuccess: (_, variables) => {
            queryClient.invalidateQueries({ queryKey: ['pets', variables.petId] });
            queryClient.invalidateQueries({ queryKey: ['pets'] });
            toast.success('Foto enviada com sucesso!');
        },
        onError: (error) => {
            console.error('Error uploading photo:', error);
            toast.error('Erro ao fazer upload da foto.');
            throw error;
        }
    });

    const deletePhotoMutation = useMutation({
        mutationFn: ({ petId, photoId }: { petId: number; photoId: number }) => petService.deletePhoto(petId, photoId),
        onSuccess: (_, variables) => {
            queryClient.invalidateQueries({ queryKey: ['pets', variables.petId] });
            queryClient.invalidateQueries({ queryKey: ['pets'] });
            toast.success('Foto excluída com sucesso!');
        },
        onError: (error) => {
            console.error('Error deleting photo:', error);
            toast.error('Erro ao excluir foto.');
            throw error;
        }
    });

    return {
        createPet: createMutation.mutateAsync,
        updatePet: updateMutation.mutateAsync,
        deletePet: deleteMutation.mutateAsync,
        uploadPhoto: uploadPhotoMutation.mutateAsync,
        deletePhoto: deletePhotoMutation.mutateAsync,
        isCreating: createMutation.isPending,
        isUpdating: updateMutation.isPending,
        isDeleting: deleteMutation.isPending,
        isUploadingPhoto: uploadPhotoMutation.isPending,


        isDeletingPhoto: deletePhotoMutation.isPending,
        savePet: async ({ data, id, photo, removePhoto, existingPhotoId }: {
            data: PetRequestDto,
            id?: number,
            photo?: File,
            removePhoto?: boolean,
            existingPhotoId?: number
        }) => {
            let response: PetResponseDto;
            if (id) {
                response = await updateMutation.mutateAsync({ id, data });
            } else {
                response = await createMutation.mutateAsync(data);
            }

            if (response.id) {
                if (removePhoto && existingPhotoId) {
                    await deletePhotoMutation.mutateAsync({ petId: response.id, photoId: existingPhotoId });
                }
                if (photo) {
                    await uploadPhotoMutation.mutateAsync({ petId: response.id, file: photo });
                }
            }
            return response;
        }
    };
}
