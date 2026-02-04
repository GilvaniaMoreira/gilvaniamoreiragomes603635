import { z } from "zod"

export const petSchema = z.object({
    nome: z.string()
        .min(2, 'Nome deve ter pelo menos 2 caracteres')
        .max(100, 'Nome deve ter no máximo 100 caracteres'),
    raca: z.string()
        .max(50, 'Raça deve ter no máximo 50 caracteres')
        .optional(),
    idade: z.string() // Input returns string, we transform later
        .transform((val) => val === '' ? undefined : Number(val))
        .pipe(
            z.number()
                .int('Idade deve ser um número inteiro')
                .min(1, 'Idade deve ser maior que 0')
                .max(100, 'Idade máxima é 100 anos')
                .optional()
        )
        .or(z.number().optional())
})

export type PetFormData = z.infer<typeof petSchema>
