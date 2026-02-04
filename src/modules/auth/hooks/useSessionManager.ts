import { useEffect, useRef, useCallback } from 'react';
import { authService } from '@/modules/auth/services/auth.service';
import { useAuthState } from '@/modules/auth/hooks/useAuthState';

// Config
const REFRESH_INTERVAL = 4 * 60 * 1000; // 10 minutes (assuming 15m expiry)
const INACTIVITY_TIMEOUT = 30 * 60 * 1000; // 30 minutes

export function useSessionManager() {
    const { isAuthenticated } = useAuthState();
    const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
    const refreshIntervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

    const logoutUser = useCallback(() => {
        authService.logout();
    }, []);

    const resetInactivityTimer = useCallback(() => {
        if (timeoutRef.current) {
            clearTimeout(timeoutRef.current);
        }
        if (isAuthenticated) {
            timeoutRef.current = setTimeout(logoutUser, INACTIVITY_TIMEOUT);
        }
    }, [isAuthenticated, logoutUser]);

    // Handle Inactivity
    useEffect(() => {
        if (!isAuthenticated) return;

        const events = ['mousedown', 'keydown', 'scroll', 'touchstart'];

        const handleActivity = () => {
            resetInactivityTimer();
        };

        // Initial set
        resetInactivityTimer();

        events.forEach(event => {
            window.addEventListener(event, handleActivity);
        });

        return () => {
            if (timeoutRef.current) {
                clearTimeout(timeoutRef.current);
            }
            events.forEach(event => {
                window.removeEventListener(event, handleActivity);
            });
        };
    }, [isAuthenticated, resetInactivityTimer]);

    // Handle Periodic Refresh
    useEffect(() => {
        if (!isAuthenticated) return;

        const refreshAuth = async () => {
            try {
                await authService.refresh();
            } catch (error) {
                console.error('Failed to refresh token automatically', error);
                // If refresh fails (e.g. 401), the interceptor will likely handle it or we can force logout
            }
        };

        refreshIntervalRef.current = setInterval(refreshAuth, REFRESH_INTERVAL);

        return () => {
            if (refreshIntervalRef.current) {
                clearInterval(refreshIntervalRef.current);
            }
        };
    }, [isAuthenticated]);
}
