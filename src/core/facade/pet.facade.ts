import { BaseFacade } from '@/core/facade/base.facade';
import { petService } from '@/modules/pets/services/pet.service';
import type { PagedPetResponseDto, PetResponseCompletoDto, PetRequestDto, PetResponseDto } from '@/modules/pets/types/pet.types';
import type { FotoDto } from '@/core/types/types';

export class PetFacade extends BaseFacade {
    async getAll(params: { page?: number; size?: number; nome?: string; raca?: string }): Promise<PagedPetResponseDto> {
        return petService.getAll(params);
    }

    async getById(id: number): Promise<PetResponseCompletoDto> {
        return petService.getById(id);
    }

    async deletePet(id: number): Promise<void> {
        return petService.delete(id);
    }

    async create(data: PetRequestDto): Promise<PetResponseDto> {
        return petService.create(data);
    }

    async update(id: number, data: PetRequestDto): Promise<PetResponseDto> {
        return petService.update(id, data);
    }

    async uploadPhoto(petId: number, file: File): Promise<FotoDto> {
        return petService.uploadPhoto(petId, file);
    }

    async deletePhoto(petId: number, fotoId: number): Promise<void> {
        return petService.deletePhoto(petId, fotoId);
    }
}

export const petFacade = new PetFacade();
