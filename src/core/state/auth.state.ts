import { BehaviorSubject } from 'rxjs';

// Define User type based on implicit requirements (or extend later)
export interface User {
    username: string;
    // Add other fields as needed based on API response decoding or profile endpoint
    // For now, minimal to satisfy requirements
    [key: string]: unknown;
}

// Initial state
const token = localStorage.getItem('pet_manager_access_token');
const initialUser = token ? { username: 'User' } : null; // Simple check, ideally decode token
const currentUserSubject = new BehaviorSubject<User | null>(initialUser);
const isAuthenticatedSubject = new BehaviorSubject<boolean>(!!token);

export const authState = {
    currentUser$: currentUserSubject.asObservable(),
    isAuthenticated$: isAuthenticatedSubject.asObservable(),

    setUser: (user: User | null) => {
        currentUserSubject.next(user);
        isAuthenticatedSubject.next(!!user);
    },

    getCurrentUser: () => currentUserSubject.value,
    getIsAuthenticated: () => isAuthenticatedSubject.value,

    clearUser: () => {
        currentUserSubject.next(null);
        isAuthenticatedSubject.next(false);
    }
};
