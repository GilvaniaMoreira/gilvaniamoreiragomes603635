import { useParams, useNavigate } from "react-router-dom"
import { useTutorDetails } from "../hooks/useTutorDetails"
import { EntityDetailsHeader } from "@/shared/components/EntityDetailsHeader"
import { TutorPetsList } from "../components/TutorPetsList"
import { LoadingSpinner } from "@/shared/components/LoadingSpinner"
import { ErrorState } from "@/shared/components/ErrorState"
import { useConfirm } from "@/shared/components/ConfirmDialogProvider"
import { EntityProfileCard } from "@/shared/components/EntityProfileCard"
import { Card } from "@/shared/ui/card"
import { Phone, Mail, MapPin, FileBadge, User } from "lucide-react"
import { maskUtils } from "@/core/utils/mask.utils"
import { ScrollArea } from "@/shared/ui/scroll-area"

export function TutorDetailsPage() {
    const { id } = useParams()
    const navigate = useNavigate()
    const tutorId = Number(id)
    const {
        tutor,
        isLoading,
        error,
        deleteTutor,
        isDeleting,
        unlinkPet,
        isUnlinking
    } = useTutorDetails(tutorId)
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
            await deleteTutor()
        }
    }

    return (
        <div className="space-y-8 max-w-5xl mx-auto pb-10">
            <EntityDetailsHeader
                title={tutor.nome}
                subtitle="Detalhes do tutor"
                backTo="/tutors"
                onEdit={() => navigate(`/tutors/${tutor.id}/edit`)}
                onDelete={handleDelete}
                isDeleting={isDeleting}
            />

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-start">
                {/* Profile Card */}
                <EntityProfileCard
                    title={tutor.nome}
                    imageUrl={tutor.foto?.url}
                    imageAlt={tutor.nome}
                    fallbackIcon={User}
                    badges={[<span key="role" className="text-sm text-muted-foreground">Tutor</span>]}
                    infoItems={[
                        { icon: Phone, label: "Telefone", value: maskUtils.phone(tutor.telefone) },
                        ...(tutor.email ? [{ icon: Mail, label: "Email", value: tutor.email }] : []),
                        ...(tutor.endereco ? [{ icon: MapPin, label: "Endereço", value: tutor.endereco }] : []),
                        ...(tutor.cpf ? [{ icon: FileBadge, label: "CPF", value: maskUtils.cpf(tutor.cpf) }] : [])
                    ]}
                    className="mt-0"
                />

                {/* Linked Pets */}
                <Card className="flex-1 min-h-[500px] border-dashed h-full flex flex-col">
                    <ScrollArea className="h-[500px] p-4 flex-1">
                        <TutorPetsList
                            tutorId={tutor.id}
                            pets={tutor.pets || []}
                            onUnlink={(petId) => unlinkPet({ petId })}
                            isUnlinking={isUnlinking}
                        />
                    </ScrollArea>
                </Card>
            </div>
        </div>
    )
}
