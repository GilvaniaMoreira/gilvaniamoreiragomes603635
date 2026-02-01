import { useState, useEffect } from 'react';
import { authState, type User } from '@/core/state/auth.state';

export function useAuthState() {
    const [user, setUser] = useState<User | null>(authState.getCurrentUser());
    const [isAuthenticated, setIsAuthenticated] = useState<boolean>(authState.getIsAuthenticated());

    useEffect(() => {
        const userSub = authState.currentUser$.subscribe(setUser);
        const authSub = authState.isAuthenticated$.subscribe(setIsAuthenticated);

        return () => {
            userSub.unsubscribe();
            authSub.unsubscribe();
        };
    }, []);

    return {
        user,
        isAuthenticated,
        setUser: authState.setUser,
        clearUser: authState.clearUser
    };
}
