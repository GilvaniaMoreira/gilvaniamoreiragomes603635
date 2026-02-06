import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { tutorService } from './tutor.service';
import { httpClient } from '@/core/http/client';

// Mock the httpClient
vi.mock('@/core/http/client', () => ({
    httpClient: {
        get: vi.fn(),
        post: vi.fn(),
        put: vi.fn(),
        delete: vi.fn(),
    },
}));

describe('TutorService', () => {
    beforeEach(() => {
        vi.clearAllMocks();
    });

    afterEach(() => {
        vi.resetAllMocks();
    });

    describe('getAll', () => {
        it('should fetch tutors with pagination and filters', async () => {
            const mockResponse = {
                data: {
                    content: [{ id: 1, nome: 'John Doe' }],
                    totalElements: 1,
                    totalPages: 1,
                    size: 10,
                    number: 0
                }
            };
            (httpClient.get as any).mockResolvedValue(mockResponse);

            const params = { page: 0, size: 10, nome: 'John' };
            const result = await tutorService.getAll(params);

            expect(httpClient.get).toHaveBeenCalledWith('/v1/tutores', { params });
            expect(result).toEqual(mockResponse.data);
        });
    });

    describe('getById', () => {
        it('should fetch a tutor by id', async () => {
            const mockResponse = {
                data: { id: 1, nome: 'John Doe', pets: [] }
            };
            (httpClient.get as any).mockResolvedValue(mockResponse);

            const result = await tutorService.getById(1);

            expect(httpClient.get).toHaveBeenCalledWith('/v1/tutores/1');
            expect(result).toEqual(mockResponse.data);
        });
    });

    describe('create', () => {
        it('should create a new tutor', async () => {
            const tutorData = { nome: 'John Doe', telefone: '1234567890' };
            const mockResponse = { data: { id: 1, ...tutorData } };
            (httpClient.post as any).mockResolvedValue(mockResponse);

            const result = await tutorService.create(tutorData as any);

            expect(httpClient.post).toHaveBeenCalledWith('/v1/tutores', tutorData);
            expect(result).toEqual(mockResponse.data);
        });
    });

    describe('update', () => {
        it('should update an existing tutor', async () => {
            const tutorData = { nome: 'John Doe Updated', telefone: '0987654321' };
            const mockResponse = { data: { id: 1, ...tutorData } };
            (httpClient.put as any).mockResolvedValue(mockResponse);

            const result = await tutorService.update(1, tutorData as any);

            expect(httpClient.put).toHaveBeenCalledWith('/v1/tutores/1', tutorData);
            expect(result).toEqual(mockResponse.data);
        });
    });

    describe('delete', () => {
        it('should delete a tutor', async () => {
            (httpClient.delete as any).mockResolvedValue({});

            await tutorService.delete(1);

            expect(httpClient.delete).toHaveBeenCalledWith('/v1/tutores/1');
        });
    });

    describe('uploadPhoto', () => {
        it('should upload a photo for a tutor', async () => {
            const file = new File(['dummy content'], 'photo.jpg', { type: 'image/jpeg' });
            const mockResponse = { data: { id: 1, url: 'http://example.com/photo.jpg' } };
            (httpClient.post as any).mockResolvedValue(mockResponse);

            const result = await tutorService.uploadPhoto(1, file);

            expect(httpClient.post).toHaveBeenCalledWith(
                '/v1/tutores/1/fotos',
                expect.any(FormData),
                { headers: { 'Content-Type': 'multipart/form-data' } }
            );
            expect(result).toEqual(mockResponse.data);
        });
    });

    describe('deletePhoto', () => {
        it('should delete a tutor photo', async () => {
            (httpClient.delete as any).mockResolvedValue({});

            await tutorService.deletePhoto(1, 100);

            expect(httpClient.delete).toHaveBeenCalledWith('/v1/tutores/1/fotos/100');
        });
    });

    describe('linkPet', () => {
        it('should link a pet to a tutor', async () => {
            (httpClient.post as any).mockResolvedValue({});

            await tutorService.linkPet(1, 10);

            expect(httpClient.post).toHaveBeenCalledWith('/v1/tutores/1/pets/10');
        });
    });

    describe('unlinkPet', () => {
        it('should unlink a pet from a tutor', async () => {
            (httpClient.delete as any).mockResolvedValue({});

            await tutorService.unlinkPet(1, 10);

            expect(httpClient.delete).toHaveBeenCalledWith('/v1/tutores/1/pets/10');
        });
    });
});
