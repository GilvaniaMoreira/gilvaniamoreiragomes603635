export type HealthStatus = 'UP' | 'DOWN'

export interface HealthCheckData {
    [key: string]: HealthStatus | string | number | boolean | undefined
}

export interface HealthCheckItem {
    name: string
    status: HealthStatus
    data?: HealthCheckData
}

export interface HealthResponse {
    status: HealthStatus
    checks?: HealthCheckItem[]
}
