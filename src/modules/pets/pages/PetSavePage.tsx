
import { useNavigate, useParams } from "react-router-dom"

import { PetForm } from "../components/PetForm"
import { usePetDetails } from "../hooks/usePetDetails"
import { usePetMutations } from "../hooks/usePetMutations"
import type { PetRequestDto } from "../types/pet.types"
import type { PetFormData } from "../schemas/pet.schema"
import { EntitySavePage } from "@/shared/components/EntitySavePage"

export function PetSavePage() {
    const { id } = useParams()
    const isEditMode = !!id
    const navigate = useNavigate()

    const { pet, isLoading, error } = usePetDetails(Number(id))
    const { savePet, isCreating, isUpdating, isUploadingPhoto, isDeletingPhoto } = usePetMutations();

    const isSaving = isCreating || isUpdating || isUploadingPhoto || isDeletingPhoto

    const handleSubmit = async (data: PetFormData, photo: File | null | undefined, removePhoto?: boolean) => {
        const petRequest: PetRequestDto = {
            nome: data.nome,
            raca: data.raca,
            idade: data.idade
        }
        await savePet({
            data: petRequest,
            id: isEditMode && pet ? pet.id : undefined,
            photo: photo || undefined,
            removePhoto,
            existingPhotoId: pet?.foto?.id
        })

        navigate(`/pets`)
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
                isLoading={isSaving}
                submitLabel={isEditMode ? "Salvar Alterações" : "Criar Pet"}
            />
        </EntitySavePage>
    )
}
