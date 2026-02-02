import { tutorService } from "@/modules/tutors/services/tutor.service"
import { TutorRequestDto } from "@/modules/tutors/types/tutor.types"
import { AxiosError } from "axios"

export const tutorFacade = {
    getAll: async (params?: { page?: number; size?: number; nome?: string }) => {
        try {
            return await tutorService.getAll(params)
        } catch (error) {
            console.error("Error fetching tutors:", error)
            throw error
        }
    },

    getById: async (id: number) => {
        try {
            return await tutorService.getById(id)
        } catch (error) {
            console.error(`Error fetching tutor ${id}:`, error)
            throw error
        }
    },

    create: async (data: TutorRequestDto) => {
        try {
            return await tutorService.create(data)
        } catch (error) {
            if (error instanceof AxiosError) {
                const message = error.response?.data?.message || 'Erro ao criar tutor'
                throw new Error(message)
            }
            throw error
        }
    },

    update: async (id: number, data: TutorRequestDto) => {
        try {
            return await tutorService.update(id, data)
        } catch (error) {
            if (error instanceof AxiosError) {
                const message = error.response?.data?.message || 'Erro ao atualizar tutor'
                throw new Error(message)
            }
            throw error
        }
    },

    delete: async (id: number) => {
        try {
            await tutorService.delete(id)
        } catch (error) {
            console.error(`Error deleting tutor ${id}:`, error)
            throw error
        }
    },

    uploadPhoto: async (id: number, file: File) => {
        try {
            return await tutorService.uploadPhoto(id, file)
        } catch (error) {
            console.error(`Error uploading photo for tutor ${id}:`, error)
            throw error
        }
    },

    deletePhoto: async (id: number, fotoId: number) => {
        try {
            await tutorService.deletePhoto(id, fotoId)
        } catch (error) {
            console.error(`Error deleting photo ${fotoId} for tutor ${id}:`, error)
            throw error
        }
    },

    linkPet: async (tutorId: number, petId: number) => {
        try {
            await tutorService.linkPet(tutorId, petId)
        } catch (error) {
            console.error(`Error linking pet ${petId} to tutor ${tutorId}:`, error)
            throw error
        }
    },

    unlinkPet: async (tutorId: number, petId: number) => {
        try {
            await tutorService.unlinkPet(tutorId, petId)
        } catch (error) {
            console.error(`Error unlinking pet ${petId} from tutor ${tutorId}:`, error)
            throw error
        }
    }
}
