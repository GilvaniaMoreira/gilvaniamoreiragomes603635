import { httpClient } from '@/core/http/client';
import { authState } from '@/core/state/auth.state';
import { saveTokens, clearTokens, getRefreshToken } from '@/core/utils/token.utils';
import type { AuthRequestDto, AuthResponseDto } from '../types/auth.dto';
import type { User } from '@/core/state/auth.state'; // Assuming User type is exported or defining it properly

export class AuthService {
    async login(credentials: AuthRequestDto): Promise<AuthResponseDto> {
        const response = await httpClient.post<AuthResponseDto>('/autenticacao/login', credentials);
        const data = response.data;

        saveTokens(data.access_token, data.refresh_token);

        // Decode user from token or fetch profile. For now, we'll create a basic user object
        // In a real app, you might decode the JWT or call a /me endpoint
        const user: User = { username: credentials.username };
        authState.setUser(user);

        return data;
    }

    async logout(): Promise<void> {
        clearTokens();
        authState.clearUser();
        // Optional: Call API to invalidate token if backend supports it
        // await httpClient.post('/autenticacao/logout');
        window.location.href = '/login';
    }

    async refresh(): Promise<AuthResponseDto> {
        const refreshToken = getRefreshToken();
        if (!refreshToken) {
            throw new Error('No refresh token available');
        }

        const response = await httpClient.put<AuthResponseDto>('/autenticacao/refresh', {}, {
            headers: {
                Authorization: `Bearer ${refreshToken}`
            }
        });

        const data = response.data;
        saveTokens(data.access_token, data.refresh_token);
        return data;
    }
}

export const authService = new AuthService();
