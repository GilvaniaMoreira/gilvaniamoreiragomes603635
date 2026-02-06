import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen, waitFor } from '@/tests/utils/test-utils';
import { PetForm } from './PetForm';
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

describe('PetForm', () => {
    const mockSubmit = vi.fn();
    const user = userEvent.setup();

    beforeEach(() => {
        vi.clearAllMocks();
    });

    it('should render form fields', () => {
        render(<PetForm onSubmit={mockSubmit} />);

        expect(screen.getByLabelText(/nome \*/i)).toBeInTheDocument();
        expect(screen.getByLabelText(/raça/i)).toBeInTheDocument();
        expect(screen.getByLabelText(/idade \(anos\)/i)).toBeInTheDocument();
        expect(screen.getByRole('button', { name: /salvar/i })).toBeInTheDocument();
    });

    it('should validate required fields', async () => {
        render(<PetForm onSubmit={mockSubmit} />);

        await user.click(screen.getByRole('button', { name: /salvar/i }));

        await waitFor(() => {
            expect(mockSubmit).not.toHaveBeenCalled();
        });
    });

    it('should submit on valid data', async () => {
        render(<PetForm onSubmit={mockSubmit} />);

        await user.type(screen.getByLabelText(/nome \*/i), 'Rex');
        await user.type(screen.getByLabelText(/raça/i), 'Vira-lata');
        await user.type(screen.getByLabelText(/idade \(anos\)/i), '5');

        await user.click(screen.getByRole('button', { name: /salvar/i }));

        await waitFor(() => {
            expect(mockSubmit).toHaveBeenCalledWith(
                expect.objectContaining({
                    nome: 'Rex',
                    raca: 'Vira-lata',
                    idade: 5
                }),
                undefined,
                true
            );
        });
    });

    it('should initialize with data', () => {
        const initialData = { nome: 'Max', raca: 'Bulldog', idade: 2 };
        render(<PetForm onSubmit={mockSubmit} initialData={initialData} />);

        expect(screen.getByLabelText(/nome \*/i)).toHaveValue('Max');
        expect(screen.getByLabelText(/raça/i)).toHaveValue('Bulldog');
        expect(screen.getByLabelText(/idade \(anos\)/i)).toHaveValue(2);
    });
});
