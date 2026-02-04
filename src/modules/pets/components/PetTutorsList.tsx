import { Card, CardContent, CardHeader, CardTitle } from "@/shared/ui/card"
import { Button } from "@/shared/ui/button"
import { Users, Phone } from "lucide-react"
import type { TutorSimplificadoDto } from "../types/pet.types"
import { Link } from "react-router-dom"
import { Avatar, AvatarFallback } from "@/shared/ui/avatar"
import { maskUtils } from "@/core/utils/mask.utils"

interface PetTutorsListProps {
    tutors: TutorSimplificadoDto[]
}

export function PetTutorsList({ tutors }: PetTutorsListProps) {
    if (!tutors || tutors.length === 0) {
        return (
            <Card className="border-dashed">
                <CardContent className="flex flex-col items-center justify-center gap-2 p-8 text-center">
                    <div className="flex h-12 w-12 items-center justify-center rounded-full bg-muted">
                        <Users className="h-6 w-6 text-muted-foreground" />
                    </div>
                    <div className="space-y-1">
                        <h3 className="font-semibold">Nenhum tutor vinculado</h3>
                        <p className="text-sm text-muted-foreground">
                            Este pet ainda não possui tutores responsáveis.
                        </p>
                    </div>
                </CardContent>
            </Card>
        )
    }

    return (
        <div className="flex flex-col gap-4">
            {tutors.map((tutor) => (
                <div key={tutor.id} className="w-full">
                    <Card className="hover:border-primary/50 transition-colors">
                        <CardHeader className="flex flex-row items-center gap-4 p-4">
                            <Avatar className="h-10 w-10">
                                <AvatarFallback>{tutor.nome.substring(0, 2).toUpperCase()}</AvatarFallback>
                            </Avatar>
                            <div className="grid gap-1 flex-1">
                                <CardTitle className="text-base font-semibold leading-none">
                                    {tutor.nome}
                                </CardTitle>
                                <div className="flex items-center text-sm text-muted-foreground">
                                    <Phone className="mr-1 h-3 w-3" />
                                    {maskUtils.phone(tutor.telefone) || "Sem telefone"}
                                </div>
                            </div>
                            <Button variant="outline" size="sm" asChild>
                                <Link to={`/tutors/${tutor.id}`}>
                                    Ver Detalhes
                                </Link>
                            </Button>
                        </CardHeader>
                    </Card>
                </div>
            ))}
        </div>
    )
}
