import { useParams, useNavigate } from "react-router-dom"
import { useTutorDetails } from "../hooks/useTutorDetails"
import { useTutorMutations } from "../hooks/useTutorMutations"
import { EntityDetailsHeader } from "@/shared/components/EntityDetailsHeader"
import { TutorPetsList } from "../components/TutorPetsList"
import { LoadingSpinner } from "@/shared/components/LoadingSpinner"
import { ErrorState } from "@/shared/components/ErrorState"
import { useConfirm } from "@/shared/components/ConfirmDialogProvider"
import { Card } from "@/shared/ui/card"
import { ScrollArea } from "@/shared/ui/scroll-area"
import { TutorDetailsCard } from "../components/TutorDetailsCard"


export function TutorDetailsPage() {
    const { id } = useParams()
    const navigate = useNavigate()
    const tutorId = Number(id)
    const {
        tutor,
        isLoading,
        error
    } = useTutorDetails(tutorId)
    const { deleteTutor, isDeleting, unlinkPet, isUnlinkingPet } = useTutorMutations()
    const { confirm } = useConfirm()

    if (isLoading) {
        return (
            <div className="flex justify-center items-center py-12">
                <LoadingSpinner size={48} />
            </div>
        )
    }

    if (error || !tutor) {
        return (
            <div className="p-6">
                <ErrorState
                    title="Tutor não encontrado"
                    message="O tutor que você procura não existe ou houve um erro ao carregá-lo."
                    onRetry={() => navigate('/tutors')}
                />
            </div>
        )
    }

    const handleDelete = async () => {
        if (await confirm({
            title: `Excluir ${tutor.nome}?`,
            description: "Esta ação não pode ser desfeita. O tutor e seus vínculos serão removidos.",
            variant: "destructive"
        })) {
            await deleteTutor(tutorId)
            navigate('/tutors')
        }
    }

    return (
        <div className="container mx-auto max-w-5xl py-6 space-y-8">
            <EntityDetailsHeader
                title={tutor.nome}
                subtitle="Detalhes do tutor"
                backTo="/tutors"
                onEdit={() => navigate(`/tutors/${tutor.id}/edit`)}
                onDelete={handleDelete}
                isDeleting={isDeleting}
            />

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-start">
                <TutorDetailsCard tutor={tutor} />

                <div className="flex flex-col h-full space-y-4">
                    <h2 className="text-xl font-semibold tracking-tight">
                        Pets Vinculados ({tutor.pets?.length || 0})
                    </h2>
                    <Card className="flex-1 border-dashed h-full flex flex-col">
                        <ScrollArea className="h-full max-h-[600px] p-4 flex-1">
                            <TutorPetsList
                                tutorId={tutor.id}
                                pets={tutor.pets || []}
                                onUnlink={(petId) => unlinkPet({ tutorId, petId })}
                                isUnlinking={isUnlinkingPet}
                            />
                        </ScrollArea>
                    </Card>
                </div>
            </div>
        </div>
    )
}
