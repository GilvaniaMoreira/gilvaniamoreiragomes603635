import { Navigate, Outlet } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import { useSessionManager } from '../hooks/useSessionManager';

export function ProtectedRoute() {
    const { isAuthenticated, isLoading } = useAuth();
    useSessionManager();

    if (isLoading) {
        // Or a proper loading spinner component
        return <div className="flex h-screen items-center justify-center">Carregando...</div>;
    }

    if (!isAuthenticated) {
        return <Navigate to="/login" replace />;
    }

    return <Outlet />;
}
