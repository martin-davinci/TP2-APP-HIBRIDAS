import { createDetailPage } from "../views/games.view.js"
import * as juegoService from "../services/games.service.js"
import * as juegoView from "../views/games.view.js"

export async function obtenerPorCategoria(req, res) {
    const { categoria } = req.params

    const juegos = await juegoService.obtenerJuegosPorCategoria(categoria)

    res.send(juegoView.juegosPorCategoriaPage(juegos, categoria))
}

export async function getJuegos(req, res) {
    const { categoria } = req.query
    const todosLosJuegos = await juegoService.getJuegos()

    if (categoria) {
        const juegosFiltrados = todosLosJuegos.filter(
            juego => juego.categoria && juego.categoria.toLowerCase() === categoria.toLowerCase()
        )
        const todasLasCategorias = todosLosJuegos.map(j => j.categoria)

        res.send(juegoView.creategamePage(juegosFiltrados, categoria, todasLasCategorias))
    } else {
        res.send(juegoView.creategamePage(todosLosJuegos))
    }
}

export async function getJuegoById(req, res) {
    try {
        const id = req.params.id
        const juego = await juegoService.getJuegoById(id)
        res.send(createDetailPage(juego))
    } catch (error) {
        res.send(juegoView.pageError("404", "Juego no encontrado"))
    }
}

export async function nuevoJuegoForm(req, res) {
    try {
        res.send(juegoView.nuevoJuegoForm())
    } catch (error) {
        res.send(juegoView.pageError("404", "Página no encontrada"))
    }
}

export async function guardarJuego(req, res) {
    console.log(req.body)
    try {
        const juego = await juegoService.guardarJuego(req.body)
        res.send(createDetailPage(juego))
    } catch (error) {
        res.send(juegoView.pageError("400", "No se pudo agregar el juego"))
    }
}

export async function editarJuegoForm(req, res) {
    try {
        const id = req.params.id
        const juego = await juegoService.getJuegoById(id)
        res.send(juegoView.editarJuegoForm(juego))
    } catch (error) {
        res.send(juegoView.pageError("400", "No se pudo editar el juego"))
    }
}

export async function editarJuego(req, res) {
    try {
        const id = req.params.id
        const juego = await juegoService.editarJuego(id, req.body)
        res.send(createDetailPage(juego))
    } catch (error) {
        res.send(juegoView.pageError("400", "No se pudo editar el juego"))
    }
}

export async function eliminarJuegoForm(req, res) {
    try {
        const id = req.params.id
        const juego = await juegoService.getJuegoById(id)
        res.send(juegoView.eliminarJuegoForm(juego))
    } catch (error) {
        res.send(juegoView.pageError("400", "No se pudo borrar el juego"))
    }
}

export async function eliminarJuego(req, res) {
    try {
        const id = req.params.id
        const juego = await juegoService.eliminarJuegoLogico(id)
        res.send(juegoView.createDetailPage(juego))
    } catch (error) {
        res.send(juegoView.pageError("400", "No se pudo borrar el juego"))
    }
}