import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuthState } from './useAuthState';
import { authService } from '@/modules/auth/services/auth.service';
import type { AuthRequestDto } from '../types/auth.dto';
import { handleApiError } from '@/core/utils/error.utils';
import { toast } from 'sonner';

export function useAuth() {
    const { user, isAuthenticated } = useAuthState();
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const navigate = useNavigate();

    const login = async (credentials: AuthRequestDto) => {
        setIsLoading(true);
        setError(null);
        try {
            await authService.login(credentials);
            toast.success('Login realizado com sucesso!');
        } catch (err) {
            const apiError = handleApiError(err);
            toast.error(apiError.message || 'Falha no login. Verifique suas credenciais.');
            setError(apiError.message);
            throw err;
        } finally {
            setIsLoading(false);
        }
    };

    const logout = async () => {
        setIsLoading(true);
        try {
            await authService.logout();
            navigate('/login');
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
