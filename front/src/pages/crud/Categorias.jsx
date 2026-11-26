
import { useEffect, useState } from "react"
import { useApiCategorias } from "../../services/categorias.service"

export default function Categorias() {
    const [categorias, setCategorias] = useState([])
    const [nombre, setNombre] = useState("")
    const [descripcion, setDescripcion] = useState("")
    const [idEditar, setIdEditar] = useState(null)
    const [mensaje, setMensaje] = useState("")

    const {
        getCategorias,
        createCategoria,
        updateCategoria,
        deleteCategoria
    } = useApiCategorias()

    const cargarCategorias = async () => {
        try {
            const data = await getCategorias()
            setCategorias(data)
        } catch (error) {
            setMensaje(error.message)
        }
    }

    useEffect(() => {
        cargarCategorias()
    }, [])

    const guardarCategoria = async (e) => {
        e.preventDefault()

        const datos = { nombre, descripcion }

        try {
            if (idEditar) {
                await updateCategoria(idEditar, datos)
                setMensaje("Categoría actualizada")
            } else {
                await createCategoria(datos)
                setMensaje("Categoría creada")
            }

            setNombre("")
            setDescripcion("")
            setIdEditar(null)

            cargarCategorias()
        } catch (error) {
            setMensaje(error.message)
        }
    }

    const editar = (categoria) => {
        setIdEditar(categoria._id)
        setNombre(categoria.nombre)
        setDescripcion(categoria.descripcion)
        setMensaje("")
    }

    const eliminar = async (id) => {
        if (!confirm("¿Desea eliminar esta categoría?")) return

        try {
            await deleteCategoria(id)
            setMensaje("Categoría eliminada")
            cargarCategorias()
        } catch (error) {
            setMensaje(error.message)
        }
    }

    const cancelarEdicion = () => {
        setIdEditar(null)
        setNombre("")
        setDescripcion("")
    }

    return (
        <section className="container my-5">
            <h1 className="juego-titulo-destacados mb-4">
                Administrar categorías
            </h1>

            {mensaje && (
                <div className="alert alert-info">
                    {mensaje}
                </div>
            )}

            <form onSubmit={guardarCategoria} className="card p-4 mb-4">
                <h3>
                    {idEditar ? "Editar categoría" : "Nueva categoría"}
                </h3>

                <div className="mb-3">
                    <label htmlFor="nombre" className="form-label">
                        Nombre
                    </label>

                    <input
                        id="nombre"
                        className="form-control"
                        value={nombre}
                        onChange={(e) => setNombre(e.target.value)}
                        minLength={3}
                        required
                    />
                </div>

                <div className="mb-3">
                    <label htmlFor="descripcion" className="form-label">
                        Descripción
                    </label>

                    <textarea
                        id="descripcion"
                        className="form-control"
                        value={descripcion}
                        onChange={(e) => setDescripcion(e.target.value)}
                        minLength={5}
                        required
                    />
                </div>

                <div className="d-flex gap-2">
                    <button type="submit" className="btn btn-primary">
                        {idEditar ? "Guardar cambios" : "Crear categoría"}
                    </button>

                    {idEditar && (
                        <button
                            type="button"
                            className="btn btn-secondary"
                            onClick={cancelarEdicion}
                        >
                            Cancelar
                        </button>
                    )}
                </div>
            </form>

            <div className="table-responsive">
                <table className="table table-dark table-striped">
                    <thead>
                        <tr>
                            <th>Nombre</th>
                            <th>Descripción</th>
                            <th>Acciones</th>
                        </tr>
                    </thead>

                    <tbody>
                        {categorias.map(categoria => (
                            <tr key={categoria._id}>
                                <td>{categoria.nombre}</td>
                                <td>{categoria.descripcion}</td>
                                <td>
                                    <button
                                        className="btn btn-warning btn-sm me-2"
                                        onClick={() => editar(categoria)}
                                    >
                                        Editar
                                    </button>

                                    <button
                                        className="btn btn-danger btn-sm"
                                        onClick={() => eliminar(categoria._id)}
                                    >
                                        Eliminar
                                    </button>
                                </td>
                            </tr>
                        ))}

                        {categorias.length === 0 && (
                            <tr>
                                <td colSpan="3" className="text-center">
                                    No hay categorías registradas.
                                </td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>
        </section>
    )
}
