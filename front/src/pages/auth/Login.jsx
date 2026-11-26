
import { useNavigate, Link } from "react-router"
import { useApiAuth } from "../../services/auth.service"
import { useLogin } from "../../context/session.context"
import { useState } from "react"
import Alert from "../../components/Alert"

export default function Login() {
    const navigate = useNavigate()
    const [alert, setAlert] = useState({ message: "", type: "" })

    const { login } = useApiAuth()
    const authLogin = useLogin()

    const handleSubmit = async (e) => {
        e.preventDefault()

        const email = e.target.email.value
        const password = e.target.pass.value

        try {
            const usuario = await login({ email, password })

            authLogin(usuario)

            navigate(usuario.rol === "admin" ? "/juegos" : "/catalogo")
        } catch (error) {
            setAlert({
                message: error.message || "Usuario o contraseña incorrectos",
                type: "error"
            })
        }
    }

    return (
        <div className="d-flex justify-content-center container-fluid">
            {alert.message && (
                <Alert message={alert.message} type={alert.type} />
            )}
            <div className="form2" style={{ width: "500px" }}>
                <h2 className="titulo-form d-flex justify-content-center">Iniciar sesión</h2>
                <form className="form_consulta w-100" id="form-registro" onSubmit={handleSubmit}>
                    <div>
                        <label htmlFor="email" className="form-label">Email</label>
                        <input type="email" className="for2 container-fluid mb-3 p-3" id="email" name="email" required placeholder="Email"/>
                    </div>

                    <div>
                        <label htmlFor="pass" className="form-label">Contraseña</label>
                        <input type="password" className="for2 container-fluid mb-3 p-3" id="pass" name="pass" required placeholder="Contraseña"/>
                    </div>
                    <button type="submit" className="button-form mt-3">Ingresar</button>
                </form>
                <p className="text-center mt-3 mb-0">¿No tenés cuenta? <Link to="/register">Registrate</Link></p>
            </div>
        </div>
    )
}
