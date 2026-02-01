import type { ApiError } from '../types/types';
import { AxiosError } from 'axios';

interface ErrorResponse {
    message?: string;
    errors?: Record<string, string[]>;
}

export const handleApiError = (error: unknown): ApiError => {
    if (error instanceof AxiosError) {
        if (error.response) {
            // Server responded with a status code outside of 2xx
            const data = error.response.data as ErrorResponse;
            return {
                message: data.message || 'Ocorreu um erro na requisição.',
                statusCode: error.response.status,
                errors: data.errors,
            };
        } else if (error.request) {
            // Request was made but no response received
            return {
                message: 'Não foi possível conectar ao servidor. Verifique sua conexão.',
                statusCode: 0,
            };
        }
    }

    // Generic fallback
    return {
        message: error instanceof Error ? error.message : 'Erro desconhecido.',
    };
};
