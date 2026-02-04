import { httpClient } from '@/core/http/client'
import { HealthResponse } from '../types/health.types'

class HealthService {
    async checkLiveness(): Promise<HealthResponse> {
        const response = await httpClient.get<HealthResponse>('/q/health/live')
        return response.data
    }

    async checkReadiness(): Promise<HealthResponse> {
        const response = await httpClient.get<HealthResponse>('/q/health/ready')
        return response.data
    }
}

export const healthService = new HealthService()
