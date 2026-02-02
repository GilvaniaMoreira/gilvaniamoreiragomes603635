import { useParams, useNavigate } from "react-router-dom"
import { EntitySavePage } from "@/shared/components/EntitySavePage"
import { TutorForm } from "../components/TutorForm"
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query"
import { tutorFacade } from "@/core/facade/tutor.facade"
import { toast } from "sonner"
import { TutorFormValues } from "../types/tutor.types"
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
        mutationFn: async ({ data, photo }: { data: TutorFormValues, photo?: File }) => {
            // Clean masks again just in case, though Form handles it.
            // But Form was sending cleanData, wait.
            // My implementation of TutorForm calls onSubmit with cleanData.
            // So data here is already unmasked?
            // "const cleanData = { ...data, telefone: maskUtils.unmask(data.telefone) ... }"
            // Yes.

            // However, the Zod schema is strictly validation.
            // If I passed cleanData to pure Zod infer type, it matches logic.

            const payload = {
                ...data,
                // Ensure number conversion if needed? DTO says cpf is number?
                // TutorRequestDto: cpf?: number
                // But form handles string.
                cpf: data.cpf ? Number(maskUtils.unmask(data.cpf)) : undefined
            }

            let response;
            if (isEditing) {
                response = await tutorFacade.update(Number(id), payload)
            } else {
                response = await tutorFacade.create(payload)
            }

            // Upload photo if selected
            if (photo && response.id) {
                await tutorFacade.uploadPhoto(response.id, photo)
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
            title={isEditing ? "Editar Tutor" : "Novo Tutor"}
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
