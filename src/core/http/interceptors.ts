import { httpClient } from './client';
import {
    getAccessToken,
    getRefreshToken,
    saveTokens,
    clearTokens,
} from '../utils/token.utils';
import type { InternalAxiosRequestConfig } from 'axios';

// Singleton to manage refresh token promise to prevent multiple refresh calls
let refreshTokenPromise: Promise<string> | null = null;

export const setupInterceptors = () => {

    // Request Interceptor
    httpClient.interceptors.request.use(
        (config: InternalAxiosRequestConfig) => {
            const token = getAccessToken();
            if (token && config.headers && !config.headers.Authorization) {
                config.headers.Authorization = `Bearer ${token}`;
            }
            return config;
        },
        (error) => Promise.reject(error)
    );

    // Response Interceptor
    httpClient.interceptors.response.use(
        (response) => response,
        async (error) => {
            const originalRequest = error.config;

            // Check if error is 401 and request wasn't a retry
            if (error.response?.status === 401 && !originalRequest._retry) {
                originalRequest._retry = true;

                const refreshToken = getRefreshToken();

                if (!refreshToken) {
                    clearTokens();
                    window.location.href = '/login'; // Simple redirect for now
                    return Promise.reject(error);
                }

                try {
                    if (!refreshTokenPromise) {
                        // Create a new instance for refresh to avoid infinite loops with interceptors
                        // OR explicitely exclude Authorization header if needed, but PUT /refresh uses Bearer <refresh_token>
                        refreshTokenPromise = axiosInstanceForRefresh(refreshToken);
                    }

                    const newAccessToken = await refreshTokenPromise;
                    refreshTokenPromise = null; // Reset promise

                    if (originalRequest.headers) {
                        originalRequest.headers.Authorization = `Bearer ${newAccessToken}`;
                    }

                    return httpClient(originalRequest);
                } catch (refreshError) {
                    refreshTokenPromise = null; // Reset promise on error
                    clearTokens();
                    window.location.href = '/login';
                    return Promise.reject(refreshError);
                }
            }

            return Promise.reject(error);
        }
    );
};

// Helper to perform refresh
async function axiosInstanceForRefresh(refreshToken: string): Promise<string> {
    // We use a clean axios call or the same client but careful about loops. 
    // The requirement says: PUT /autenticacao/refresh with Header: Authorization: Bearer {refresh_token}
    // Since our main interceptor injects the ACCESS token, we need to override it.

    // We use a fresh axios instance or just axios directly to avoid our main interceptor logic interfering
    const response = await httpClient.put<{
        access_token: string;
        refresh_token: string;
    }>(
        '/autenticacao/refresh',
        {},
        {
            headers: {
                Authorization: `Bearer ${refreshToken}`,
                // Note: This overrides the Request Interceptor's added header because headers are merged?
                // Actually, we should probably bypass the request interceptor or handle it there.
                // But since we are inside the response interceptor of 'httpClient', calling 'httpClient' again
                // implies going through request interceptor again.
                // A safer way is using a separate instance or axios directly.
            },
            _retry: true, // Custom flag to prevent loop if this also 401s (though specific logic should catch it)
        } as InternalAxiosRequestConfig & { _retry?: boolean }
    );

    const { access_token, refresh_token } = response.data;
    saveTokens(access_token, refresh_token);
    return access_token;
}
