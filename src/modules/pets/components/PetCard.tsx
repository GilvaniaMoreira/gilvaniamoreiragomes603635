import { Card, CardContent, CardFooter } from "@/shared/ui/card"
import { Badge } from "@/shared/ui/badge"
import type { PetResponseDto } from "../types/pet.types"
import { useNavigate } from "react-router-dom"
import { PawPrint } from "lucide-react"

interface PetCardProps {
    pet: PetResponseDto
}

export function PetCard({ pet }: PetCardProps) {
    const navigate = useNavigate()

    return (
        <Card
            className="overflow-hidden cursor-pointer transition-all duration-200 hover:shadow-lg hover:scale-[1.02] rounded-xl group"
            onClick={() => navigate(`/pets/${pet.id}`)}
        >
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
