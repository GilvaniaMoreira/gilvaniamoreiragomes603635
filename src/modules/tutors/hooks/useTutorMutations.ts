import { useMutation, useQueryClient } from '@tanstack/react-query';
import { tutorService } from '@/modules/tutors/services/tutor.service';
import { TutorRequestDto, TutorResponseDto } from '../types/tutor.types';
import { toast } from 'sonner';

export function useTutorMutations() {
    const queryClient = useQueryClient();

    const createMutation = useMutation<TutorResponseDto, Error, TutorRequestDto>({
        mutationFn: (data: TutorRequestDto) => tutorService.create(data),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['tutors'] });
            toast.success('Tutor criado com sucesso!');
        },
        onError: (error) => {
            console.error('Error creating tutor:', error);
            toast.error('Erro ao criar tutor.');
            throw error;
        }
    });

    const updateMutation = useMutation<TutorResponseDto, Error, { id: number; data: TutorRequestDto }>({
        mutationFn: ({ id, data }: { id: number; data: TutorRequestDto }) => tutorService.update(id, data),
        onSuccess: (_, variables) => {
            queryClient.invalidateQueries({ queryKey: ['tutors'] });
            queryClient.invalidateQueries({ queryKey: ['tutors', variables.id] });
            toast.success('Tutor atualizado com sucesso!');
        },
        onError: (error) => {
            console.error('Error updating tutor:', error);
            toast.error('Erro ao atualizar tutor.');
            throw error;
        }
    });

    const deleteMutation = useMutation({
        mutationFn: (id: number) => tutorService.delete(id),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['tutors'] });
            toast.success('Tutor excluído com sucesso!');
        },
        onError: (error) => {
            console.error('Error deleting tutor:', error);
            toast.error('Erro ao excluir tutor.');
            throw error;
        }
    });

    const uploadPhotoMutation = useMutation({
        mutationFn: ({ tutorId, file }: { tutorId: number; file: File }) => tutorService.uploadPhoto(tutorId, file),
        onSuccess: (_, variables) => {
            queryClient.invalidateQueries({ queryKey: ['tutors', variables.tutorId] });
            queryClient.invalidateQueries({ queryKey: ['tutors'] });
            toast.success('Foto enviada com sucesso!');
        },
        onError: (error) => {
            console.error('Error uploading photo:', error);
            toast.error('Erro ao fazer upload da foto.');
            throw error;
        }
    });

    const deletePhotoMutation = useMutation({
        mutationFn: ({ tutorId, photoId }: { tutorId: number; photoId: number }) => tutorService.deletePhoto(tutorId, photoId),
        onSuccess: (_, variables) => {
            queryClient.invalidateQueries({ queryKey: ['tutors', variables.tutorId] });
            queryClient.invalidateQueries({ queryKey: ['tutors'] });
            toast.success('Foto excluída com sucesso!');
        },
        onError: (error) => {
            console.error('Error deleting photo:', error);
            toast.error('Erro ao excluir foto.');
            throw error;
        }
    });

    const linkPetMutation = useMutation({
        mutationFn: ({ tutorId, petId }: { tutorId: number; petId: number }) => tutorService.linkPet(tutorId, petId),
        onSuccess: (_, variables) => {
            queryClient.invalidateQueries({ queryKey: ['tutors', variables.tutorId] });
            toast.success("Pet vinculado com sucesso!")
        },
        onError: (error) => {
            console.error('Error linking pet:', error);
            toast.error('Erro ao vincular pet.');
            throw error;
        }
    });

    const unlinkPetMutation = useMutation({
        mutationFn: ({ tutorId, petId }: { tutorId: number; petId: number }) => tutorService.unlinkPet(tutorId, petId),
        onSuccess: (_, variables) => {
            queryClient.invalidateQueries({ queryKey: ['tutors', variables.tutorId] });
            toast.success('Pet desvinculado com sucesso!');
        },
        onError: (error) => {
            console.error('Error unlinking pet:', error);
            toast.error('Erro ao desvincular pet.');
            throw error;
        }
    });

    return {
        createTutor: createMutation.mutateAsync,
        updateTutor: updateMutation.mutateAsync,
        deleteTutor: deleteMutation.mutateAsync,
        uploadPhoto: uploadPhotoMutation.mutateAsync,
        deletePhoto: deletePhotoMutation.mutateAsync,
        linkPet: linkPetMutation.mutateAsync,
        unlinkPet: unlinkPetMutation.mutateAsync,
        isCreating: createMutation.isPending,
        isUpdating: updateMutation.isPending,
        isDeleting: deleteMutation.isPending,
        isUploadingPhoto: uploadPhotoMutation.isPending,
        isDeletingPhoto: deletePhotoMutation.isPending,
        isLinkingPet: linkPetMutation.isPending,
        isUnlinkingPet: unlinkPetMutation.isPending,
        saveTutor: async ({ data, id, photo, removePhoto, existingPhotoId }: {
            data: TutorRequestDto,
            id?: number,
            photo?: File,
            removePhoto?: boolean,
            existingPhotoId?: number
        }) => {
            let response: TutorResponseDto;
            if (id) {
                response = await updateMutation.mutateAsync({ id, data });
            } else {
                response = await createMutation.mutateAsync(data);
            }

            if (response.id) {
                if (removePhoto && existingPhotoId) {
                    await deletePhotoMutation.mutateAsync({ tutorId: response.id, photoId: existingPhotoId });
                }
                if (photo) {
                    await uploadPhotoMutation.mutateAsync({ tutorId: response.id, file: photo });
                }
            }
            return response;
        }
    };
}
