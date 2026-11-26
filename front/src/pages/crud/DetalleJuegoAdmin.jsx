
import { useEffect, useState } from "react"
import { Link, useParams } from "react-router"
import Loading from "../../components/Loading"
import Error from "../../components/Error"
import { useApiJuegos } from "../../services/juegos.service"

export default function DetalleJuegoAdmin() {
    const { id } = useParams()

    const [estado, setEstado] = useState("LOADING")
    const [juego, setJuego] = useState(null)

    const { getJuegoById } = useApiJuegos()

    useEffect(() => {
        getJuegoById(id)
            .then(data => {
                setJuego(data)
                setEstado("READY")
            })
            .catch(() => setEstado("ERROR"))
    }, [id])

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
                    <h2>{juego.nombre}</h2>
                    <p>Descripción: {juego.descripcion}</p>
                    <p>Categoría: {juego.categoria}</p>
                    <p>Desarrollador: {juego.desarrollador}</p>
                    <a href={juego.plataforma} target="_blank" rel="noreferrer" className="comprar">Steam</a>

                    <div className="d-flex gap-2 mt-3">
                        <Link className="btn btn-warning" to={`/editar-juego/${juego._id}`}>Editar</Link>
                        <Link className="btn btn-danger" to={`/eliminar-juego/${juego._id}`}>Eliminar</Link>
                    </div>
                </div>
            </div>

            <Link to="/juegos" className="btn btn-outline-primary mt-5">
                Volver
            </Link>
        </div>
    )
}
