import { PageHeader } from "@/shared/components/PageHeader"
import { useNavigate } from "react-router-dom"
import { usePets } from "../hooks/usePets"
import { usePetFilters } from "../hooks/usePetFilters"
import { PetList } from "../components/PetList"
import { PetFilters } from "../components/PetFilters"
import { ErrorState } from "@/shared/components/ErrorState"
import { Button } from "@/shared/ui/button"
import { Plus } from "lucide-react"

export function PetsListPage() {
    const navigate = useNavigate()
    const { filters, setFilters, clearFilters } = usePetFilters()
    const {
        data,
        isLoading,
        isError,
        refetch,
        fetchNextPage,
        hasNextPage,
        isFetchingNextPage
    } = usePets(filters)

    const pets = data?.pages.flatMap(page => page.content) || []

    if (isError) {
        return (
            <div className="p-6">
                <ErrorState
                    title="Erro ao carregar pets"
                    message="Ocorreu um problema ao buscar a lista de pets. Tente novamente."
                    onRetry={() => refetch()}
                />
            </div>
        )
    }

    const totalPets = data?.pages[0]?.total || 0

    return (
        <div className="space-y-6">
            <PageHeader
                title="Pets"
                description={`Gerencie os ${totalPets} pets cadastrados no sistema.`}
                action={
                    <Button className="gap-2" onClick={() => navigate('/pets/new')}>
                        <Plus className="h-4 w-4" />
                        Novo Pet
                    </Button>
                }
            />

            <PetFilters
                filters={filters}
                onFiltersChange={setFilters}
                onClear={clearFilters}
            />

            <PetList
                pets={pets}
                isLoading={isLoading}
                hasNextPage={hasNextPage}
                fetchNextPage={fetchNextPage}
                isFetchingNextPage={isFetchingNextPage}
            />
        </div>
    )
}
