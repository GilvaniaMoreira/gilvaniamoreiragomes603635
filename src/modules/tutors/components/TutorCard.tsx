import { EntityCard } from "@/shared/components/EntityCard"
import { TutorResponseDto, TutorResponseComPetsDto } from "../types/tutor.types"
import { Edit, Trash2 } from "lucide-react"
import { DropdownMenuItem } from "@/shared/ui/dropdown-menu"
import { maskUtils } from "@/core/utils/mask.utils"


interface TutorCardProps {
    tutor: TutorResponseDto | TutorResponseComPetsDto
    onEdit: (tutor: TutorResponseDto) => void
    onDelete: (tutor: TutorResponseDto) => void
    onClick?: (tutor: TutorResponseDto) => void
}

export function TutorCard({ tutor, onEdit, onDelete, onClick }: TutorCardProps) {
    const photoUrl = tutor.foto?.url

    const badges = [
        { label: maskUtils.phone(tutor.telefone) || 'Sem telefone', variant: "secondary" as const }
    ]

    return (
        <EntityCard
            title={tutor.nome}
            subtitle={tutor.email || 'Sem email'}
            imageUrl={photoUrl}
            imageAlt={`Foto de ${tutor.nome}`}
            onClick={() => onClick?.(tutor)}
            badges={badges}
            actions={
                <>
                    <DropdownMenuItem onClick={(e) => { e.stopPropagation(); onEdit(tutor) }}>
                        <Edit className="mr-2 h-4 w-4" />
                        Editar
                    </DropdownMenuItem>
                    <DropdownMenuItem
                        onClick={(e) => { e.stopPropagation(); onDelete(tutor) }}
                        className="text-red-600 focus:text-red-600 focus:bg-red-50"
                    >
                        <Trash2 className="mr-2 h-4 w-4" />
                        Excluir
                    </DropdownMenuItem>
                </>
            }
        />
    )
}
