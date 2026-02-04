import { useState } from 'react'
import { useHealth } from '../hooks/useHealth'
import { HeartPulse, RefreshCw } from 'lucide-react'
import { Button } from '@/shared/ui/button'
import {
    Popover,
    PopoverContent,
    PopoverTrigger,
} from '@/shared/ui/popover'
import { HealthCard } from './HealthCard'
import { cn } from '@/core/utils/cn'

export const HealthWidget = () => {
    const [isRefreshing, setIsRefreshing] = useState(false)
    const [isOpen, setIsOpen] = useState(false)

    const { liveness, readiness, refetchAll } = useHealth(isOpen)

    const handleRefresh = async () => {
        setIsRefreshing(true)
        await refetchAll()
        setTimeout(() => setIsRefreshing(false), 500)
    }

    // Determine overall status color for the button
    const isHealthy =
        liveness.data?.status === 'UP' &&
        readiness.data?.status === 'UP' &&
        !liveness.isError &&
        !readiness.isError

    const hasError = liveness.isError || readiness.isError || liveness.data?.status === 'DOWN' || readiness.data?.status === 'DOWN'

    return (
        <div className="fixed bottom-4 left-4 z-50">
            <Popover open={isOpen} onOpenChange={setIsOpen}>
                <PopoverTrigger asChild>
                    <Button
                        variant="outline"
                        size="icon"
                        className={cn(
                            "h-12 w-12 rounded-full shadow-lg transition-all duration-300",
                            isOpen ? "scale-110" : "hover:scale-105",
                            isHealthy && "bg-green-100 text-green-700 border-green-200 hover:bg-green-200 hover:text-green-800",
                            hasError && "bg-red-100 text-red-700 border-red-200 hover:bg-red-200 hover:text-red-800 animate-pulse",
                            !isHealthy && !hasError && "bg-white"
                        )}
                    >
                        <HeartPulse className="h-6 w-6" />
                    </Button>
                </PopoverTrigger>
                <PopoverContent
                    className="w-[280px] md:w-[320px] p-0 mb-4 ml-4"
                    side="top"
                    align="start"
                >
                    <div className="p-4 border-b flex items-center justify-between bg-slate-50 rounded-t-lg">
                        <div>
                            <h3 className="font-semibold text-sm text-slate-900">Health Check</h3>
                            <p className="text-xs text-slate-500">Status do sistema</p>
                        </div>
                        <Button
                            variant="ghost"
                            size="sm"
                            onClick={handleRefresh}
                            disabled={isRefreshing || liveness.isLoading || readiness.isLoading}
                            className="h-8 w-8 p-0"
                        >
                            <RefreshCw className={cn("h-4 w-4", isRefreshing && "animate-spin")} />
                        </Button>
                    </div>

                    <div className="p-4 space-y-4 max-h-[60vh] overflow-y-auto">
                        <HealthCard
                            title="Liveness"
                            data={liveness.data}
                            duration={liveness.duration}
                            isLoading={liveness.isLoading}
                            isError={liveness.isError}
                            error={liveness.error}
                            onRetry={liveness.refetch}
                        />
                        <HealthCard
                            title="Readiness"
                            data={readiness.data}
                            duration={readiness.duration}
                            isLoading={readiness.isLoading}
                            isError={readiness.isError}
                            error={readiness.error}
                            onRetry={readiness.refetch}
                        />
                    </div>
                    <div className="p-2 border-t bg-slate-50 rounded-b-lg text-center">
                        <span className="text-[10px] text-slate-400">Atualização automática: 30s</span>
                    </div>
                </PopoverContent>
            </Popover>
        </div>
    )
}
