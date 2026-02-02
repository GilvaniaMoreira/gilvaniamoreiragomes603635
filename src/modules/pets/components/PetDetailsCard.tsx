import { Card } from "@/shared/ui/card"
import { Badge } from "@/shared/ui/badge"
import { PawPrint, Calendar, Info } from "lucide-react"
import type { PetResponseCompletoDto } from "../types/pet.types"
import { EntityProfileCard, EntityInfoItem } from "@/shared/components/EntityProfileCard"

interface PetDetailsCardProps {
    pet: PetResponseCompletoDto
}

export function PetDetailsCard({ pet }: PetDetailsCardProps) {
    const infoItems: EntityInfoItem[] = [
        {
            icon: Info,
            label: "Raça",
            value: pet.raca || 'Não informada'
        },
        {
            icon: Calendar,
            label: "Idade",
            value: pet.idade !== undefined ? `${pet.idade} anos` : 'Não informada'
        }
    ]

    const badges = pet.raca ? [<Badge key="raca" variant="secondary">{pet.raca}</Badge>] : []

    return (
        <EntityProfileCard
            title={pet.nome}
            imageUrl={pet.foto?.url}
            imageAlt={pet.nome}
            fallbackIcon={PawPrint}
            infoItems={infoItems}
            badges={badges}
        />
    )
}
