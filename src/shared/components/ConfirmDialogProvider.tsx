import { createContext, useContext, useState, ReactNode, useCallback } from "react"
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
} from "@/shared/ui/dialog"
import { Button } from "@/shared/ui/button"

interface ConfirmOptions {
    title: string
    description: string
    confirmText?: string
    cancelText?: string
    variant?: "default" | "destructive"
}

interface ConfirmDialogContextType {
    confirm: (options: ConfirmOptions) => Promise<boolean>
}

const ConfirmDialogContext = createContext<ConfirmDialogContextType | undefined>(undefined)

export function ConfirmDialogProvider({ children }: { children: ReactNode }) {
    const [open, setOpen] = useState(false)
    const [options, setOptions] = useState<ConfirmOptions>({
        title: "",
        description: "",
    })
    const [resolver, setResolver] = useState<((value: boolean) => void) | null>(null)

    const confirm = useCallback((opts: ConfirmOptions) => {
        setOptions({
            confirmText: "Confirmar",
            cancelText: "Cancelar",
            variant: "default",
            ...opts,
        })
        setOpen(true)
        return new Promise<boolean>((resolve) => {
            setResolver(() => resolve)
        })
    }, [])

    const handleConfirm = () => {
        setOpen(false)
        resolver?.(true)
    }

    const handleCancel = () => {
        setOpen(false)
        resolver?.(false)
    }

    const handleOpenChange = (isOpen: boolean) => {
        setOpen(isOpen)
        if (!isOpen) {
            resolver?.(false)
        }
    }

    return (
        <ConfirmDialogContext.Provider value={{ confirm }}>
            {children}
            <Dialog open={open} onOpenChange={handleOpenChange}>
                <DialogContent>
                    <DialogHeader>
                        <DialogTitle>{options.title}</DialogTitle>
                        <DialogDescription>{options.description}</DialogDescription>
                    </DialogHeader>
                    <DialogFooter className="gap-2 sm:gap-0">
                        <Button variant="outline" onClick={handleCancel}>
                            {options.cancelText}
                        </Button>
                        <Button variant={options.variant} onClick={handleConfirm}>
                            {options.confirmText}
                        </Button>
                    </DialogFooter>
                </DialogContent>
            </Dialog>
        </ConfirmDialogContext.Provider>
    )
}

export function useConfirm() {
    const context = useContext(ConfirmDialogContext)
    if (context === undefined) {
        throw new Error("useConfirm must be used within a ConfirmDialogProvider")
    }
    return context
}
