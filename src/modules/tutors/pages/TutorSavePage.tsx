import { useParams, useNavigate } from "react-router-dom"
import { EntitySavePage } from "@/shared/components/EntitySavePage"
import { TutorForm } from "../components/TutorForm"
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query"
import { tutorFacade } from "@/core/facade/tutor.facade"
import { toast } from "sonner"
import { TutorFormValues } from "../schemas/tutor.schema"
import { maskUtils } from "@/core/utils/mask.utils"

export function TutorSavePage() {
    const { id } = useParams()
    const navigate = useNavigate()
    const isEditing = !!id
    const queryClient = useQueryClient()

    // Fetch details if editing
    const { data: initialData, isLoading: isLoadingData } = useQuery({
        queryKey: ['tutors', Number(id)],
        queryFn: () => tutorFacade.getById(Number(id)),
        enabled: isEditing
    })

    const mutation = useMutation({
        mutationFn: async ({ data, photo, removePhoto }: { data: TutorFormValues, photo?: File, removePhoto?: boolean }) => {
            const payload = {
                ...data,
                cpf: data.cpf ? Number(maskUtils.unmask(data.cpf)) : undefined
            }

            let response;
            if (isEditing) {
                response = await tutorFacade.update(Number(id), payload)
            } else {
                response = await tutorFacade.create(payload)
            }

            // Handle Photo Actions
            if (response.id) {
                // If explicit remove requested and we have a photo to remove
                if (removePhoto && initialData?.foto?.id) {
                    await tutorFacade.deletePhoto(response.id, initialData.foto.id)
                }

                // If new photo provided, upload it (this will likely overwrite or add new)
                if (photo) {
                    await tutorFacade.uploadPhoto(response.id, photo)
                }
            }
            return response
        },
        onSuccess: () => {
            toast.success(isEditing ? "Tutor atualizado!" : "Tutor criado!")
            queryClient.invalidateQueries({ queryKey: ['tutors'] })
            navigate('/tutors')
        },
        onError: (error) => {
            console.error(error)
            toast.error("Erro ao salvar tutor.")
        }
    })

    const handleSubmit = (data: TutorFormValues, photo?: File) => {
        mutation.mutate({ data, photo })
    }

    return (
        <EntitySavePage
            title="Tutor"
            isEditMode={isEditing}
            isLoading={isLoadingData && isEditing}
            backTo="/tutors"
        >
            <TutorForm
                initialData={initialData}
                onSubmit={handleSubmit}
                onCancel={() => navigate('/tutors')}
                isLoading={mutation.isPending}
                submitLabel={isEditing ? "Salvar Alterações" : "Criar Tutor"}
            />
        </EntitySavePage>
    )
}
