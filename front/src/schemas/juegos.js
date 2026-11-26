import { z } from "zod"

export const juegosSchema = z.object({
    nombre: z.string("El campo nombre es obligatorio").min(2, "El nombre debe tener al menos 2 caracteres"),
    descripcion: z.string("El campo descripcion es obligatorio").min(5, "La descripcion debe tener como minimo 5 caracteres"),
    categoriaId: z.string("Debes seleccionar una categoría").min(1, "Debes seleccionar una categoría"),
    desarrollador: z.string("El campo desarrollador es obligatorio").min(2, "El desarrollador debe tener como minimo 2 caracteres"),
    plataforma: z.string("El campo plataforma es obligatorio").min(3, "La plataforma debe tener como minimo 3 caracteres"),
    imagen: z.string("El campo imagen es obligatorio").min(3, "La imagen debe tener como minimo 3 caracteres")
}, "Objeto invalido")