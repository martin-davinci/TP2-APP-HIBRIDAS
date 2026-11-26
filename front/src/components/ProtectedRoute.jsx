
import { Navigate } from "react-router"
import { useUsuario } from "../context/session.context"

export default function ProtectedRoute({ element, rol }) {
    const usuario = useUsuario()

    if (!usuario) {
        return <Navigate to="/login" replace />
    }

    if (!rol.includes(usuario.rol)) {
        return <Navigate to="/" replace />
    }

    return element
}
