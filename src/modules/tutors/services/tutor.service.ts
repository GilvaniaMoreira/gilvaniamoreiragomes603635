import { httpClient } from "@/core/http/client"
import { TutorRequestDto, TutorResponseDto, TutorResponseComPetsDto, PagedTutorResponseDto } from "../types/tutor.types"

// Pagination structure from API (reused concept)


interface TutorQueryParams {
    page?: number
    size?: number
    nome?: string
}

export const tutorService = {
    getAll: async (params?: TutorQueryParams) => {
        const { data } = await httpClient.get<PagedTutorResponseDto>('/v1/tutores', { params })
        return data
    },

    getById: async (id: number) => {
        const { data } = await httpClient.get<TutorResponseComPetsDto>(`/v1/tutores/${id}`)
        return data
    },

    create: async (tutor: TutorRequestDto) => {
        const { data } = await httpClient.post<TutorResponseDto>('/v1/tutores', tutor)
        return data
    },

    update: async (id: number, tutor: TutorRequestDto) => {
        const { data } = await httpClient.put<TutorResponseDto>(`/v1/tutores/${id}`, tutor)
        return data
    },

    delete: async (id: number) => {
        await httpClient.delete(`/v1/tutores/${id}`)
    },

    uploadPhoto: async (id: number, file: File) => {
        const formData = new FormData()
        formData.append('foto', file)
        const { data } = await httpClient.post<{ id: number; url: string }>(`/v1/tutores/${id}/fotos`, formData, {
            headers: { 'Content-Type': 'multipart/form-data' }
        })
        return data
    },

    deletePhoto: async (id: number, fotoId: number) => {
        // Assuming delete photo endpoint exists based on pattern if not explicitly detailed, 
        // but verify against task-context.md: "DELETE /v1/tutores/{id}/fotos/{fotoId}" YES.
        await httpClient.delete(`/v1/tutores/${id}/fotos/${fotoId}`)
    },

    linkPet: async (tutorId: number, petId: number) => {
        await httpClient.post(`/v1/tutores/${tutorId}/pets/${petId}`)
    },

    unlinkPet: async (tutorId: number, petId: number) => {
        await httpClient.delete(`/v1/tutores/${tutorId}/pets/${petId}`)
    }
}
