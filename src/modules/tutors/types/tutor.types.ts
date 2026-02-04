import { PetResponseDto } from "@/modules/pets/types/pet.types"
import { FotoDto } from "@/core/types/types"

export interface TutorResponseDto {
    id: number
    nome: string
    telefone: string
    email?: string
    endereco?: string
    cpf?: number
    foto?: FotoDto
}

export interface TutorResponseComPetsDto extends TutorResponseDto {
    pets?: PetResponseDto[]
}

export interface PagedTutorResponseDto {
    content: TutorResponseDto[]
    page: number
    size: number
    total: number
    pageCount: number
}

export interface TutorRequestDto {
    nome: string
    telefone: string
    email?: string
    endereco?: string
    cpf?: number
}

