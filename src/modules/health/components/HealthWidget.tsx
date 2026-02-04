import { useState } from 'react'
import { useQuery } from '@tanstack/react-query'
import { HeartPulse, RefreshCw } from 'lucide-react'
import { Button } from '@/shared/ui/button'
import {
    Popover,
    PopoverContent,
    PopoverTrigger,
} from '@/shared/ui/popover'
import { healthService } from '@/modules/health/services/health.service'
import { HealthCard } from './HealthCard'
import { cn } from '@/core/utils/cn'

export const HealthWidget = () => {
    const [isRefreshing, setIsRefreshing] = useState(false)
    const [isOpen, setIsOpen] = useState(false)

    const {
        data: livenessData,
        isLoading: isLivenessLoading,
        isError: isLivenessError,
        error: livenessError,
        refetch: refetchLiveness,
    } = useQuery({
        queryKey: ['health', 'liveness'],
        queryFn: async () => {
            const start = Date.now()
            const result = await healthService.checkLiveness()
            const end = Date.now()
            return { ...result, duration: end - start }
        },
        refetchInterval: 30000,
        retry: 1,
        enabled: isOpen, // Only fetch when open
    })

    const {
        data: readinessData,
        isLoading: isReadinessLoading,
        isError: isReadinessError,
        error: readinessError,
        refetch: refetchReadiness,
    } = useQuery({
        queryKey: ['health', 'readiness'],
        queryFn: async () => {
            const start = Date.now()
            const result = await healthService.checkReadiness()
            const end = Date.now()
            return { ...result, duration: end - start }
        },
        refetchInterval: 30000,
        retry: 1,
        enabled: isOpen, // Only fetch when open
    })

    const handleRefresh = async () => {
        setIsRefreshing(true)
        await Promise.all([refetchLiveness(), refetchReadiness()])
        setTimeout(() => setIsRefreshing(false), 500)
    }

    // Determine overall status color for the button
    const isHealthy =
        livenessData?.status === 'UP' &&
        readinessData?.status === 'UP' &&
        !isLivenessError &&
        !isReadinessError

    const hasError = isLivenessError || isReadinessError || livenessData?.status === 'DOWN' || readinessData?.status === 'DOWN'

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
                            disabled={isRefreshing || isLivenessLoading || isReadinessLoading}
                            className="h-8 w-8 p-0"
                        >
                            <RefreshCw className={cn("h-4 w-4", isRefreshing && "animate-spin")} />
                        </Button>
                    </div>

                    <div className="p-4 space-y-4 max-h-[60vh] overflow-y-auto">
                        <HealthCard
                            title="Liveness"
                            data={livenessData}
                            duration={livenessData?.duration}
                            isLoading={isLivenessLoading}
                            isError={isLivenessError}
                            error={livenessError}
                            onRetry={refetchLiveness}
                        />
                        <HealthCard
                            title="Readiness"
                            data={readinessData}
                            duration={readinessData?.duration}
                            isLoading={isReadinessLoading}
                            isError={isReadinessError}
                            error={readinessError}
                            onRetry={refetchReadiness}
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
