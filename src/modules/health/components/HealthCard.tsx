import { Card, CardContent, CardHeader, CardTitle } from '@/shared/ui/card'
import { CheckCircle, XCircle, RefreshCw, AlertCircle } from 'lucide-react'
import { cn } from '@/core/utils/cn'
import { HealthResponse } from '@/modules/health/types/health.types'
import { Skeleton } from '@/shared/ui/skeleton'

interface HealthCardProps {
    title: string
    data?: HealthResponse
    duration?: number
    isLoading: boolean
    isError: boolean
    error?: Error | null
    onRetry?: () => void
}

export const HealthCard = ({
    title,
    data,
    duration,
    isLoading,
    isError,
    onRetry,
}: HealthCardProps) => {
    if (isLoading) {
        return (
            <Card>
                <CardHeader className="p-3">
                    <Skeleton className="h-6 w-1/2" />
                </CardHeader>
                <CardContent className="p-3 pt-0">
                    <Skeleton className="h-16 w-full mb-2" />
                    <Skeleton className="h-3 w-full" />
                </CardContent>
            </Card>
        )
    }

    if (isError) {
        return (
            <Card className="border-red-200 bg-red-50">
                <CardHeader className="p-3">
                    <CardTitle className="flex items-center gap-2 text-red-700 text-sm">
                        <XCircle className="h-4 w-4" />
                        {title}
                    </CardTitle>
                </CardHeader>
                <CardContent className="p-3 pt-0">
                    <div className="flex flex-col items-center justify-center text-center">
                        <AlertCircle className="h-8 w-8 text-red-500 mb-2" />
                        <p className="text-red-700 font-medium text-xs mb-2">
                            Falha
                        </p>
                        {onRetry && (
                            <button
                                onClick={onRetry}
                                className="flex items-center gap-1 px-2 py-1 bg-red-100 hover:bg-red-200 text-red-700 rounded text-xs transition-colors"
                            >
                                <RefreshCw className="h-3 w-3" />
                                Retry
                            </button>
                        )}
                    </div>
                </CardContent>
            </Card>
        )
    }

    const isUp = data?.status === 'UP'

    return (
        <Card
            className={cn(
                'border transition-all duration-300',
                isUp
                    ? 'border-green-200 bg-green-50'
                    : 'border-red-200 bg-red-50'
            )}
        >
            <CardHeader className="p-3 pb-2">
                <CardTitle
                    className={cn(
                        'flex items-center justify-between text-base',
                        isUp ? 'text-green-800' : 'text-red-800'
                    )}
                >
                    <div className="flex items-center gap-2">
                        <span>{title}</span>
                        {duration !== undefined && (
                            <span className="text-xs font-normal opacity-70 bg-white/50 px-1.5 py-0.5 rounded-full">
                                {duration}ms
                            </span>
                        )}
                    </div>
                    {isUp ? (
                        <CheckCircle className="h-5 w-5 text-green-600" />
                    ) : (
                        <XCircle className="h-5 w-5 text-red-600" />
                    )}
                </CardTitle>
            </CardHeader>
            {data?.checks && data.checks.length > 0 && (
                <CardContent className="p-3 pt-0">
                    <div className="flex flex-col gap-2">
                        <div className="mt-2 space-y-1.5">
                            <h4 className={cn('font-semibold text-[10px] uppercase tracking-wider', isUp ? 'text-green-800' : 'text-red-800')}>
                                Checks
                            </h4>
                            <div className="space-y-1">
                                {data.checks.map((check, index) => (
                                    <div
                                        key={index}
                                        className={cn(
                                            'flex items-center justify-between p-2 rounded border text-xs',
                                            check.status === 'UP'
                                                ? 'bg-green-100/50 border-green-200 text-green-800'
                                                : 'bg-red-100/50 border-red-200 text-red-800'
                                        )}
                                    >
                                        <span className="font-medium truncate max-w-[150px]">{check.name}</span>
                                        <span className={cn('text-[10px] font-bold px-1.5 py-0.5 rounded-full', check.status === 'UP' ? 'bg-green-200 text-green-800' : 'bg-red-200 text-red-800')}>
                                            {check.status}
                                        </span>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </CardContent>
            )}
        </Card>
    )
}
