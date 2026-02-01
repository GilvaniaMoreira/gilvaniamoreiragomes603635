import { httpClient } from '@/core/http/client';
import type { PagedPetResponseDto, PetResponseCompletoDto } from '../types/pet.types';

export const petService = {
    async getAll(params: { page?: number; size?: number; nome?: string; raca?: string }): Promise<PagedPetResponseDto> {
        const response = await httpClient.get<PagedPetResponseDto>('/v1/pets', { params });
        return response.data;
    },

    async getById(id: number): Promise<PetResponseCompletoDto> {
        const response = await httpClient.get<PetResponseCompletoDto>(`/v1/pets/${id}`);
        return response.data;
    },

    async delete(id: number): Promise<void> {
        await httpClient.delete(`/v1/pets/${id}`);
    }
};
