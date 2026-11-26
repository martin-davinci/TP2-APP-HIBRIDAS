import { useNavigate } from "react-router"
import { useForm } from "react-hook-form"
import { juegosSchema } from "../../schemas/juegos"
import { zodResolver } from "@hookform/resolvers/zod"
import { useApiJuegos } from "../../services/juegos.service"
import { useApiCategorias } from "../../services/categorias.service"
import { useEffect, useState } from "react"

export default function NuevoJuego() {
    const navigate = useNavigate()

    const [categorias, setCategorias] = useState([])

    const { createJuego } = useApiJuegos()
    const { getCategorias } = useApiCategorias()

    const {
        register,
        handleSubmit,
        formState: { errors, isSubmitting }
    } = useForm({
        resolver: zodResolver(juegosSchema)
    })

    useEffect(() => {
        getCategorias()
            .then(data => setCategorias(data))
            .catch(error => console.error(error))
    }, [])

    const onSubmit = async (datos) => {
        try {
            await createJuego(datos)
            navigate("/juegos")
        } catch (error) {
            console.error(error)
        }
    }

    return (
        <div className="form2">
            <h2 className="titulo-form d-flex justify-content-center">
                Nuevo juego
            </h2>

            <div className="formu mx-auto d-flex justify-content-center">
                <form
                    className="form_consulta w-100"
                    id="form-registro"
                    onSubmit={handleSubmit(onSubmit)}
                >
                    <div>
                        <label className="form-label" htmlFor="nombre">
                            Nombre
                        </label>

                        <input
                            className="for2 container-fluid mb-3 p-3"
                            {...register("nombre")}
                            id="nombre"
                            placeholder="Nombre"
                        />

                        {errors.nombre && (
                            <p className="text-danger">{errors.nombre.message}</p>
                        )}
                    </div>

                    <div>
                        <label className="form-label" htmlFor="descripcion">
                            Descripción
                        </label>

                        <textarea
                            className="for2 container-fluid mb-3 p-3"
                            {...register("descripcion")}
                            id="descripcion"
                            placeholder="Descripción"
                        />

                        {errors.descripcion && (
                            <p className="text-danger">{errors.descripcion.message}</p>
                        )}
                    </div>

                    <div>
                        <label className="form-label" htmlFor="categoriaId">
                            Categoría
                        </label>

                        <select
                            className="for2 container-fluid mb-3 p-3"
                            {...register("categoriaId")}
                            id="categoriaId"
                            defaultValue=""
                        >
                            <option value="">Seleccionar categoría</option>

                            {categorias.map(categoria => (
                                <option key={categoria._id} value={categoria._id}>
                                    {categoria.nombre}
                                </option>
                            ))}
                        </select>

                        {errors.categoriaId && (
                            <p className="text-danger">{errors.categoriaId.message}</p>
                        )}
                    </div>

                    <div>
                        <label className="form-label" htmlFor="desarrollador">
                            Desarrollador
                        </label>

                        <input
                            className="for2 container-fluid mb-3 p-3"
                            {...register("desarrollador")}
                            id="desarrollador"
                            placeholder="Desarrollador"
                        />

                        {errors.desarrollador && (
                            <p className="text-danger">{errors.desarrollador.message}</p>
                        )}
                    </div>

                    <div>
                        <label className="form-label" htmlFor="plataforma">
                            Plataforma
                        </label>

                        <input
                            className="for2 container-fluid mb-3 p-3"
                            {...register("plataforma")}
                            id="plataforma"
                            placeholder="URL Plataforma"
                        />

                        {errors.plataforma && (
                            <p className="text-danger">{errors.plataforma.message}</p>
                        )}
                    </div>

                    <div>
                        <label className="form-label" htmlFor="imagen">
                            Imagen
                        </label>

                        <input
                            className="for2 container-fluid mb-3 p-3"
                            {...register("imagen")}
                            id="imagen"
                            placeholder="Imagen"
                        />

                        {errors.imagen && (
                            <p className="text-danger">{errors.imagen.message}</p>
                        )}
                    </div>

                    <button
                        type="submit"
                        disabled={isSubmitting || categorias.length === 0}
                        className="button-form"
                    >
                        Guardar
                    </button>

                    {categorias.length === 0 && (
                        <p className="text-warning mt-2">
                            Primero tenés que crear una categoría.
                        </p>
                    )}
                </form>
            </div>
        </div>
    )
}