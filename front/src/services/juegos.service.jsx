
import { call } from "./api.service"

export function useApiJuegos() {
    const getJuegos = (filtros = "") =>
        call("/juegos" + filtros)

    const getJuegoById = (id) =>
        call("/juegos/" + id)

    const createJuego = (juego) =>
        call("/juegos", "POST", juego)

    const updateJuego = (id, juego) =>
        call("/juegos/" + id, "PUT", juego)

    const patchJuego = (id, juego) =>
        call("/juegos/" + id, "PATCH", juego)

    const deleteJuego = (id) =>
        call("/juegos/" + id, "DELETE")

    return {
        getJuegos,
        getJuegoById,
        createJuego,
        updateJuego,
        patchJuego,
        deleteJuego
    }
}
