import { useParams } from "react-router-dom"

import { ScrollArea } from "@/shared/ui/scroll-area"
import { Card } from "@/shared/ui/card"
import { usePetDetails } from "../hooks/usePetDetails"
import { usePetMutations } from "../hooks/usePetMutations"
import { PetDetailsCard } from "../components/PetDetailsCard"
import { PetTutorsList } from "../components/PetTutorsList"
import { LoadingSpinner } from "@/shared/components/LoadingSpinner"
import { ErrorState } from "@/shared/components/ErrorState"
import { useConfirm } from "@/shared/components/ConfirmDialogProvider"
import { EntityDetailsHeader } from "@/shared/components/EntityDetailsHeader"
import { useNavigate } from "react-router-dom"

export function PetDetailsPage() {
    const { id } = useParams()
    const navigate = useNavigate()
    const petId = Number(id)
    const { pet, isLoading, error } = usePetDetails(petId)
    const { deletePet, isDeleting } = usePetMutations()
    const { confirm } = useConfirm()

    const handleDelete = async () => {
        if (await confirm({
            title: "Tem certeza absoluta?",
            description: `Esta ação não pode ser desfeita. Isso excluirá permanentemente o pet ${pet?.nome} e removerá seus dados dos nossos servidores.`,
            confirmText: "Sim, excluir",
            cancelText: "Cancelar",
            variant: "destructive"
        })) {
            await deletePet(petId)
            navigate("/pets")
        }
    }

    if (isLoading) {
        return <LoadingSpinner />
    }

    if (error || !pet) {
        return (
            <ErrorState
                title="Erro ao carregar detalhes"
                message="Não foi possível encontrar as informações deste pet."
                onRetry={() => window.location.reload()}
            />
        )
    }

    return (
        <div className="container mx-auto max-w-5xl py-6 space-y-8">
            <EntityDetailsHeader
                title={pet.nome}
                backTo="/pets"
                onEdit={() => navigate(`/pets/${pet.id}/edit`)}
                onDelete={handleDelete}
                isDeleting={isDeleting}
            />

            {/* Main Content */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-start">
                <section className="h-full">
                    <PetDetailsCard pet={pet} />
                </section>

                <section className="space-y-4 h-full flex flex-col">
                    <div className="flex items-center justify-between">
                        <h2 className="text-xl font-semibold tracking-tight">
                            Tutores Vinculados ({pet.tutores?.length || 0})
                        </h2>
                    </div>
                    <Card className="flex-1 border-dashed">
                        <ScrollArea className="h-full max-h-[600px] p-4">
                            <PetTutorsList tutors={pet.tutores || []} />
                        </ScrollArea>
                    </Card>
                </section>
            </div>
        </div>
    )
}
