import { usersLoginSchema, usersRegisterSchema } from "../schemas/users.js"

export async function validateLogin(req, res, next) {
    try {
        req.body = await usersLoginSchema.parseAsync(req.body)
        next()
    } catch (errors) {
        const messages = errors.issues.map(error =>
            `${error.path.join(", ")}: ${error.message}`
        )
        res.status(400).json(messages)
    }
}

export async function validateRegister(req, res, next) {
    try {
        req.body = await usersRegisterSchema.parseAsync(req.body)
        next()
    } catch (errors) {
        const messages = errors.issues.map(error =>
            `${error.path.join(", ")}: ${error.message}`
        )
        res.status(400).json(messages)
    }
}
