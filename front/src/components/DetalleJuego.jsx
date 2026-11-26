import { Link } from "react-router"

export default function DetalleJuego({ juego }) {
    if (!juego) {
        return <p className="text-white-50">Cargando detalle del juego...</p>
    }

    return (
        <div className="container my-4">
            <div className="row g-4 align-items-start">
                <div className="col-12 col-md-6 col-lg-4">
                    <img
                        className="img-fluid rounded"
                        style={{ maxWidth: "250px" }}
                        src={juego.imagen}
                        alt={juego.nombre}
                    />
                </div>
                <div className="col-12 col-md-6 col-lg-8">
                    <h2>{juego.nombre}</h2>
                    <p><strong>Categoría:</strong> {juego.categoria}</p>
                    <p><strong>Desarrollador:</strong> {juego.desarrollador}</p>
                    <p><strong>Plataforma:</strong> {juego.plataforma}</p>
                    <p className="descripcion">{juego.descripcion}</p>
                    <button type="button" className="btn btn-outline-success">
                        Comprar
                    </button>
                </div>
            </div>
            <Link to="/juegos" className="btn btn-outline-primary mt-5">
                Volver
            </Link>
        </div>
    )
}