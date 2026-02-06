import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { renderHook, waitFor } from '@/tests/utils/test-utils';
import { useTutors } from './useTutors';
import { tutorService } from '@/modules/tutors/services/tutor.service';

vi.mock('@/modules/tutors/services/tutor.service', () => ({
    tutorService: {
        getAll: vi.fn(),
    },
}));

describe('useTutors', () => {
    beforeEach(() => {
        vi.clearAllMocks();
    });

    afterEach(() => {
        vi.resetAllMocks();
    });

    it('should fetch tutors', async () => {
        const mockData = {
            content: [{ id: 1, nome: 'John Doe' }],
            totalElements: 1,
            totalPages: 1,
            size: 10,
            number: 0,
            page: 0,
            pageCount: 1,
            total: 1
        };
        (tutorService.getAll as any).mockResolvedValue(mockData);

        const { result } = renderHook(() => useTutors({}));

        await waitFor(() => expect(result.current.isSuccess).toBe(true));

        expect(result.current.data?.pages[0]).toEqual(mockData);
        expect(tutorService.getAll).toHaveBeenCalledWith({
            page: 0,
            size: 10
        });
    });

    it('should handle pagination', async () => {
        const mockPage1 = {
            content: [{ id: 1, nome: 'John Doe' }],
            page: 0,
            pageCount: 2,
            total: 2
        };
        const mockPage2 = {
            content: [{ id: 2, nome: 'Jane Doe' }],
            page: 1,
            pageCount: 2,
            total: 2
        };

        (tutorService.getAll as any)
            .mockResolvedValueOnce(mockPage1)
            .mockResolvedValueOnce(mockPage2);

        const { result } = renderHook(() => useTutors({}));

        await waitFor(() => expect(result.current.isSuccess).toBe(true));

        expect(result.current.hasNextPage).toBe(true);

        result.current.fetchNextPage();

        await waitFor(() => expect(result.current.data?.pages.length).toBe(2));

        expect(result.current.data?.pages[0]).toEqual(mockPage1);
        expect(result.current.data?.pages[1]).toEqual(mockPage2);
    });
});
