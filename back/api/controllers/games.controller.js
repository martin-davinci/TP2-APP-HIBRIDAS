
import * as gameService from "../../services/games.service.js"

export async function getJuegos(req, res) {
    try {
        const juegos = await gameService.getJuegos(req.query)
        res.status(200).json(juegos)
    } catch (error) {
        res.status(500).json({ message: "No se pudieron obtener los juegos" })
    }
}

export async function getJuegoById(req, res) {
    try {
        const juego = await gameService.getJuegoById(req.params.id)

        if (!juego) {
            return res.status(404).json({ message: "Juego no encontrado" })
        }

        res.status(200).json(juego)
    } catch (error) {
        res.status(500).json({ message: "No se pudo obtener el juego" })
    }
}

export async function deleteJuego(req, res) {
    try {
        const juego = await gameService.eliminarJuegoLogico(req.params.id)

        if (!juego) {
            return res.status(404).json({ message: "Juego no encontrado" })
        }

        res.status(200).json(juego)
    } catch (error) {
        res.status(500).json({ message: "No se pudo eliminar el juego" })
    }
}

export async function saveJuego(req, res) {
    try {
        const juego = await gameService.guardarJuego(req.body)

        if (juego === false) {
            return res.status(409).json({
                message: "El nombre del juego ya está registrado"
            })
        }

        if (!juego) {
            return res.status(400).json({
                message: "La categoría seleccionada no existe"
            })
        }

        res.status(201).json(juego)
    } catch (error) {
        console.error(error)
        res.status(500).json({ message: "No se pudo crear el juego" })
    }
}

export async function replaceJuego(req, res) {
    try {
        const juego = await gameService.editarJuego(
            req.params.id,
            req.body
        )

        if (!juego) {
            return res.status(404).json({
                message: "No se encontró el juego o la categoría"
            })
        }

        res.status(200).json(juego)
    } catch (error) {
        console.error(error)
        res.status(500).json({ message: "No se pudo reemplazar el juego" })
    }
}

export async function updateJuego(req, res) {
    try {
        const juegoActual = await gameService.getJuegoById(req.params.id)

        if (!juegoActual) {
            return res.status(404).json({ message: "Juego no encontrado" })
        }

        const juegoActualizado = {
            nombre: req.body.nombre ?? juegoActual.nombre,
            descripcion: req.body.descripcion ?? juegoActual.descripcion,
            categoriaId: req.body.categoriaId ?? juegoActual.categoriaId,
            desarrollador: req.body.desarrollador ?? juegoActual.desarrollador,
            plataforma: req.body.plataforma ?? juegoActual.plataforma,
            imagen: req.body.imagen ?? juegoActual.imagen
        }

        const juego = await gameService.editarJuego(
            req.params.id,
            juegoActualizado
        )

        if (!juego) {
            return res.status(404).json({
                message: "No se encontró el juego o la categoría"
            })
        }

        res.status(200).json(juego)
    } catch (error) {
        console.error(error)
        res.status(500).json({ message: "No se pudo actualizar el juego" })
    }
}
