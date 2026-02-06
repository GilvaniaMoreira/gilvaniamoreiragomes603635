import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen, waitFor } from '@/tests/utils/test-utils';
import { TutorForm } from './TutorForm';
import userEvent from '@testing-library/user-event';

// Mock useNavigate
const mockNavigate = vi.fn();
vi.mock('react-router-dom', async () => {
    const actual = await vi.importActual('react-router-dom');
    return {
        ...actual,
        useNavigate: () => mockNavigate,
    };
});

describe('TutorForm', () => {
    const mockSubmit = vi.fn();
    const user = userEvent.setup();

    beforeEach(() => {
        vi.clearAllMocks();
    });

    it('should render form fields', () => {
        render(<TutorForm onSubmit={mockSubmit} onCancel={vi.fn()} isLoading={false} submitLabel="Salvar" />);

        expect(screen.getByLabelText('Nome Completo *')).toBeInTheDocument();
        expect(screen.getByLabelText('Telefone *')).toBeInTheDocument();
        expect(screen.getByLabelText('Email')).toBeInTheDocument();
        expect(screen.getByRole('button', { name: /salvar/i })).toBeInTheDocument();
    });

    it('should validate required fields', async () => {
        render(<TutorForm onSubmit={mockSubmit} onCancel={vi.fn()} isLoading={false} submitLabel="Salvar" />);

        await user.click(screen.getByRole('button', { name: /salvar/i }));

        await waitFor(() => {
            expect(mockSubmit).not.toHaveBeenCalled();
        });
    });

    it('should submit on valid data', async () => {
        render(<TutorForm onSubmit={mockSubmit} onCancel={vi.fn()} isLoading={false} submitLabel="Salvar" />);

        await user.type(screen.getByLabelText('Nome Completo *'), 'John Doe');
        await user.type(screen.getByLabelText('Telefone *'), '1234567890');

        await user.click(screen.getByRole('button', { name: /salvar/i }));

        await waitFor(() => {
            expect(mockSubmit).toHaveBeenCalledWith(
                expect.objectContaining({
                    nome: 'John Doe',
                    telefone: '1234567890'
                }),
                undefined,
                false
            );
        });
    });

    it('should initialize with data', () => {
        const initialData = { id: 1, nome: 'Jane Doe', telefone: '0987654321', email: 'jane@example.com' };
        render(<TutorForm onSubmit={mockSubmit} initialData={initialData} onCancel={vi.fn()} isLoading={false} submitLabel="Salvar" />);


        expect(screen.getByLabelText('Nome Completo *')).toHaveValue('Jane Doe');
        expect(screen.getByLabelText('Telefone *')).toHaveValue('(09) 87654-321');
        expect(screen.getByLabelText('Email')).toHaveValue('jane@example.com');
    });
});
