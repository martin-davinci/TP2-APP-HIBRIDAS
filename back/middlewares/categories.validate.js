
import { categoriesSchema } from "../schemas/categories.js"

export async function validateCategoria(req, res, next) {
    try {
        req.body = await categoriesSchema.parseAsync(req.body)
        next()
    } catch (errors) {
        const messages = errors.issues.map(error =>
            `${error.path.join(", ")}: ${error.message}`
        )
        res.status(400).json(messages)
    }
}
