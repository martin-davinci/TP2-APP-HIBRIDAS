
import * as categoryService from "../../services/categories.service.js"

export async function getCategorias(req, res) {
    try {
        const categorias = await categoryService.getCategorias()
        res.status(200).json(categorias)
    } catch (error) {
        res.status(500).json({ message: "No se pudieron obtener las categorías" })
    }
}

export async function getCategoriaById(req, res) {
    try {
        const categoria = await categoryService.getCategoriaById(req.params.id)

        if (!categoria) {
            return res.status(404).json({ message: "Categoría no encontrada" })
        }

        res.status(200).json(categoria)
    } catch (error) {
        res.status(500).json({ message: "No se pudo obtener la categoría" })
    }
}

export async function saveCategoria(req, res) {
    try {
        const categoria = await categoryService.guardarCategoria(req.body)

        if (!categoria) {
            return res.status(409).json({
                message: "La categoría ya existe"
            })
        }

        res.status(201).json(categoria)
    } catch (error) {
        res.status(500).json({ message: "No se pudo crear la categoría" })
    }
}

export async function updateCategoria(req, res) {
    try {
        const categoria = await categoryService.editarCategoria(
            req.params.id,
            req.body
        )

        if (!categoria) {
            return res.status(404).json({ message: "Categoría no encontrada" })
        }

        res.status(200).json(categoria)
    } catch (error) {
        res.status(500).json({ message: "No se pudo actualizar la categoría" })
    }
}

export async function deleteCategoria(req, res) {
    try {
        const categoria = await categoryService.eliminarCategoria(req.params.id)

        if (!categoria) {
            return res.status(404).json({ message: "Categoría no encontrada" })
        }

        if (categoria.error) {
            return res.status(400).json({ message: categoria.error })
        }

        res.status(200).json(categoria)
    } catch (error) {
        res.status(500).json({ message: "No se pudo eliminar la categoría" })
    }
}
