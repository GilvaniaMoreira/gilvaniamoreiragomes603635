import { useNavigate, useParams } from "react-router-dom"
import { toast } from "sonner"
import { PetForm } from "../components/PetForm"
import { petFacade } from "@/core/facade/pet.facade"
import { useState } from "react"
import { usePetDetails } from "../hooks/usePetDetails"
import type { PetRequestDto } from "../types/pet.types"
import type { PetFormData } from "../schemas/pet.schema"
import { EntitySavePage } from "@/shared/components/EntitySavePage"

export function PetSavePage() {
    const { id } = useParams()
    const isEditMode = !!id
    const navigate = useNavigate()
    const [isSubmitting, setIsSubmitting] = useState(false)

    // Only fetch if in edit mode
    const { pet, isLoading, error, refetch } = usePetDetails(Number(id))

    const handleSave = async (data: PetFormData, photo: File | null) => {
        try {
            setIsSubmitting(true)

            const petRequest: PetRequestDto = {
                nome: data.nome,
                raca: data.raca,
                idade: data.idade
            }

            let savedPetId = Number(id)

            if (isEditMode) {
                if (!pet) return
                await petFacade.update(pet.id, petRequest)
                toast.success("Pet atualizado com sucesso!")
            } else {
                const newPet = await petFacade.create(petRequest)
                savedPetId = newPet.id
                toast.success("Pet criado com sucesso!")
            }

            // Upload photo logic is same for both
            if (photo) {
                try {
                    await petFacade.uploadPhoto(savedPetId, photo)
                } catch (photoError) {
                    console.error("Failed to upload photo", photoError)
                    toast.warning("Dados salvos, mas houve um erro ao enviar a foto.")
                }
            }

            if (isEditMode) {
                await refetch()
            }

            navigate(`/pets/${savedPetId}`)
        } catch (error) {
            console.error("Failed to save pet", error)
            toast.error(isEditMode ? "Erro ao atualizar pet." : "Erro ao criar pet.")
        } finally {
            setIsSubmitting(false)
        }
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
                onSubmit={handleSave}
                isLoading={isSubmitting}
                submitLabel={isEditMode ? "Salvar Alterações" : "Criar Pet"}
            />
        </EntitySavePage>
    )
}
