import { Inbox } from "lucide-react";
import { Button } from "@/shared/ui/button";

interface EmptyStateProps {
    title?: string;
    description?: string;
    actionLabel?: string;
    onAction?: () => void;
}

export function EmptyState({
    title = "Nenhum dado encontrado",
    description = "Comece adicionando um novo registro.",
    actionLabel,
    onAction,
}: EmptyStateProps) {
    return (
        <div className="flex flex-col items-center justify-center h-64 text-center p-8 border rounded-lg border-dashed border-gray-300 bg-gray-50/50">
            <div className="bg-gray-100 p-4 rounded-full mb-4">
                <Inbox className="h-8 w-8 text-gray-400" />
            </div>
            <h3 className="text-lg font-semibold text-gray-900 mb-1">{title}</h3>
            <p className="text-gray-500 mb-6 max-w-sm">{description}</p>
            {actionLabel && onAction && (
                <Button onClick={onAction}>{actionLabel}</Button>
            )}
        </div>
    );
}
