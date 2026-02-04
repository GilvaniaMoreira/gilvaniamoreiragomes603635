import { EntityProfileCard, EntityInfoItem } from "@/shared/components/EntityProfileCard"
import { Phone, Mail, MapPin, FileBadge, User } from "lucide-react"
import { maskUtils } from "@/core/utils/mask.utils"
import { TutorResponseDto, TutorResponseComPetsDto } from "../types/tutor.types"

interface TutorDetailsCardProps {
    tutor: TutorResponseDto | TutorResponseComPetsDto
}

export function TutorDetailsCard({ tutor }: TutorDetailsCardProps) {
    const infoItems: EntityInfoItem[] = [
        { icon: Phone, label: "Telefone", value: maskUtils.phone(tutor.telefone) || 'N/A' },
        { icon: Mail, label: "Email", value: tutor.email || 'N/A' },
        { icon: MapPin, label: "Endereço", value: tutor.endereco || 'N/A' },
        { icon: FileBadge, label: "CPF", value: maskUtils.cpf(tutor.cpf) || 'N/A' }
    ]

    return (
        <EntityProfileCard
            title={tutor.nome}
            imageUrl={tutor.foto?.url}
            imageAlt={tutor.nome}
            fallbackIcon={User}
            badges={[<span key="role" className="text-sm text-muted-foreground">Tutor</span>]}
            infoItems={infoItems}
            className="mt-0"
        />
    )
}
