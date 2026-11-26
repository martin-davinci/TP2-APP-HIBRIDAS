import { useNavigate, useParams } from "react-router"
import { useForm } from "react-hook-form"
import { juegosSchema } from "../../schemas/juegos"
import { zodResolver } from "@hookform/resolvers/zod"
import { useEffect, useState } from "react"
import { useApiJuegos } from "../../services/juegos.service"
import { useApiCategorias } from "../../services/categorias.service"
import Loading from "../../components/Loading"
import Error from "../../components/Error"

export default function EditarJuego() {
    const navigate = useNavigate()
    const { id } = useParams()

    const [estado, setEstado] = useState("LOADING")
    const [categorias, setCategorias] = useState([])

    const { updateJuego, getJuegoById } = useApiJuegos()
    const { getCategorias } = useApiCategorias()

    const {
        register,
        handleSubmit,
        formState: { errors, isSubmitting },
        reset,
        watch
    } = useForm({
        resolver: zodResolver(juegosSchema)
    })

    const nombre = watch("nombre")
    console.log("Nombre registrado en el formulario:", nombre)

    useEffect(() => {
        Promise.all([
            getJuegoById(id),
            getCategorias()
        ])
            .then(([data, categoriasData]) => {
                setCategorias(categoriasData)

                reset({
                    ...data,
                    categoriaId: data.categoriaId
                })

                setEstado("READY")
            })
            .catch(() => setEstado("ERROR"))
    }, [id])

    const onSubmit = async (datos) => {
        console.log("DATOS DEL FORMULARIO:", datos)

        try {
            await updateJuego(id, datos)
            navigate("/juegos")
        } catch (error) {
            console.error(error)
        }
    }

    if (estado === "LOADING") return <Loading />

    if (estado === "ERROR") {
        return <Error mensaje="No se pudo cargar el juego" />
    }

    return (
        <div className="form2">
            <h2 className="titulo-form d-flex justify-content-center">
                Editar juego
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
                        disabled={isSubmitting}
                        className="button-form"
                    >
                        Guardar cambios
                    </button>
                </form>
            </div>
        </div>
    )
}