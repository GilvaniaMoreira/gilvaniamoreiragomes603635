import { Card, CardContent, CardHeader, CardTitle } from '@/shared/ui/card'
import { CheckCircle, XCircle, RefreshCw, AlertCircle } from 'lucide-react'
import { cn } from '@/core/utils/cn'
import { HealthCheckResult } from '@/modules/health/services/health.service'
import { Skeleton } from '@/shared/ui/skeleton'

interface HealthCardProps {
    title: string
    data?: HealthCheckResult
    isLoading: boolean
    isError: boolean
    error?: Error | null
    onRetry?: () => void
}

export const HealthCard = ({
    title,
    data,
    isLoading,
    isError,
    error,
    onRetry,
}: HealthCardProps) => {
    if (isLoading) {
        return (
            <Card>
                <CardHeader>
                    <Skeleton className="h-8 w-1/2" />
                </CardHeader>
                <CardContent>
                    <Skeleton className="h-24 w-full mb-4" />
                    <Skeleton className="h-4 w-full" />
                    <Skeleton className="h-4 w-2/3 mt-2" />
                </CardContent>
            </Card>
        )
    }

    if (isError) {
        return (
            <Card className="border-red-200 bg-red-50">
                <CardHeader>
                    <CardTitle className="flex items-center gap-2 text-red-700">
                        <XCircle className="h-6 w-6" />
                        {title}
                    </CardTitle>
                </CardHeader>
                <CardContent>
                    <div className="flex flex-col items-center justify-center p-4 text-center">
                        <AlertCircle className="h-12 w-12 text-red-500 mb-4" />
                        <p className="text-red-700 font-medium mb-4">
                            Falha ao verificar status
                        </p>
                        {error && (
                            <p className="text-sm text-red-600 mb-6 max-w-xs break-words">
                                {error.message}
                            </p>
                        )}
                        {onRetry && (
                            <button
                                onClick={onRetry}
                                className="flex items-center gap-2 px-4 py-2 bg-red-100 hover:bg-red-200 text-red-700 rounded-md transition-colors"
                            >
                                <RefreshCw className="h-4 w-4" />
                                Tentar Novamente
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
                'border-2 transition-all duration-300',
                isUp
                    ? 'border-green-200 bg-green-50'
                    : 'border-red-200 bg-red-50'
            )}
        >
            <CardHeader>
                <CardTitle
                    className={cn(
                        'flex items-center justify-between',
                        isUp ? 'text-green-800' : 'text-red-800'
                    )}
                >
                    <span>{title}</span>
                    {isUp ? (
                        <CheckCircle className="h-8 w-8 text-green-600" />
                    ) : (
                        <XCircle className="h-8 w-8 text-red-600" />
                    )}
                </CardTitle>
            </CardHeader>
            <CardContent>
                <div className="flex flex-col gap-4">
                    <div className="flex items-baseline gap-2">
                        <span
                            className={cn(
                                'text-4xl font-bold',
                                isUp ? 'text-green-700' : 'text-red-700'
                            )}
                        >
                            {data?.status}
                        </span>
                    </div>

                    {data?.checks && data.checks.length > 0 && (
                        <div className="mt-4 space-y-2">
                            <h4 className={cn('font-semibold text-sm uppercase tracking-wider', isUp ? 'text-green-800' : 'text-red-800')}>
                                Checks
                            </h4>
                            <div className="space-y-2">
                                {data.checks.map((check, index) => (
                                    <div
                                        key={index}
                                        className={cn(
                                            'flex items-center justify-between p-3 rounded-lg border',
                                            check.status === 'UP'
                                                ? 'bg-green-100/50 border-green-200 text-green-800'
                                                : 'bg-red-100/50 border-red-200 text-red-800'
                                        )}
                                    >
                                        <span className="font-medium">{check.name}</span>
                                        <span className={cn('text-xs font-bold px-2 py-1 rounded-full', check.status === 'UP' ? 'bg-green-200 text-green-800' : 'bg-red-200 text-red-800')}>
                                            {check.status}
                                        </span>
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}
                </div>
            </CardContent>
        </Card>
    )
}
