import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/shared/ui/dialog"
import { Button } from "@/shared/ui/button"
import { useState } from "react"
import { useMutation, useQueryClient } from "@tanstack/react-query"
import { usePets } from "@/modules/pets/hooks/usePets"
import { tutorFacade } from "@/core/facade/tutor.facade"
import { Input } from "@/shared/ui/input"
import { Search, Plus, Loader2 } from "lucide-react"
import { useDebounce } from "@/shared/hooks/useDebounce"
import { toast } from "sonner"
import { ScrollArea } from "@/shared/ui/scroll-area"
import { EntityAvatar } from "@/shared/components/EntityAvatar"

interface LinkPetModalProps {
    tutorId: number
    linkedPetIds?: number[]
    onSuccess?: () => void
    trigger?: React.ReactNode
}

export function LinkPetModal({ tutorId, linkedPetIds = [], onSuccess, trigger }: LinkPetModalProps) {
    const [open, setOpen] = useState(false)
    const [search, setSearch] = useState('')
    const debouncedSearch = useDebounce(search, 300)
    const queryClient = useQueryClient()


    const {
        data,
        isLoading,
        hasNextPage,
        fetchNextPage,
        isFetchingNextPage
    } = usePets({
        nome: debouncedSearch,
        size: 20
    })

    const pets = data?.pages.flatMap(page => page.content).filter(pet => !linkedPetIds.includes(pet.id)) || []

    const linkMutation = useMutation({
        mutationFn: (petId: number) => tutorFacade.linkPet(tutorId, petId),
        onSuccess: () => {
            toast.success("Pet vinculado com sucesso!")
            queryClient.invalidateQueries({ queryKey: ['tutors', tutorId] })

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

                            {hasNextPage && (
                                <div className="pt-2 flex justify-center pb-2">
                                    <Button
                                        variant="ghost"
                                        size="sm"
                                        onClick={() => fetchNextPage()}
                                        disabled={isFetchingNextPage}
                                        className="w-full text-muted-foreground"
                                    >
                                        {isFetchingNextPage ? (
                                            <>
                                                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                                                Carregando...
                                            </>
                                        ) : (
                                            "Carregar mais"
                                        )}
                                    </Button>
                                </div>
                            )}
                        </div>
                    )}
                </ScrollArea>
            </DialogContent>
        </Dialog>
    )
}
