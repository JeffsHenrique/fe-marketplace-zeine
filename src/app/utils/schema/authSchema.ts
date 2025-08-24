import z from "zod";

export const authSchemaLogin = z.object({
    email: z.email({ error: 'O e-mail é obrigatório' }),
    password: z.string().min(6, { message: 'Senha deve ter no mínimo 6 caracteres' })
})

export const authSchemaRegister = z.object({
    profileImage: z.string().optional(),
    name: z.string({ message: 'O nome é obrigatório.' }),
    telephone_number: z.string().optional(),
    email: z.email({ message: 'O email é obrigatório.' }),
    password: z
        .string()
        .min(6, { message: 'A senha deve conter no mínimo 6 caracteres.' }),
    confirm: z
        .string()
        .min(6, { message: 'A senha deve conter no mínimo 6 caracteres.' }),
})