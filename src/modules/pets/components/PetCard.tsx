import { Card, CardContent, CardFooter } from "@/shared/ui/card"
import { Badge } from "@/shared/ui/badge"
import type { PetResponseDto } from "../types/pet.types"
import { useNavigate } from "react-router-dom"
import { PawPrint, MoreVertical, Pencil, Trash2 } from "lucide-react"
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuTrigger,
} from "@/shared/ui/dropdown-menu"
import { buttonVariants } from "@/shared/ui/button"
import { useConfirm } from "@/shared/components/ConfirmDialogProvider"
import { petFacade } from "@/core/facade/pet.facade"
import { toast } from "sonner"
import { useQueryClient } from "@tanstack/react-query"
import { cn } from "@/core/utils/cn"
import { useState } from "react"

interface PetCardProps {
    pet: PetResponseDto
}

export function PetCard({ pet }: PetCardProps) {
    const navigate = useNavigate()
    const { confirm } = useConfirm()
    const queryClient = useQueryClient()
    const [isMenuOpen, setIsMenuOpen] = useState(false)

    const handleEdit = () => {
        navigate(`/pets/${pet.id}/edit`)
    }

    const handleDelete = async () => {
        const confirmed = await confirm({
            title: "Excluir Pet",
            description: `Tem certeza que deseja excluir ${pet.nome}? Esta ação não pode ser desfeita.`,
            variant: "destructive",
            confirmText: "Excluir",
        })

        if (confirmed) {
            try {
                await petFacade.deletePet(pet.id)
                toast.success("Pet excluído com sucesso!")
                queryClient.invalidateQueries({ queryKey: ['pets'] })
            } catch (error) {
                console.error("Failed to delete pet", error)
                toast.error("Erro ao excluir pet.")
            }
        }
    }

    return (
        <Card className="overflow-hidden transition-all duration-200 hover:shadow-lg hover:scale-[1.02] rounded-xl group relative">
            <div
                className="absolute inset-0 z-10 cursor-pointer"
                onClick={() => navigate(`/pets/${pet.id}`)}
            />

            <div className={cn(
                "absolute top-2 right-2 z-20 transition-opacity duration-200",
                isMenuOpen ? "opacity-100" : "opacity-0 group-hover:opacity-100"
            )}>
                <DropdownMenu onOpenChange={setIsMenuOpen}>
                    <DropdownMenuTrigger
                        className={cn(
                            buttonVariants({ variant: "secondary", size: "icon" }),
                            "h-8 w-8 rounded-full shadow-sm bg-white/90 hover:bg-white transition-opacity",
                            "data-[state=open]:bg-white data-[state=open]:opacity-100"
                        )}
                    >
                        <MoreVertical className="h-4 w-4 text-slate-700" />
                        <span className="sr-only">Ações</span>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end">
                        <DropdownMenuItem onClick={handleEdit}>
                            <Pencil className="mr-2 h-4 w-4" />
                            Editar
                        </DropdownMenuItem>
                        <DropdownMenuItem onClick={handleDelete} className="text-red-600 focus:text-red-600">
                            <Trash2 className="mr-2 h-4 w-4" />
                            Excluir
                        </DropdownMenuItem>
                    </DropdownMenuContent>
                </DropdownMenu>
            </div>

            <div className="aspect-[4/3] relative overflow-hidden bg-muted">
                {pet.foto ? (
                    <img src={pet.foto.url} alt={pet.nome} className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110" />
                ) : (
                    <div className="w-full h-full flex items-center justify-center bg-slate-100">
                        <PawPrint className="w-12 h-12 text-slate-300" />
                    </div>
                )}
            </div>
            <CardContent className="p-4">
                <h3 className="text-lg font-semibold text-slate-900">{pet.nome}</h3>
                <p className="text-sm text-slate-500">{pet.raca || 'Raça desconhecida'}</p>
            </CardContent>
            <CardFooter className="p-4 pt-0">
                <Badge variant="secondary">{pet.idade !== undefined ? `${pet.idade} anos` : 'Idade N/A'}</Badge>
            </CardFooter>
        </Card>
    )
}
