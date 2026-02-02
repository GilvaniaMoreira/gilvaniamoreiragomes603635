import { FotoDto } from "@/core/types/types";
export type { FotoDto };

export interface PetRequestDto {
    nome: string;
    raca?: string;
    idade?: number;
}

export interface TutorSimplificadoDto {
    id: number;
    nome: string;
    telefone?: string;
}

export interface PetResponseDto {
    id: number;
    nome: string;
    raca?: string;
    idade?: number;
    foto?: FotoDto;
}

export interface PetResponseCompletoDto extends PetResponseDto {
    tutores?: TutorSimplificadoDto[];
}

export interface PagedPetResponseDto {
    content: PetResponseDto[];
    page: number;
    size: number;
    total: number;
    pageCount: number;
}
