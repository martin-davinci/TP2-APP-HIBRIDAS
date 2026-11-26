
import jwt from "jsonwebtoken"

export function validateToken(req, res, next) {
    try {
        const auth = req.headers.authorization

        if (!auth) {
            throw new Error("Token inexistente")
        }

        const [bearer, token] = auth.split(" ")

        if (bearer !== "Bearer" || !token) {
            throw new Error("Token inválido")
        }

        const payload = jwt.verify(
            token,
            process.env.JWT_SECRET || "boxgaming_clave_secreta"
        )

        req.usuario = payload

        next()
    } catch (error) {
        res.status(401).json({
            message: "No está autorizado para ingresar"
        })
    }
}

export function validateRol(roles) {
    return (req, res, next) => {
        if (roles.includes(req.usuario.rol)) {
            next()
        } else {
            res.status(403).json({
                message: "No tiene permisos para realizar esta acción"
            })
        }
    }
}
