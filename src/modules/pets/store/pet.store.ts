import { BehaviorSubject } from 'rxjs';
import type { PetResponseDto } from '../types/pet.types';

class PetStore {
    private selectedPetSubject = new BehaviorSubject<PetResponseDto | null>(null);

    get selectedPet$() {
        return this.selectedPetSubject.asObservable();
    }

    setSelectedPet(pet: PetResponseDto | null) {
        this.selectedPetSubject.next(pet);
    }

    getValue() {
        return this.selectedPetSubject.value;
    }
}

export const petStore = new PetStore();
