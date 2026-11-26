
import { useNavigate, Link } from "react-router"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { usersRegisterSchema } from "../../schemas/users"
import { useApiAuth } from "../../services/auth.service"
import { useState } from "react"
import Alert from "../../components/Alert"

export default function Register() {
    const navigate = useNavigate()
    const [alert, setAlert] = useState({ message: "", type: "" })

    const { register: registerApi } = useApiAuth()

    const {
        register,
        handleSubmit,
        formState: { errors, isSubmitting }
    } = useForm({
        resolver: zodResolver(usersRegisterSchema)
    })

    const onSubmit = async (usuario) => {
        try {
            await registerApi(usuario)

            navigate("/login")
        } catch (error) {
            setAlert({
                message: error.message || "No se pudo registrar el usuario",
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
                <h2 className="titulo-form d-flex justify-content-center">Registrar usuario</h2>
                <form className="form_consulta w-100" id="form-registro" onSubmit={handleSubmit(onSubmit)}>
                    <div>
                        <label htmlFor="name" className="form-label">Nombre</label>
                        <input type="text" className="for2 container-fluid mb-3 p-3" id="name" {...register("name")} placeholder="Nombre"/>{errors.name && <p className="text-danger">{errors.name.message}</p>}
                    </div>

                    <div>
                        <label htmlFor="username" className="form-label">Nombre de usuario</label>
                        <input type="text" className="for2 container-fluid mb-3 p-3" id="username" {...register("username")} placeholder="Nombre de usuario"/>{errors.username && <p className="text-danger">{errors.username.message}</p>}
                    </div>

                    <div>
                        <label htmlFor="email" className="form-label">Email</label>
                        <input type="email" className="for2 container-fluid mb-3 p-3" id="email" {...register("email")} placeholder="Email"/>{errors.email && <p className="text-danger">{errors.email.message}</p>}
                    </div>

                    <div>
                        <label htmlFor="password" className="form-label">Contraseña</label>
                        <input type="password" className="for2 container-fluid mb-3 p-3" id="password" {...register("password")} placeholder="Contraseña"/>{errors.password && <p className="text-danger">{errors.password.message}</p>}
                    </div>

                    <div>
                        <label htmlFor="passwordConfirm" className="form-label">Confirmar contraseña</label>
                        <input type="password" className="for2 container-fluid mb-3 p-3" id="passwordConfirm" {...register("passwordConfirm")} placeholder="Confirmar contraseña"/>{errors.passwordConfirm && (<p className="text-danger">{errors.passwordConfirm.message}</p>)}
                    </div>
                    <button disabled={isSubmitting} type="submit" className="button-form mt-3">Registrarse</button>
                </form>
                <p className="text-center mt-3 mb-0">¿Ya tenés cuenta? <Link to="/login">Iniciá sesión</Link></p>
            </div>
        </div>
    )
}
