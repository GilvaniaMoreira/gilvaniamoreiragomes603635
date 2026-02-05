import { PetResponseDto } from "@/modules/pets/types/pet.types"
import { Button } from "@/shared/ui/button"
import { Trash2, Plus, PawPrint } from "lucide-react"
import { EmptyState } from "@/shared/components/EmptyState"
import { LinkPetModal } from "./LinkPetModal"
import { useConfirm } from "@/shared/components/ConfirmDialogProvider"
import { Card, CardHeader, CardTitle } from "@/shared/ui/card"
import { Avatar, AvatarFallback, AvatarImage } from "@/shared/ui/avatar"
import { Badge } from "@/shared/ui/badge"

interface TutorPetsListProps {
    tutorId: number
    pets: PetResponseDto[]
    onUnlink: (petId: number) => void
    isUnlinking?: boolean
}

export function TutorPetsList({ tutorId, pets, onUnlink, isUnlinking }: TutorPetsListProps) {
    const { confirm } = useConfirm()

    const handleUnlink = async (petId: number, petName: string) => {
        if (await confirm({
            title: `Desvincular ${petName}?`,
            description: "O pet será removido da lista deste tutor.",
            variant: "destructive",
            confirmText: "Desvincular"
        })) {
            onUnlink(petId)
        }
    }

    return (
        <div className="space-y-4">
            <div className="flex items-center justify-between">
                <h2 className="text-xl font-semibold text-slate-800">Pets Vinculados</h2>
                <LinkPetModal
                    tutorId={tutorId}
                    linkedPetIds={pets.map(p => p.id)}
                    trigger={
                        <Button variant="outline" size="sm" className="gap-2">
                            <Plus className="h-4 w-4" />
                            Vincular Pet
                        </Button>
                    }
                />
            </div>

            {pets.length === 0 ? (
                <EmptyState
                    title="Nenhum pet vinculado"
                    description="Utilize o botão acima para vincular pets a este tutor."
                />
            ) : (
                <div className="flex flex-col gap-4">
                    {pets.map(pet => (
                        <div key={pet.id} className="w-full">
                            <Card className="hover:border-primary/50 transition-colors group">
                                <CardHeader className="flex flex-row items-center gap-4 p-4">
                                    <Avatar className="h-10 w-10">
                                        <AvatarImage src={pet.foto?.url} alt={pet.nome} />
                                        <AvatarFallback>
                                            <PawPrint className="h-5 w-5 text-muted-foreground" />
                                        </AvatarFallback>
                                    </Avatar>
                                    <div className="grid gap-1 flex-1">
                                        <CardTitle className="text-base font-semibold leading-none flex items-center gap-2">
                                            {pet.nome}
                                            {pet.raca && <Badge variant="secondary" className="text-[10px] h-5">{pet.raca}</Badge>}
                                        </CardTitle>
                                        <div className="flex items-center text-sm text-muted-foreground">
                                            {pet.idade !== undefined ? `${pet.idade} anos` : 'Idade não informada'}
                                        </div>
                                    </div>
                                    <Button
                                        variant="destructive"
                                        size="icon"
                                        className="h-8 w-8 rounded-full opacity-0 group-hover:opacity-100 transition-opacity shadow-sm"
                                        onClick={() => handleUnlink(pet.id, pet.nome)}
                                        disabled={isUnlinking}
                                    >
                                        <Trash2 className="h-4 w-4" />
                                    </Button>
                                </CardHeader>
                            </Card>
                        </div>
                    ))}
                </div>
            )}
        </div>
    )
}
