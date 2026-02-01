import { useParams, Link } from "react-router-dom"
import { ArrowLeft, Edit, Trash2 } from "lucide-react"
import { Button } from "@/shared/ui/button"
import { usePetDetails } from "../hooks/usePetDetails"
import { PetDetailsCard } from "../components/PetDetailsCard"
import { PetTutorsList } from "../components/PetTutorsList"
import { LoadingSpinner } from "@/shared/components/LoadingSpinner"
import { ErrorState } from "@/shared/components/ErrorState"
import { useConfirm } from "@/shared/components/ConfirmDialogProvider"

export function PetDetailsPage() {
    const { id } = useParams()
    const petId = Number(id)
    const { pet, isLoading, error, deletePet, isDeleting } = usePetDetails(petId)
    const { confirm } = useConfirm()

    const handleDelete = async () => {
        if (await confirm({
            title: "Tem certeza absoluta?",
            description: `Esta ação não pode ser desfeita. Isso excluirá permanentemente o pet ${pet?.nome} e removerá seus dados dos nossos servidores.`,
            confirmText: "Sim, excluir",
            cancelText: "Cancelar",
            variant: "destructive"
        })) {
            await deletePet()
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
            {/* Header */}
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex flex-col gap-2">
                    <Button variant="ghost" className="w-fit pl-0 hover:bg-transparent" asChild>
                        <Link to="/pets" className="flex items-center gap-2 text-muted-foreground hover:text-primary">
                            <ArrowLeft className="h-4 w-4" />
                            Voltar para lista
                        </Link>
                    </Button>
                    <h1 className="text-3xl font-bold tracking-tight text-slate-900">{pet.nome}</h1>
                </div>

                <div className="flex gap-2">
                    <Button variant="outline" asChild>
                        <Link to={`/pets/${pet.id}/edit`}>
                            <Edit className="mr-2 h-4 w-4" />
                            Editar
                        </Link>
                    </Button>

                    <Button
                        variant="destructive"
                        onClick={handleDelete}
                        disabled={isDeleting}
                    >
                        <Trash2 className="mr-2 h-4 w-4" />
                        {isDeleting ? "Excluindo..." : "Excluir"}
                    </Button>
                </div>
            </div>

            {/* Main Content */}
            <div className="grid gap-8">
                <section>
                    <PetDetailsCard pet={pet} />
                </section>

                <section className="space-y-4">
                    <div className="flex items-center justify-between">
                        <h2 className="text-xl font-semibold tracking-tight">Tutores Vinculados</h2>
                        {!pet.tutores?.length && (
                            <Button variant="secondary" size="sm">
                                Vincular Tutor
                            </Button>
                        )}
                    </div>
                    <PetTutorsList tutors={pet.tutores || []} />
                </section>
            </div>
        </div>
    )
}
