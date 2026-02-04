import { useMutation, useQueryClient } from "@tanstack/react-query"
import { useNavigate, useParams } from "react-router-dom"
import { toast } from "sonner"
import { PetForm } from "../components/PetForm"
import { petFacade } from "@/core/facade/pet.facade"
import { usePetDetails } from "../hooks/usePetDetails"
import type { PetRequestDto } from "../types/pet.types"
import type { PetFormData } from "../schemas/pet.schema"
import { EntitySavePage } from "@/shared/components/EntitySavePage"

export function PetSavePage() {
    const { id } = useParams()
    const isEditMode = !!id
    const navigate = useNavigate()
    const queryClient = useQueryClient()
    const { pet, isLoading, error, refetch } = usePetDetails(Number(id))

    const mutation = useMutation({
        mutationFn: async ({ data, photo, removePhoto }: { data: PetFormData, photo?: File | null | undefined, removePhoto?: boolean }) => {
            const petRequest: PetRequestDto = {
                nome: data.nome,
                raca: data.raca,
                idade: data.idade
            }

            let response
            if (isEditMode) {
                if (!pet) throw new Error("Pet not found")
                response = await petFacade.update(pet.id, petRequest)
            } else {
                response = await petFacade.create(petRequest)
            }

            if (response.id) {
                if (removePhoto && pet?.foto?.id) {
                    await petFacade.deletePhoto(response.id, pet.foto.id)
                }

                if (photo) {
                    await petFacade.uploadPhoto(response.id, photo)
                }
            }

            return response
        },
        onSuccess: () => {
            toast.success(isEditMode ? "Pet atualizado com sucesso!" : "Pet criado com sucesso!")
            queryClient.invalidateQueries({ queryKey: ['pets'] })
            if (isEditMode) {
                queryClient.invalidateQueries({ queryKey: ['pet', Number(id)] })
                refetch()
            }
            navigate(`/pets`)
        },
        onError: (error) => {
            console.error("Failed to save pet", error)
            toast.error(isEditMode ? "Erro ao atualizar pet." : "Erro ao criar pet.")
        }
    })

    const handleSubmit = async (data: PetFormData, photo: File | null | undefined, removePhoto?: boolean) => {
        await mutation.mutateAsync({ data, photo, removePhoto })
    }

    const initialData = isEditMode && pet ? {
        nome: pet.nome,
        raca: pet.raca,
        idade: pet.idade,
        photoUrl: pet.foto?.url
    } : undefined

    return (
        <EntitySavePage
            title="Pet"
            isEditMode={isEditMode}
            isLoading={isLoading}
            error={error}
            onRetry={() => window.location.reload()}
        >
            <PetForm
                initialData={initialData}
                onSubmit={handleSubmit}
                isLoading={mutation.isPending}
                submitLabel={isEditMode ? "Salvar Alterações" : "Criar Pet"}
            />
        </EntitySavePage>
    )
}
