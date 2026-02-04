import { Button } from "@/shared/ui/button"
import { Loader2 } from "lucide-react"
import { ReactNode } from "react"
import { cn } from "@/core/utils/cn"

interface EntityFormLayoutProps {
    children?: ReactNode
    photoSlot?: ReactNode
    fieldsSlot?: ReactNode
    isLoading?: boolean
    submitLabel?: string
    onCancel: () => void
    onSubmit?: (e: React.FormEvent) => void // Optional manual submit handler if not using form context
    className?: string
}

export function EntityFormLayout({
    children,
    photoSlot,
    fieldsSlot,
    isLoading = false,
    submitLabel = "Salvar",
    onCancel,
    onSubmit,
    className
}: EntityFormLayoutProps) {
    return (
        <div className={cn("space-y-6", className)}>
            <div className="space-y-6">
                {(photoSlot || fieldsSlot) ? (
                    <div className="flex flex-col items-center gap-8">
                        {photoSlot && (
                            <div className="w-full max-w-sm">
                                {photoSlot}
                            </div>
                        )}
                        {fieldsSlot && (
                            <div className="w-full max-w-2xl space-y-4">
                                {fieldsSlot}
                            </div>
                        )}
                    </div>
                ) : (
                    children
                )}
            </div>

            <div className="flex gap-4 justify-end pt-4 border-t">
                <Button
                    type="button"
                    variant="outline"
                    onClick={onCancel}
                    disabled={isLoading}
                >
                    Cancelar
                </Button>
                <Button
                    type="submit"
                    disabled={isLoading}
                    onClick={onSubmit} // If defined, can be used. Otherwise button acts as submit for wrapping form
                >
                    {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                    {submitLabel}
                </Button>
            </div>
        </div>
    )
}
