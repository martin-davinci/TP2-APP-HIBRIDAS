
import { Router } from "express"
import * as categoryController from "../controllers/categories.controller.js"
import { validateCategoria } from "../../middlewares/categories.validate.js"
import { validateRol, validateToken } from "../../middlewares/auth.validate.js"

const router = Router()

router.get("/api/categorias", categoryController.getCategorias)
router.get("/api/categorias/:id", categoryController.getCategoriaById)

router.post(
    "/api/categorias",
    [validateToken, validateRol(["admin"]), validateCategoria],
    categoryController.saveCategoria
)

router.put(
    "/api/categorias/:id",
    [validateToken, validateRol(["admin"]), validateCategoria],
    categoryController.updateCategoria
)

router.delete(
    "/api/categorias/:id",
    [validateToken, validateRol(["admin"])],
    categoryController.deleteCategoria
)

export default router
