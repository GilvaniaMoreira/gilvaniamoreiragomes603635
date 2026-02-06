import { describe, it, expect, beforeEach, afterEach, vi } from 'vitest';
import {
    saveTokens,
    getAccessToken,
    getRefreshToken,
    clearTokens,
    isTokenExpired,
} from '@/core/utils/token.utils';

describe('Token Utils', () => {
    const mockAccess = 'access.token.jwt';
    const mockRefresh = 'refresh.token.jwt';

    beforeEach(() => {
        localStorage.clear();

    });

    afterEach(() => {
        localStorage.clear();
        vi.restoreAllMocks();
    });

    it('should save tokens to localStorage', () => {
        saveTokens(mockAccess, mockRefresh);
        expect(localStorage.getItem('pet_manager_access_token')).toBe(mockAccess);
        expect(localStorage.getItem('pet_manager_refresh_token')).toBe(mockRefresh);
    });

    it('should retrieve tokens from localStorage', () => {
        localStorage.setItem('pet_manager_access_token', mockAccess);
        localStorage.setItem('pet_manager_refresh_token', mockRefresh);

        expect(getAccessToken()).toBe(mockAccess);
        expect(getRefreshToken()).toBe(mockRefresh);
    });

    it('should clear tokens from localStorage', () => {
        localStorage.setItem('pet_manager_access_token', mockAccess);
        localStorage.setItem('pet_manager_refresh_token', mockRefresh);

        clearTokens();

        expect(localStorage.getItem('pet_manager_access_token')).toBeNull();
        expect(localStorage.getItem('pet_manager_refresh_token')).toBeNull();
    });

    it('should detect expired token', () => {
        const expiredToken = 'header.eyJleHAiOjEwMDB9.signature';
        expect(isTokenExpired(expiredToken)).toBe(true);
    });

    it('should detect valid token', () => {

        const futureExp = Math.floor(Date.now() / 1000) + 3600; // 1 hour from now
        const payload = JSON.stringify({ exp: futureExp });
        const base64 = btoa(payload);
        const validToken = `header.${base64}.signature`;

        expect(isTokenExpired(validToken)).toBe(false);
    });
});
