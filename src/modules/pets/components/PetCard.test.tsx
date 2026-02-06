import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen, waitFor } from '@/tests/utils/test-utils';
import { PetCard } from './PetCard';
import userEvent from '@testing-library/user-event';
import { usePetMutations } from '../hooks/usePetMutations';
import { useConfirm } from '@/shared/components/ConfirmDialogProvider';

// Mocks
vi.mock('../hooks/usePetMutations', () => ({
    usePetMutations: vi.fn(),
}));

vi.mock('@/shared/components/ConfirmDialogProvider', () => ({
    useConfirm: vi.fn(),
    ConfirmDialogProvider: ({ children }: { children: React.ReactNode }) => <div>{children}</div>,
}));

vi.mock('@/shared/components/EntityAvatar', () => ({
    EntityAvatar: ({ src, alt }: { src: string, alt: string }) => <img src={src} alt={alt} />,
}));

const mockNavigate = vi.fn();
vi.mock('react-router-dom', async () => {
    const actual = await vi.importActual('react-router-dom');
    return {
        ...actual,
        useNavigate: () => mockNavigate,
    };
});

describe('PetCard', () => {
    const mockPet = {
        id: 1,
        nome: 'Rex',
        raca: 'Vira-lata',
        idade: 3,
        foto: { url: 'http://example.com/rex.jpg', id: 1, nome: 'foto.jpg', contentType: 'image/jpeg' },
        peso: 10,
        dataNascimento: '2020-01-01'
    };

    const mockDeletePet = vi.fn();
    const mockConfirm = vi.fn();
    const user = userEvent.setup();

    beforeEach(() => {
        vi.clearAllMocks();
        (usePetMutations as any).mockReturnValue({ deletePet: mockDeletePet });
        (useConfirm as any).mockReturnValue({ confirm: mockConfirm });
    });

    it('should render pet info', () => {
        render(<PetCard pet={mockPet} />);
        expect(screen.getByText('Rex')).toBeInTheDocument();
        expect(screen.getByText('Vira-lata')).toBeInTheDocument();
        expect(screen.getByText('3 anos')).toBeInTheDocument();
        const img = screen.getByRole('img');
        expect(img).toHaveAttribute('src', 'http://example.com/rex.jpg');
    });

    it('should navigate to details on click', async () => {
        const { container } = render(<PetCard pet={mockPet} />);

        const overlay = container.querySelector('.absolute.inset-0.z-10');
        expect(overlay).toBeInTheDocument();

        await user.click(overlay!);

        expect(mockNavigate).toHaveBeenCalledWith('/pets/1');
    });

    it('should handle edit action', async () => {
        render(<PetCard pet={mockPet} />);

        const trigger = screen.getByRole('button', { name: /ações/i });
        await user.click(trigger);

        const editItem = screen.getByText('Editar');
        await user.click(editItem);

        expect(mockNavigate).toHaveBeenCalledWith('/pets/1/edit');
    });

    it('should handle delete action', async () => {
        (mockConfirm as any).mockResolvedValue(true);

        render(<PetCard pet={mockPet} />);

        const trigger = screen.getByRole('button', { name: /ações/i });
        await user.click(trigger);

        const deleteItem = screen.getByText('Excluir');
        await user.click(deleteItem);

        expect(mockConfirm).toHaveBeenCalled();
        await waitFor(() => {
            expect(mockDeletePet).toHaveBeenCalledWith(1);
        });
    });
});
