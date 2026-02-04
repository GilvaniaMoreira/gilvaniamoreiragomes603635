// No imports needed from react-router-dom as backTo handles navigation via prop

import { LoadingSpinner } from "@/shared/components/LoadingSpinner"
import { ErrorState } from "@/shared/components/ErrorState"
import { Card } from "@/shared/ui/card"
import { ReactNode } from "react"
import { cn } from "@/core/utils/cn"

interface EntitySavePageProps {
    title: string
    isEditMode: boolean
    isLoading?: boolean
    error?: unknown
    onRetry?: () => void
    children: ReactNode
    backTo?: string
    className?: string
}

export function EntitySavePage({
    title,
    isEditMode,
    isLoading = false,
    error,
    onRetry,
    children,
    className,
}: EntitySavePageProps) {

    if (isEditMode && isLoading) {
        return <LoadingSpinner />
    }

    if (isEditMode && error) {
        return (
            <ErrorState
                title="Erro ao carregar"
                message={`Não foi possível carregar os dados para edição (${title}).`}
                onRetry={onRetry || (() => window.location.reload())}
            />
        )
    }

    return (
        <div className={cn("container mx-auto max-w-3xl py-6 space-y-6", className)}>
            <div className="space-y-2">
                <h1 className="text-3xl font-bold tracking-tight text-slate-900">
                    {isEditMode ? `Editar ${title}` : `Novo ${title}`}
                </h1>
                <p className="text-muted-foreground">
                    {isEditMode
                        ? `Atualize as informações de ${title.toLowerCase()} abaixo.`
                        : `Preencha os dados abaixo para cadastrar um novo ${title.toLowerCase()}.`}
                </p>
            </div>

            <Card className="p-6">
                {children}
            </Card>
        </div>
    )
}
