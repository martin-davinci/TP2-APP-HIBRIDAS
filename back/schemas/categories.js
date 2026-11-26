
import { z } from "zod"

export const categoriesSchema = z.object({
    nombre: z.string().min(3, "El nombre debe tener al menos 3 caracteres"),
    descripcion: z.string().min(5, "La descripción debe tener al menos 5 caracteres")
})
