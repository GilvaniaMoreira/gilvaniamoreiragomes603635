import { Card } from "@/shared/ui/card"
import { Badge } from "@/shared/ui/badge"
import { PawPrint, Calendar, Info } from "lucide-react"
import type { PetResponseCompletoDto } from "../types/pet.types"

interface PetDetailsCardProps {
    pet: PetResponseCompletoDto
}

export function PetDetailsCard({ pet }: PetDetailsCardProps) {

    return (
        <Card className="overflow-hidden">
            <div className="grid gap-6 md:grid-cols-2 lg:gap-12">
                <div className="relative aspect-square md:aspect-video w-full overflow-hidden bg-muted flex items-center justify-center">
                    {pet.foto ? (
                        <img
                            src={pet.foto.url}
                            alt={pet.nome}
                            className="h-full w-full object-cover"
                        />
                    ) : (
                        <PawPrint className="h-20 w-20 text-muted-foreground/30" />
                    )}
                </div>

                <div className="flex flex-col justify-center gap-6 p-6 md:p-0 md:pr-6">
                    <div className="space-y-2">
                        <h2 className="text-3xl font-bold tracking-tight text-primary-blue">{pet.nome}</h2>
                        <div className="flex gap-2">
                            {pet.raca && <Badge variant="secondary">{pet.raca}</Badge>}
                        </div>
                    </div>

                    <div className="grid gap-4">
                        <div className="flex items-center gap-3">
                            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-blue-50 text-blue-600">
                                <Info className="h-5 w-5" />
                            </div>
                            <div>
                                <p className="text-sm font-medium leading-none text-muted-foreground">Raça</p>
                                <p className="text-base font-semibold">{pet.raca || 'Não informada'}</p>
                            </div>
                        </div>

                        <div className="flex items-center gap-3">
                            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-blue-50 text-blue-600">
                                <Calendar className="h-5 w-5" />
                            </div>
                            <div>
                                <p className="text-sm font-medium leading-none text-muted-foreground">Idade</p>
                                <p className="text-base font-semibold">
                                    {pet.idade !== undefined ? `${pet.idade} anos` : 'Não informada'}
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </Card>
    )
}
