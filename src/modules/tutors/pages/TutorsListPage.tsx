import { PageHeader } from "@/shared/components/PageHeader"
import { useNavigate } from "react-router-dom"
import { useTutors } from "../hooks/useTutors"
import { useTutorFilters } from "../hooks/useTutorFilters"
import { TutorList } from "../components/TutorList"
import { TutorFilters } from "../components/TutorFilters"
import { ErrorState } from "@/shared/components/ErrorState"
import { Button } from "@/shared/ui/button"
import { Plus } from "lucide-react"
import { useConfirm } from "@/shared/components/ConfirmDialogProvider"
import { tutorFacade } from "@/core/facade/tutor.facade"
import { toast } from "sonner"
import { TutorResponseDto } from "../types/tutor.types"

export function TutorsListPage() {
    const navigate = useNavigate()
    const { filters, setFilters, clearFilters } = useTutorFilters()
    const { confirm } = useConfirm()

    const {
        data,
        isLoading,
        isError,
        refetch,
        fetchNextPage,
        hasNextPage,
        isFetchingNextPage
    } = useTutors(filters)

    const tutors = data?.pages.flatMap(page => page.content) || []

    const handleEdit = (tutor: TutorResponseDto) => {
        navigate(`/tutors/${tutor.id}/edit`)
    }

    const handleDelete = async (tutor: TutorResponseDto) => {
        if (await confirm({
            title: `Excluir ${tutor.nome}?`,
            description: "Esta ação não pode ser desfeita. O tutor e seus vínculos serão removidos.",
            variant: "destructive"
        })) {
            try {
                await tutorFacade.delete(tutor.id)
                toast.success("Tutor removido com sucesso!")
                refetch()
            } catch (error) {
                toast.error("Erro ao remover tutor.")
                console.error(error)
            }
        }
    }

    const handleDetails = (tutor: TutorResponseDto) => {
        navigate(`/tutors/${tutor.id}`)
    }

    if (isError) {
        return (
            <div className="p-6">
                <ErrorState
                    title="Erro ao carregar tutores"
                    message="Ocorreu um problema ao buscar a lista de tutores. Tente novamente."
                    onRetry={() => refetch()}
                />
            </div>
        )
    }

    const totalTutors = data?.pages[0]?.total || 0

    return (
        <div className="space-y-6">
            <PageHeader
                title="Tutores"
                description={`Gerencie os ${totalTutors} tutores cadastrados no sistema.`}
                action={
                    <Button className="gap-2" onClick={() => navigate('/tutors/new')}>
                        <Plus className="h-4 w-4" />
                        Novo Tutor
                    </Button>
                }
            />

            <TutorFilters
                filters={filters}
                onFiltersChange={setFilters}
                onClear={clearFilters}
            />

            <TutorList
                tutors={tutors}
                isLoading={isLoading}
                hasNextPage={hasNextPage}
                fetchNextPage={fetchNextPage}
                isFetchingNextPage={isFetchingNextPage}
                onEdit={handleEdit}
                onDelete={handleDelete}
                onClick={handleDetails}
            />
        </div>
    )
}
