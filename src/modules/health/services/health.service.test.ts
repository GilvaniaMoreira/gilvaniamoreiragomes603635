import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { healthService } from './health.service';
import { httpClient } from '@/core/http/client';

// Mock the httpClient
vi.mock('@/core/http/client', () => ({
    httpClient: {
        get: vi.fn(),
    },
}));

describe('HealthService', () => {
    beforeEach(() => {
        vi.clearAllMocks();
    });

    afterEach(() => {
        vi.resetAllMocks();
    });

    describe('checkLiveness', () => {
        it('should check liveness', async () => {
            const mockResponse = { data: { status: 'UP', checks: [] } };
            (httpClient.get as any).mockResolvedValue(mockResponse);

            const result = await healthService.checkLiveness();

            expect(httpClient.get).toHaveBeenCalledWith('/q/health/live');
            expect(result).toEqual(mockResponse.data);
        });
    });

    describe('checkReadiness', () => {
        it('should check readiness', async () => {
            const mockResponse = { data: { status: 'UP', checks: [] } };
            (httpClient.get as any).mockResolvedValue(mockResponse);

            const result = await healthService.checkReadiness();

            expect(httpClient.get).toHaveBeenCalledWith('/q/health/ready');
            expect(result).toEqual(mockResponse.data);
        });
    });
});
