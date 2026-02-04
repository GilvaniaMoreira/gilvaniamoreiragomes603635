export interface HealthHookResult<T> {
    data: T | undefined
    duration?: number
    isLoading: boolean
    isError: boolean
    error: Error | null
    refetch: () => void
}

import { useQuery } from '@tanstack/react-query'
import { healthService } from '../services/health.service'

export const useHealth = (enabled: boolean = true) => {
    const livenessQuery = useQuery({
        queryKey: ['health', 'liveness'],
        queryFn: async () => {
            const start = Date.now()
            const result = await healthService.checkLiveness()
            const end = Date.now()
            return { ...result, duration: end - start }
        },
        refetchInterval: 30000,
        retry: 1,
        enabled,
    })

    const readinessQuery = useQuery({
        queryKey: ['health', 'readiness'],
        queryFn: async () => {
            const start = Date.now()
            const result = await healthService.checkReadiness()
            const end = Date.now()
            return { ...result, duration: end - start }
        },
        refetchInterval: 30000,
        retry: 1,
        enabled,
    })

    return {
        liveness: {
            data: livenessQuery.data,
            duration: livenessQuery.data?.duration,
            isLoading: livenessQuery.isLoading,
            isError: livenessQuery.isError,
            error: livenessQuery.error,
            refetch: livenessQuery.refetch,
        },
        readiness: {
            data: readinessQuery.data,
            duration: readinessQuery.data?.duration,
            isLoading: readinessQuery.isLoading,
            isError: readinessQuery.isError,
            error: readinessQuery.error,
            refetch: readinessQuery.refetch,
        },
        refetchAll: async () => {
            await Promise.all([livenessQuery.refetch(), readinessQuery.refetch()])
        }

    }
}
