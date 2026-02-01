import { useState } from 'react';
import { useAuthState } from './useAuthState';
import { authFacade } from '@/core/facade/auth.facade';
import type { AuthRequestDto } from '../types/auth.dto';
import { handleApiError } from '@/core/utils/error.utils';

export function useAuth() {
    const { user, isAuthenticated } = useAuthState();
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const login = async (credentials: AuthRequestDto) => {
        setIsLoading(true);
        setError(null);
        try {
            await authFacade.login(credentials);
            // State is updated automatically via BehaviorSubject in AuthService
        } catch (err) {
            const apiError = handleApiError(err);
            setError(apiError.message);
            throw err; // Re-throw for UI handling if needed
        } finally {
            setIsLoading(false);
        }
    };

    const logout = async () => {
        setIsLoading(true);
        try {
            await authFacade.logout();
        } catch (err) {
            console.error('Logout failed', err);
        } finally {
            setIsLoading(false);
        }
    };

    return {
        user,
        isAuthenticated,
        login,
        logout,
        isLoading,
        error,
    };
}
