import { z } from "zod";

export const formSchema = z.object({
    username: z.string().min(1, 'Usuário é obrigatório'),
    password: z.string().min(1, 'Senha é obrigatória'),
});

export type AuthFormData = z.infer<typeof formSchema>;
