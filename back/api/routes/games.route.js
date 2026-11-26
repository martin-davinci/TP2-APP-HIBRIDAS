
import { Router } from "express"
import * as gameController from "../controllers/games.controller.js"
import { validateJuego } from "../../middlewares/games.validate.js"
import { validateRol, validateToken } from "../../middlewares/auth.validate.js"

const router = Router()

router.get("/api/juegos", gameController.getJuegos)
router.get("/api/juegos/:id", gameController.getJuegoById)

router.post(
    "/api/juegos",
    [validateToken, validateRol(["admin"]), validateJuego],
    gameController.saveJuego
)

router.delete(
    "/api/juegos/:id",
    [validateToken, validateRol(["admin"])],
    gameController.deleteJuego
)

router.put(
    "/api/juegos/:id",
    [validateToken, validateRol(["admin"]), validateJuego],
    gameController.replaceJuego
)

router.patch(
    "/api/juegos/:id",
    [validateToken, validateRol(["admin"]), validateJuego],
    gameController.updateJuego
)

export default router
