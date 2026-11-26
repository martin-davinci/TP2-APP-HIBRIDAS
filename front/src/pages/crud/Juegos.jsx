
import { useEffect, useState } from "react"
import ItemLoading from "../../components/ItemLoading"
import ItemError from "../../components/ItemError"
import ItemJuego from "../../components/ItemJuego"
import { Link } from "react-router"
import { useApiJuegos } from "../../services/juegos.service"

export default function Juegos() {
    const [juegos, setJuegos] = useState([])
    const [estado, setEstado] = useState("LOADING")

    const { getJuegos } = useApiJuegos()

    const fetchApi = async () => {
        setEstado("LOADING")

        try {
            const data = await getJuegos()

            setJuegos(Array.isArray(data) ? data : [])
            setEstado("READY")
        } catch (error) {
            console.error(error)
            setEstado("ERROR")
        }
    }

    useEffect(() => {
        fetchApi()
    }, [])

    let contenido = null

    switch (estado) {
        case "LOADING":
            contenido = <ItemLoading />
            break

        case "READY":
            contenido = juegos.length > 0
                ? juegos.map(juego => (
                    <ItemJuego key={juego._id} juego={juego} />
                ))
                : (
                    <tr>
                        <td colSpan="5" className="text-center">
                            No hay juegos registrados.
                        </td>
                    </tr>
                )
            break

        case "ERROR":
            contenido = <ItemError />
            break

        default:
            contenido = <ItemError />
    }

    return (
        <section className="contenedor-juegos">
            <h1 className="juego-titulo-destacados mb-5">
                Listado de juegos
            </h1>

            <div className="table-responsive">
                <Link to="/nuevo-juego" className="btn-crear">
                    Nuevo Juego
                </Link>

                <table className="table table-dark table-striped align-middle">
                    <thead className="tabla-head">
                        <tr>
                            <th>Imagen</th>
                            <th>Nombre</th>
                            <th>Categoría</th>
                            <th>Desarrollador</th>
                            <th className="text-end">Acciones</th>
                        </tr>
                    </thead>

                    <tbody className="tabla-body">
                        {contenido}
                    </tbody>
                </table>
            </div>
        </section>
    )
}
