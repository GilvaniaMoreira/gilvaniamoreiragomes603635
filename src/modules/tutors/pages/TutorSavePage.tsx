import { useNavigate, useParams } from "react-router-dom"
import { maskUtils } from "@/core/utils/mask.utils"
import { EntitySavePage } from "@/shared/components/EntitySavePage"
import { useTutorDetails } from "../hooks/useTutorDetails"
import { useTutorMutations } from "../hooks/useTutorMutations"
import { TutorForm } from "../components/TutorForm"
import { TutorFormValues } from "../schemas/tutor.schema"

export function TutorSavePage() {
    const { id } = useParams()
    const navigate = useNavigate()
    const isEditing = !!id

    const { saveTutor, isCreating, isUpdating, isUploadingPhoto, isDeletingPhoto } = useTutorMutations()
    const isSaving = isCreating || isUpdating || isUploadingPhoto || isDeletingPhoto

    const { tutor: initialData, isLoading: isLoadingData } = useTutorDetails(Number(id))

    const handleSubmit = async (data: TutorFormValues, photo?: File, removePhoto?: boolean) => {
        const payload = {
            ...data,
            cpf: data.cpf ? Number(maskUtils.unmask(data.cpf)) : undefined
        }

        await saveTutor({
            data: payload,
            id: isEditing ? Number(id) : undefined,
            photo: photo || undefined,
            removePhoto,
            existingPhotoId: initialData?.foto?.id
        })

        navigate('/tutors')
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
                isLoading={isSaving}
                submitLabel={isEditing ? "Salvar Alterações" : "Criar Tutor"}
            />
        </EntitySavePage>
    )
}
