
import { ObjectId } from "mongodb"
import { db as conexion } from "../config/db.js"

export async function getCategorias() {
    const db = conexion()

    return await db.collection("categorias")
        .find({ eliminado: { $ne: true } })
        .toArray()
}

export async function getCategoriaById(id) {
    if (!ObjectId.isValid(id)) return null

    const db = conexion()

    return await db.collection("categorias").findOne({
        _id: new ObjectId(id),
        eliminado: { $ne: true }
    })
}

export async function guardarCategoria(categoria) {
    const db = conexion()

    const existe = await db.collection("categorias").findOne({
        nombre: {
            $regex: `^${categoria.nombre}$`,
            $options: "i"
        },
        eliminado: { $ne: true }
    })

    if (existe) return false

    const nuevaCategoria = {
        ...categoria,
        eliminado: false
    }

    const resultado = await db.collection("categorias")
        .insertOne(nuevaCategoria)

    return {
        _id: resultado.insertedId,
        ...nuevaCategoria
    }
}

export async function editarCategoria(id, categoria) {
    if (!ObjectId.isValid(id)) return null

    const db = conexion()

    const categoriaAnterior = await getCategoriaById(id)

    if (!categoriaAnterior) return null

    const resultado = await db.collection("categorias").updateOne(
        {
            _id: new ObjectId(id),
            eliminado: { $ne: true }
        },
        {
            $set: categoria
        }
    )

    if (resultado.matchedCount === 0) return null

    // Actualizar el nombre de la categoría en sus juegos asociados
    await db.collection("juegos").updateMany(
        {
            $or: [
                { categoriaId: new ObjectId(id) },
                { categoria: categoriaAnterior.nombre }
            ],
            eliminado: { $ne: true }
        },
        {
            $set: {
                categoriaId: new ObjectId(id),
                categoria: categoria.nombre
            }
        }
    )

    return {
        _id: id,
        ...categoria
    }
}

export async function eliminarCategoria(id) {
    if (!ObjectId.isValid(id)) return null

    const db = conexion()

    const categoria = await getCategoriaById(id)

    if (!categoria) return null

    const juegos = await db.collection("juegos").countDocuments({
        $or: [
            { categoriaId: new ObjectId(id) },
            { categoria: categoria.nombre }
        ],
        eliminado: { $ne: true }
    })

    if (juegos > 0) {
        return {
            error: "No se puede eliminar una categoría que tiene juegos asociados"
        }
    }

    await db.collection("categorias").updateOne(
        { _id: new ObjectId(id) },
        { $set: { eliminado: true } }
    )

    return categoria
}
