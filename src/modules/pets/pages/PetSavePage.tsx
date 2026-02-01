import { useNavigate, useParams } from "react-router-dom"
import { toast } from "sonner"
import { PetForm } from "../components/PetForm"
import { petFacade } from "@/core/facade/pet.facade"
import { Card } from "@/shared/ui/card"
import { useState } from "react"
import { usePetDetails } from "../hooks/usePetDetails"
import { LoadingSpinner } from "@/shared/components/LoadingSpinner"
import { ErrorState } from "@/shared/components/ErrorState"
import type { PetRequestDto } from "../types/pet.types"
import type { PetFormData } from "../schemas/pet.schema"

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

    if (isEditMode && isLoading) {
        return <LoadingSpinner />
    }

    if (isEditMode && (error || !pet)) {
        return (
            <ErrorState
                title="Erro ao carregar"
                message="Não foi possível carregar os dados do pet para edição."
                onRetry={() => window.location.reload()}
            />
        )
    }

    const initialData = isEditMode && pet ? {
        nome: pet.nome,
        raca: pet.raca,
        idade: pet.idade,
        photoUrl: pet.foto?.url
    } : undefined

    return (
        <div className="container mx-auto max-w-2xl py-6 space-y-6">
            <div className="space-y-2">
                <h1 className="text-3xl font-bold tracking-tight text-slate-900">
                    {isEditMode ? 'Editar Pet' : 'Novo Pet'}
                </h1>
                <p className="text-muted-foreground">
                    {isEditMode
                        ? 'Atualize as informações do pet abaixo.'
                        : 'Preencha os dados abaixo para cadastrar um novo pet.'}
                </p>
            </div>

            <Card className="p-6">
                <PetForm
                    initialData={initialData}
                    onSubmit={handleSave}
                    isLoading={isSubmitting}
                    submitLabel={isEditMode ? "Salvar Alterações" : "Criar Pet"}
                />
            </Card>
        </div>
    )
}
