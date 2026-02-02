import { httpClient } from '@/core/http/client';
import type { PagedPetResponseDto, PetResponseCompletoDto, PetRequestDto, PetResponseDto } from '../types/pet.types';
import { FotoDto } from '@/core/types/types';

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
    },

    async create(data: PetRequestDto): Promise<PetResponseDto> {
        const response = await httpClient.post<PetResponseDto>('/v1/pets', data);
        return response.data;
    },

    async update(id: number, data: PetRequestDto): Promise<PetResponseDto> {
        const response = await httpClient.put<PetResponseDto>(`/v1/pets/${id}`, data);
        return response.data;
    },

    async uploadPhoto(petId: number, file: File): Promise<FotoDto> {
        const formData = new FormData();
        formData.append('foto', file);
        const response = await httpClient.post<FotoDto>(`/v1/pets/${petId}/fotos`, formData, {
            headers: { 'Content-Type': 'multipart/form-data' }
        });
        return response.data;
    },

    async deletePhoto(petId: number, fotoId: number): Promise<void> {
        await httpClient.delete(`/v1/pets/${petId}/fotos/${fotoId}`);
    }
};
