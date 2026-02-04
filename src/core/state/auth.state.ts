import { BehaviorSubject } from 'rxjs';

export interface User {
    username: string;

    [key: string]: unknown;
}

const token = localStorage.getItem('pet_manager_access_token');
const initialUser = token ? { username: 'User' } : null;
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
