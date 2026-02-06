import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { authService } from './auth.service';
import { httpClient } from '@/core/http/client';
import { authState } from '@/core/state/auth.state';
import { saveTokens, clearTokens, getRefreshToken } from '@/core/utils/token.utils';

// Mocks
vi.mock('@/core/http/client', () => ({
    httpClient: {
        post: vi.fn(),
        put: vi.fn(),
    },
}));

vi.mock('@/core/state/auth.state', () => ({
    authState: {
        setUser: vi.fn(),
        clearUser: vi.fn(),
    },
}));

vi.mock('@/core/utils/token.utils', () => ({
    saveTokens: vi.fn(),
    clearTokens: vi.fn(),
    getRefreshToken: vi.fn(),
}));

describe('AuthService', () => {
    beforeEach(() => {
        vi.clearAllMocks();
    });

    afterEach(() => {
        vi.resetAllMocks();
    });

    describe('login', () => {
        it('should login, save tokens and set user', async () => {
            const credentials = { username: 'test', password: 'password' };
            const mockResponse = {
                data: {
                    access_token: 'access123',
                    refresh_token: 'refresh123',
                    type: 'Bearer',
                    expiration: 'never'
                }
            };
            (httpClient.post as any).mockResolvedValue(mockResponse);

            const result = await authService.login(credentials);

            expect(httpClient.post).toHaveBeenCalledWith('/autenticacao/login', credentials);
            expect(saveTokens).toHaveBeenCalledWith('access123', 'refresh123');
            expect(authState.setUser).toHaveBeenCalledWith({ username: 'test' });
            expect(result).toEqual(mockResponse.data);
        });
    });

    describe('logout', () => {
        it('should clear tokens and clear user', async () => {
            await authService.logout();

            expect(clearTokens).toHaveBeenCalled();
            expect(authState.clearUser).toHaveBeenCalled();
        });
    });

    describe('refresh', () => {
        it('should refresh token using existing refresh token', async () => {
            (getRefreshToken as any).mockReturnValue('old_refresh_token');
            const mockResponse = {
                data: {
                    access_token: 'new_access',
                    refresh_token: 'new_refresh',
                    type: 'Bearer',
                    expiration: 'never'
                }
            };
            (httpClient.put as any).mockResolvedValue(mockResponse);

            const result = await authService.refresh();

            expect(getRefreshToken).toHaveBeenCalled();
            expect(httpClient.put).toHaveBeenCalledWith(
                '/autenticacao/refresh',
                {},
                { headers: { Authorization: 'Bearer old_refresh_token' } }
            );
            expect(saveTokens).toHaveBeenCalledWith('new_access', 'new_refresh');
            expect(result).toEqual(mockResponse.data);
        });

        it('should throw error if no refresh token available', async () => {
            (getRefreshToken as any).mockReturnValue(null);

            await expect(authService.refresh()).rejects.toThrow('No refresh token available');
            expect(httpClient.put).not.toHaveBeenCalled();
        });
    });
});
