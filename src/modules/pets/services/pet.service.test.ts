import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { petService } from './pet.service';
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

describe('PetService', () => {
    beforeEach(() => {
        vi.clearAllMocks();
    });

    afterEach(() => {
        vi.resetAllMocks();
    });

    describe('getAll', () => {
        it('should fetch pets with pagination and filters', async () => {
            const mockResponse = {
                data: {
                    content: [{ id: 1, nome: 'Rex' }],
                    totalElements: 1,
                    totalPages: 1,
                    size: 10,
                    number: 0
                }
            };
            (httpClient.get as any).mockResolvedValue(mockResponse);

            const params = { page: 0, size: 10, nome: 'Rex' };
            const result = await petService.getAll(params);

            expect(httpClient.get).toHaveBeenCalledWith('/v1/pets', { params });
            expect(result).toEqual(mockResponse.data);
        });
    });

    describe('getById', () => {
        it('should fetch a pet by id', async () => {
            const mockResponse = {
                data: { id: 1, nome: 'Rex', raca: 'Vira-lata' }
            };
            (httpClient.get as any).mockResolvedValue(mockResponse);

            const result = await petService.getById(1);

            expect(httpClient.get).toHaveBeenCalledWith('/v1/pets/1');
            expect(result).toEqual(mockResponse.data);
        });
    });

    describe('create', () => {
        it('should create a new pet', async () => {
            const petData = { nome: 'Rex', raca: 'Vira-lata', idade: 2 };
            const mockResponse = { data: { id: 1, ...petData } };
            (httpClient.post as any).mockResolvedValue(mockResponse);

            const result = await petService.create(petData as any);

            expect(httpClient.post).toHaveBeenCalledWith('/v1/pets', petData);
            expect(result).toEqual(mockResponse.data);
        });
    });

    describe('update', () => {
        it('should update an existing pet', async () => {
            const petData = { nome: 'Rex Updated', raca: 'Vira-lata', idade: 5 };
            const mockResponse = { data: { id: 1, ...petData } };
            (httpClient.put as any).mockResolvedValue(mockResponse);

            const result = await petService.update(1, petData as any);

            expect(httpClient.put).toHaveBeenCalledWith('/v1/pets/1', petData);
            expect(result).toEqual(mockResponse.data);
        });
    });

    describe('delete', () => {
        it('should delete a pet', async () => {
            (httpClient.delete as any).mockResolvedValue({});

            await petService.delete(1);

            expect(httpClient.delete).toHaveBeenCalledWith('/v1/pets/1');
        });
    });

    describe('uploadPhoto', () => {
        it('should upload a photo for a pet', async () => {
            const file = new File(['dummy content'], 'photo.jpg', { type: 'image/jpeg' });
            const mockResponse = { data: { id: 1, url: 'http://example.com/photo.jpg' } };
            (httpClient.post as any).mockResolvedValue(mockResponse);

            const result = await petService.uploadPhoto(1, file);

            expect(httpClient.post).toHaveBeenCalledWith(
                '/v1/pets/1/fotos',
                expect.any(FormData),
                { headers: { 'Content-Type': 'multipart/form-data' } }
            );
            expect(result).toEqual(mockResponse.data);
        });
    });
});
