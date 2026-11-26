
import { juegosSchema } from "../schemas/juegosSchema.js"

export async function validateJuego(req, res, next) {
    try {
        req.body = await juegosSchema.parseAsync(req.body)
        next()
    } catch (errors) {
        const messages = errors.issues.map(error =>
            `${error.path.join(", ")}: ${error.message}`
        )
        res.status(400).json(messages)
    }
}
