import { BaseFacade } from '@/core/facade/base.facade';
import { petService } from '@/modules/pets/services/pet.service';
import type { PagedPetResponseDto, PetResponseCompletoDto } from '@/modules/pets/types/pet.types';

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
}

export const petFacade = new PetFacade();
