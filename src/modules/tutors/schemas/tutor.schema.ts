import { z } from "zod"

export const tutorSchema = z.object({
    nome: z.string()
        .min(2, 'Nome deve ter pelo menos 2 caracteres')
        .max(100, 'Nome deve ter no máximo 100 caracteres'),
    telefone: z.string()
        .transform((val) => val.replace(/\D/g, ''))
        .pipe(
            z.string()
                .min(10, 'Telefone inválido (mínimo 10 dígitos)')
                .max(11, 'Telefone inválido (máximo 11 dígitos)')
        ),
    email: z.string()
        .email('Email inválido')
        .optional()
        .or(z.literal('')),
    endereco: z.string()
        .max(200, 'Endereço muito longo')
        .optional(),
    cpf: z.string()
        .transform((val) => val.replace(/\D/g, ''))
        .pipe(
            z.string()
                .length(11, 'CPF deve ter 11 dígitos')
                .or(z.literal(''))
        )
        .optional(),
})

export type TutorFormValues = z.infer<typeof tutorSchema>
