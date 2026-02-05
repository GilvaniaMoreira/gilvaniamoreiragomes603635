import axios, { AxiosError, InternalAxiosRequestConfig } from 'axios';
import { httpClient, API_URL } from './client';
import {
    getAccessToken,
    getRefreshToken,
    saveTokens,
    clearTokens,
} from '../utils/token.utils';

let refreshTokenPromise: Promise<string> | null = null;

const handleLogout = () => {
    clearTokens();
    window.location.href = '/login';
};

export const setupInterceptors = () => {
    httpClient.interceptors.request.use(
        (config) => {
            const token = getAccessToken();
            if (token && config.headers) {
                config.headers.Authorization = `Bearer ${token}`;
            }
            return config;
        },
        (error) => Promise.reject(error)
    );

    httpClient.interceptors.response.use(
        (response) => response,
        async (error: AxiosError) => {
            const originalRequest = error.config as InternalAxiosRequestConfig & { _retry?: boolean };

            if (!originalRequest || !error.response) {
                return Promise.reject(error);
            }

            if (error.response.status === 401 && !originalRequest._retry) {
                originalRequest._retry = true;

                try {
                    const refreshToken = getRefreshToken();

                    if (!refreshToken) {
                        handleLogout();
                        return Promise.reject(error);
                    }
                    if (!refreshTokenPromise) {
                        refreshTokenPromise = refreshAccessToken(refreshToken);
                    }

                    const newAccessToken = await refreshTokenPromise;

                    if (originalRequest.headers) {
                        originalRequest.headers.Authorization = `Bearer ${newAccessToken}`;
                    }

                    return httpClient(originalRequest);

                } catch (refreshError) {
                    handleLogout();
                    return Promise.reject(refreshError);
                } finally {
                    refreshTokenPromise = null;
                }
            }

            return Promise.reject(error);
        }
    );
};

async function refreshAccessToken(refreshToken: string): Promise<string> {
    const refreshClient = axios.create({
        baseURL: API_URL,
        headers: {
            'Content-Type': 'application/json',
        }
    });

    const response = await refreshClient.put<{
        access_token: string;
        refresh_token: string;
    }>('/autenticacao/refresh', {}, {
        headers: {
            Authorization: `Bearer ${refreshToken}`
        }
    });

    const { access_token, refresh_token: new_refresh_token } = response.data;

    saveTokens(access_token, new_refresh_token);

    return access_token;
}