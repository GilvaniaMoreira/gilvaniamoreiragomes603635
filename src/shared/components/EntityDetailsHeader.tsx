import { Button } from "@/shared/ui/button"
import { ChevronLeft, Pencil, Trash2 } from "lucide-react"
import { useNavigate } from "react-router-dom"

interface EntityDetailsHeaderProps {
    title: string
    subtitle?: string
    backTo: string
    onEdit?: () => void
    onDelete?: () => void
    isDeleting?: boolean
}

export function EntityDetailsHeader({
    title,
    subtitle,
    backTo,
    onEdit,
    onDelete,
    isDeleting = false
}: EntityDetailsHeaderProps) {
    const navigate = useNavigate()

    return (
        <div className="flex items-start justify-between">
            <div className="flex items-center gap-4">
                <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => navigate(backTo)}
                    className="shrink-0"
                >
                    <ChevronLeft className="h-6 w-6" />
                </Button>
                <div>
                    <h1 className="text-3xl font-bold tracking-tight text-slate-900">{title}</h1>
                    {subtitle && <p className="text-muted-foreground">{subtitle}</p>}
                </div>
            </div>

            <div className="flex gap-2">
                {onEdit && (
                    <Button variant="outline" onClick={onEdit}>
                        <Pencil className="mr-2 h-4 w-4" />
                        Editar
                    </Button>
                )}
                {onDelete && (
                    <Button variant="destructive" onClick={onDelete} disabled={isDeleting}>
                        <Trash2 className="mr-2 h-4 w-4" />
                        {isDeleting ? "Excluindo..." : "Excluir"}
                    </Button>
                )}
            </div>
        </div>
    )
}
