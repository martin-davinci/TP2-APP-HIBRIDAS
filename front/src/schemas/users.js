
import { z } from "zod"

export const usersRegisterSchema = z.object({
    name: z.string()
        .min(3, "El nombre debe tener como mínimo 3 caracteres"),

    username: z.string()
        .min(3, "El username debe tener como mínimo 3 caracteres"),

    email: z.email("Debe ingresar un email válido"),

    password: z.string()
        .min(8, "La contraseña debe tener como mínimo 8 caracteres")
        .regex(/[A-Z]/, "Debe tener al menos una mayúscula")
        .regex(/[a-z]/, "Debe tener al menos una minúscula")
        .regex(/[0-9]/, "Debe tener al menos un número")
        .regex(/[@_#$%&/()=]/, "Debe tener al menos un símbolo"),

    passwordConfirm: z.string()
}).refine((data) => data.password === data.passwordConfirm, {
    error: "Las contraseñas no coinciden",
    path: ["passwordConfirm"]
})

export const usersLoginSchema = z.object({
    email: z.email("Debe ingresar un email válido"),
    password: z.string().min(1, "La contraseña es obligatoria")
})
