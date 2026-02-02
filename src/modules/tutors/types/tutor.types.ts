import { z } from "zod"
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

// Zod Schema for Validation
export const tutorSchema = z.object({
    nome: z.string()
        .min(2, 'Nome deve ter pelo menos 2 caracteres')
        .max(100, 'Nome deve ter no máximo 100 caracteres'),
    telefone: z.string()
        .min(10, 'Telefone inválido')
        .max(15, 'Telefone inválido')
        .regex(/^\d+$/, 'Apenas números'), // We will strip formatting before validation if needed, or validate clean
    email: z.string()
        .email('Email inválido')
        .optional()
        .or(z.literal('')),
    endereco: z.string()
        .max(200, 'Endereço muito longo')
        .optional(),
    cpf: z.string()
        .length(11, 'CPF deve ter 11 dígitos')
        .regex(/^\d+$/, 'Apenas números')
        .optional()
        .or(z.literal('')),
})

export type TutorFormValues = z.infer<typeof tutorSchema>
