import { ObjectId } from "mongodb"
import { db as conexion } from "../config/db.js"

export async function obtenerJuegosPorCategoria(categoria) {
    const juegos = await getJuegos()

    return juegos.filter(juego =>
        juego.categoria &&
        juego.categoria.toLowerCase() === categoria.toLowerCase()
    )
}

export async function getJuegos(filtros = {}) {
    const db = conexion()

    const filter = {
        eliminado: { $ne: true }
    }

    if (filtros.categoriaId && ObjectId.isValid(filtros.categoriaId)) {
        filter.categoriaId = new ObjectId(filtros.categoriaId)
    }

    if (filtros.nombre) {
        filter.nombre = {
            $regex: filtros.nombre,
            $options: "i"
        }
    }

    const juegos = await db.collection("juegos")
        .find(filter)
        .toArray()

    const juegosConCategoria = await Promise.all(
        juegos.map(async juego => {
            let categoria = null

            if (juego.categoriaId) {
                categoria = await db.collection("categorias").findOne({
                    _id: new ObjectId(juego.categoriaId.toString())
                })
            }

            if (!categoria && juego.categoria) {
                categoria = await db.collection("categorias").findOne({
                    nombre: juego.categoria,
                    eliminado: { $ne: true }
                })
            }

            return {
                ...juego,
                categoriaId: categoria?._id.toString() || "",
                categoria: categoria?.nombre || juego.categoria
            }
        })
    )

    if (filtros.categoria) {
        return juegosConCategoria.filter(juego =>
            juego.categoria?.toLowerCase() === filtros.categoria.toLowerCase()
        )
    }

    return juegosConCategoria
}

export async function getJuegoById(id) {
    if (!ObjectId.isValid(id)) return null

    const db = conexion()

    const juego = await db.collection("juegos").findOne({
        _id: new ObjectId(id),
        eliminado: { $ne: true }
    })

    if (!juego) return null

    let categoria = null

    if (juego.categoriaId) {
        categoria = await db.collection("categorias").findOne({
            _id: new ObjectId(juego.categoriaId.toString())
        })
    }

    if (!categoria && juego.categoria) {
        categoria = await db.collection("categorias").findOne({
            nombre: juego.categoria,
            eliminado: { $ne: true }
        })
    }

    return {
        ...juego,
        categoriaId: categoria?._id.toString() || "",
        categoria: categoria?.nombre || juego.categoria
    }
}

export async function guardarJuego(juego) {
    const db = conexion()

    if (!ObjectId.isValid(juego.categoriaId)) return null

    const categoria = await db.collection("categorias").findOne({
        _id: new ObjectId(juego.categoriaId),
        eliminado: { $ne: true }
    })

    if (!categoria) return null

    const existe = await db.collection("juegos").findOne({
        nombre: {
            $regex: `^${juego.nombre}$`,
            $options: "i"
        },
        eliminado: { $ne: true }
    })

    if (existe) return false

    const nuevoJuego = {
        ...juego,
        categoriaId: categoria._id,
        categoria: categoria.nombre,
        eliminado: false
    }

    const resultado = await db.collection("juegos")
        .insertOne(nuevoJuego)

    return {
        _id: resultado.insertedId,
        ...nuevoJuego,
        categoriaId: categoria._id.toString()
    }
}

export async function editarJuego(id, juego) {
    if (!ObjectId.isValid(id) || !ObjectId.isValid(juego.categoriaId)) {
        return null
    }

    const db = conexion()

    const categoria = await db.collection("categorias").findOne({
        _id: new ObjectId(juego.categoriaId),
        eliminado: { $ne: true }
    })

    if (!categoria) return null

    const juegoActualizado = {
        ...juego,
        categoriaId: categoria._id,
        categoria: categoria.nombre,
        eliminado: false
    }

    const resultado = await db.collection("juegos").replaceOne(
        {
            _id: new ObjectId(id),
            eliminado: { $ne: true }
        },
        juegoActualizado
    )

    if (resultado.matchedCount === 0) return null

    return {
        _id: id,
        ...juegoActualizado,
        categoriaId: categoria._id.toString()
    }
}

export async function eliminarJuegoFisico(id) {
    if (!ObjectId.isValid(id)) return null

    const db = conexion()
    const juego = await getJuegoById(id)

    if (!juego) return null

    await db.collection("juegos").deleteOne({
        _id: new ObjectId(id)
    })

    return juego
}

export async function eliminarJuegoLogico(id) {
    if (!ObjectId.isValid(id)) return null

    const db = conexion()
    const juego = await getJuegoById(id)

    if (!juego) return null

    await db.collection("juegos").updateOne(
        { _id: new ObjectId(id) },
        { $set: { eliminado: true } }
    )

    return juego
}

export async function juegoExists(id) {
    if (!ObjectId.isValid(id)) return false

    const db = conexion()

    const count = await db.collection("juegos").countDocuments({
        _id: new ObjectId(id),
        eliminado: { $ne: true }
    })

    return count > 0
}