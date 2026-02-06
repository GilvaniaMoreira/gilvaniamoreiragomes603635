import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen, waitFor } from '@/tests/utils/test-utils';
import { LoginForm } from './LoginForm';
import { useAuth } from '../hooks/useAuth';
import userEvent from '@testing-library/user-event';

vi.mock('../hooks/useAuth', () => ({
    useAuth: vi.fn(),
}));

describe('LoginForm', () => {
    const mockLogin = vi.fn();
    const user = userEvent.setup();

    beforeEach(() => {
        vi.clearAllMocks();
        (useAuth as any).mockReturnValue({
            login: mockLogin,
            isLoading: false,
        });
    });

    it('should render form fields', () => {
        render(<LoginForm />);
        expect(screen.getByLabelText(/usuário/i)).toBeInTheDocument();
        expect(screen.getByLabelText(/senha/i)).toBeInTheDocument();
        expect(screen.getByRole('button', { name: /entrar/i })).toBeInTheDocument();
    });

    it('should validate required fields', async () => {
        render(<LoginForm />);
        const submitButton = screen.getByRole('button', { name: /entrar/i });

        await user.click(submitButton);

        await waitFor(() => {
            expect(mockLogin).not.toHaveBeenCalled();
        });
    });

    it('should call login on valid submission', async () => {
        render(<LoginForm />);

        await user.type(screen.getByLabelText(/usuário/i), 'testuser');
        await user.type(screen.getByLabelText(/senha/i), 'password123');
        await user.click(screen.getByRole('button', { name: /entrar/i }));

        await waitFor(() => {
            expect(mockLogin).toHaveBeenCalledWith({
                username: 'testuser',
                password: 'password123'
            });
        });
    });

    it('should disable button when loading', () => {
        (useAuth as any).mockReturnValue({
            login: mockLogin,
            isLoading: true,
        });

        render(<LoginForm />);
        expect(screen.getByRole('button', { name: /entrando/i })).toBeDisabled();
    });
});
