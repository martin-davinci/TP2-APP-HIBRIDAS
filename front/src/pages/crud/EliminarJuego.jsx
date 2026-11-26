
import { useEffect, useState } from "react"
import { Link, useParams, useNavigate } from "react-router"
import Loading from "../../components/Loading"
import Error from "../../components/Error"
import { useApiJuegos } from "../../services/juegos.service"

export default function EliminarJuego() {
    const { id } = useParams()
    const navigate = useNavigate()

    const [estado, setEstado] = useState("LOADING")
    const [juego, setJuego] = useState(null)

    const { deleteJuego, getJuegoById } = useApiJuegos()

    useEffect(() => {
        getJuegoById(id)
            .then(data => {
                setJuego(data)
                setEstado("READY")
            })
            .catch(() => setEstado("ERROR"))
    }, [id])

    const handleBorrar = async (e) => {
        e.preventDefault()

        try {
            await deleteJuego(id)
            navigate("/juegos")
        } catch (error) {
            console.error(error)
        }
    }

    if (estado === "ERROR") return <Error mensaje="Juego no encontrado" />
    if (estado === "LOADING") return <Loading />

    return (
        <div className="container my-5">
            <div className="row">
                <div className="col-12 col-md-6 col-lg-4">
                    <img
                        className="img-fluid"
                        style={{ maxWidth: "250px" }}
                        src={juego.imagen}
                        alt={juego.nombre}
                    />
                </div>

                <div className="col-12 col-md-6 col-lg-8">
                    <h2>¿Desea borrar {juego.nombre}?</h2>

                    <p>Descripción: {juego.descripcion}</p>
                    <p>Categoría: {juego.categoria}</p>
                    <p>Desarrollador: {juego.desarrollador}</p>
                    <p>Plataforma: {juego.plataforma}</p>

                    <form onSubmit={handleBorrar}>
                        <button type="submit" className="btn btn-outline-danger">
                            Borrar
                        </button>
                    </form>
                </div>
            </div>

            <Link to="/juegos" className="btn btn-outline-primary mt-5">
                Volver
            </Link>
        </div>
    )
}
