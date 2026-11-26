
import { createContext, useContext, useState } from "react"

export const contexto = createContext()

export function useSession() {
    return useContext(contexto)
}

export function useLogin() {
    const { onLogin } = useSession()
    return onLogin
}

export function useLogout() {
    const { onLogout } = useSession()
    return onLogout
}

export function useUsuario() {
    const { usuario } = useSession()
    return usuario
}

export function useRol() {
    const { usuario } = useSession()
    return usuario?.rol
}

export function SessionProvider({ children }) {
    const [usuario, setUsuario] = useState(() => {
        try {
            return JSON.parse(localStorage.getItem("usuario")) || null
        } catch {
            return null
        }
    })

    const onLogin = (usuario) => {
        localStorage.setItem("usuario", JSON.stringify(usuario))
        setUsuario(usuario)
    }

    const onLogout = () => {
        localStorage.removeItem("usuario")
        setUsuario(null)
    }

    return (
        <contexto.Provider value={{
            usuario,
            onLogin,
            onLogout
        }}>
            {children}
        </contexto.Provider>
    )
}
