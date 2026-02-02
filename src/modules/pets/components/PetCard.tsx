import { useNavigate } from "react-router-dom"
import { Pencil, Trash2, PawPrint } from "lucide-react"
import { DropdownMenuItem } from "@/shared/ui/dropdown-menu"
import { useConfirm } from "@/shared/components/ConfirmDialogProvider"
import { petFacade } from "@/core/facade/pet.facade"
import { toast } from "sonner"
import { useQueryClient } from "@tanstack/react-query"
import { EntityCard } from "@/shared/components/EntityCard"
import type { PetResponseDto } from "../types/pet.types"

interface PetCardProps {
    pet: PetResponseDto
}

export function PetCard({ pet }: PetCardProps) {
    const navigate = useNavigate()
    const { confirm } = useConfirm()
    const queryClient = useQueryClient()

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

    const actions = (
        <>
            <DropdownMenuItem onClick={handleEdit}>
                <Pencil className="mr-2 h-4 w-4" />
                Editar
            </DropdownMenuItem>
            <DropdownMenuItem onClick={handleDelete} className="text-red-600 focus:text-red-600">
                <Trash2 className="mr-2 h-4 w-4" />
                Excluir
            </DropdownMenuItem>
        </>
    )

    // Custom image area to match previous design aspect ratio
    const customImageArea = (
        <div className="aspect-[4/3] relative overflow-hidden bg-muted">
            {pet.foto ? (
                <img src={pet.foto.url} alt={pet.nome} className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110" />
            ) : (
                <div className="w-full h-full flex items-center justify-center bg-slate-100">
                    <PawPrint className="w-12 h-12 text-slate-300" />
                </div>
            )}
        </div>
    )

    return (
        <EntityCard
            title={pet.nome}
            subtitle={pet.raca || 'Raça desconhecida'}
            imageAlt={pet.nome}
            actions={actions}
            customImageArea={customImageArea}
            onClick={() => navigate(`/pets/${pet.id}`)}
            badges={[{ label: pet.idade !== undefined ? `${pet.idade} anos` : 'Idade N/A', variant: "secondary" }]}
        />
    )
}
