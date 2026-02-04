import { httpClient } from '@/core/http/client'

export interface HealthCheck {
    name: string
    status: 'UP' | 'DOWN'
    data?: Record<string, unknown>
}

export interface HealthCheckResult {
    status: 'UP' | 'DOWN'
    checks?: HealthCheck[]
}

class HealthService {
    async checkLiveness(): Promise<HealthCheckResult> {
        const response = await httpClient.get<HealthCheckResult>('/q/health/live')
        return response.data
    }

    async checkReadiness(): Promise<HealthCheckResult> {
        const response = await httpClient.get<HealthCheckResult>('/q/health/ready')
        return response.data
    }
}

export const healthService = new HealthService()
