import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen } from '@/tests/utils/test-utils';
import { TutorCard } from './TutorCard';
import userEvent from '@testing-library/user-event';

// Mocks
vi.mock('@/shared/components/EntityCard', () => ({
    EntityCard: (props: any) => (
        <div data-testid="entity-card">
            <span data-testid="title">{props.title}</span>
            <span data-testid="subtitle">{props.subtitle}</span>
            <img data-testid="image" src={props.imageUrl} alt={props.imageAlt} />
            <div data-testid="actions">{props.actions}</div>
            <button data-testid="card-click" onClick={props.onClick}>Click</button>
        </div>
    ),
}));

vi.mock('@/shared/ui/dropdown-menu', () => ({
    DropdownMenuItem: ({ children, onClick }: any) => (
        <button onClick={onClick}>{children}</button>
    ),
}));

describe('TutorCard', () => {
    const mockTutor = {
        id: 1,
        nome: 'John Doe',
        telefone: '1234567890',
        email: 'john@example.com',
        foto: { url: 'http://example.com/john.jpg', id: 1, nome: 'foto.jpg', contentType: 'image/jpeg' },
        cpf: 12345678901
    };

    const mockEdit = vi.fn();
    const mockDelete = vi.fn();
    const mockClick = vi.fn();
    const user = userEvent.setup();

    beforeEach(() => {
        vi.clearAllMocks();
    });

    it('should render tutor info via EntityCard', () => {
        render(<TutorCard tutor={mockTutor} onEdit={mockEdit} onDelete={mockDelete} onClick={mockClick} />);

        expect(screen.getByTestId('title')).toHaveTextContent('John Doe');
        expect(screen.getByTestId('subtitle')).toHaveTextContent('john@example.com');
        expect(screen.getByTestId('image')).toHaveAttribute('src', 'http://example.com/john.jpg');
    });

    it('should handle click', async () => {
        render(<TutorCard tutor={mockTutor} onEdit={mockEdit} onDelete={mockDelete} onClick={mockClick} />);

        await user.click(screen.getByTestId('card-click'));
        expect(mockClick).toHaveBeenCalledWith(mockTutor);
    });

    it('should handle edit action', async () => {
        render(<TutorCard tutor={mockTutor} onEdit={mockEdit} onDelete={mockDelete} onClick={mockClick} />);

        const editBtn = screen.getByText('Editar');
        await user.click(editBtn);
        expect(mockEdit).toHaveBeenCalledWith(mockTutor);
    });

    it('should handle delete action', async () => {
        render(<TutorCard tutor={mockTutor} onEdit={mockEdit} onDelete={mockDelete} onClick={mockClick} />);

        const deleteBtn = screen.getByText('Excluir');
        await user.click(deleteBtn);
        expect(mockDelete).toHaveBeenCalledWith(mockTutor);
    });
});
