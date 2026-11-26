
import { useEffect } from "react"
import { useNavigate } from "react-router"
import { useLogout } from "../../context/session.context"

export default function Logout() {
    const navigate = useNavigate()
    const authLogout = useLogout()

    useEffect(() => {
        authLogout()
        navigate("/", { replace: true })
    }, [])

    return <p className="text-center mt-5">Cerrando sesión...</p>
}
