import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/shared/ui/dialog"
import { Button } from "@/shared/ui/button"
import { useState } from "react"
import { useInfiniteQuery, useMutation, useQueryClient } from "@tanstack/react-query"
import { petFacade } from "@/core/facade/pet.facade"
import { tutorFacade } from "@/core/facade/tutor.facade"
import { Input } from "@/shared/ui/input"
import { Search, Plus, Loader2 } from "lucide-react"
import { useDebounce } from "@/shared/hooks/useDebounce"
import { toast } from "sonner"
import { ScrollArea } from "@/shared/ui/scroll-area"
import { EntityAvatar } from "@/shared/components/EntityAvatar"

interface LinkPetModalProps {
    tutorId: number
    onSuccess?: () => void
    trigger?: React.ReactNode
}

export function LinkPetModal({ tutorId, onSuccess, trigger }: LinkPetModalProps) {
    const [open, setOpen] = useState(false)
    const [search, setSearch] = useState('')
    const debouncedSearch = useDebounce(search, 300)
    const queryClient = useQueryClient()

    // Query available pets (simplified, assuming backend supports filtering by "not linked" or we just show all and handle error on link)
    // Note: API contract doesn't specify "get unlinked pets", so we just get all pets by name.
    const { data, isLoading } = useInfiniteQuery({
        queryKey: ['pets', 'link-modal', debouncedSearch],
        queryFn: ({ pageParam = 0 }) => petFacade.getAll({
            nome: debouncedSearch,
            page: pageParam,
            size: 20
        }),
        initialPageParam: 0,
        getNextPageParam: (lastPage) => (lastPage.page < lastPage.pageCount - 1 ? lastPage.page + 1 : undefined),
    })

    const pets = data?.pages.flatMap(page => page.content) || []

    const linkMutation = useMutation({
        mutationFn: (petId: number) => tutorFacade.linkPet(tutorId, petId),
        onSuccess: () => {
            toast.success("Pet vinculado com sucesso!")
            queryClient.invalidateQueries({ queryKey: ['tutors', tutorId] })
            // setOpen(false) // Keep open for multiple additions as requested
            onSuccess?.()
        },
        onError: () => {
            toast.error("Erro ao vincular pet. Verifique se já não está vinculado.")
        }
    })

    return (
        <Dialog open={open} onOpenChange={setOpen}>
            <DialogTrigger asChild>
                {trigger || <Button>Vincular Pet</Button>}
            </DialogTrigger>
            <DialogContent className="sm:max-w-md">
                <DialogHeader>
                    <DialogTitle>Vincular Pet</DialogTitle>
                </DialogHeader>

                <div className="relative">
                    <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                    <Input
                        placeholder="Buscar pet por nome..."
                        className="pl-8"
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                    />
                </div>

                <ScrollArea className="h-[300px] pr-4">
                    {isLoading ? (
                        <div className="flex justify-center p-4">
                            <Loader2 className="h-6 w-6 animate-spin text-muted-foreground" />
                        </div>
                    ) : pets.length === 0 ? (
                        <div className="text-center p-4 text-muted-foreground text-sm">
                            Nenhum pet encontrado.
                        </div>
                    ) : (
                        <div className="space-y-2">
                            {pets.map(pet => (
                                <div key={pet.id} className="flex items-center justify-between p-2 rounded-lg border hover:bg-slate-50">
                                    <div className="flex items-center gap-3">
                                        <EntityAvatar
                                            src={pet.foto?.url}
                                            alt={pet.nome}
                                            fallback={pet.nome}
                                            size="sm"
                                        />
                                        <div>
                                            <p className="font-medium text-sm">{pet.nome}</p>
                                            <p className="text-xs text-muted-foreground">{pet.raca}</p>
                                        </div>
                                    </div>
                                    <Button
                                        size="sm"
                                        variant="outline"
                                        disabled={linkMutation.isPending}
                                        onClick={() => linkMutation.mutate(pet.id)}
                                    >
                                        {linkMutation.isPending ? (
                                            <Loader2 className="h-4 w-4 animate-spin" />
                                        ) : (
                                            <Plus className="h-4 w-4" />
                                        )}
                                    </Button>
                                </div>
                            ))}
                        </div>
                    )}
                </ScrollArea>
            </DialogContent>
        </Dialog>
    )
}
