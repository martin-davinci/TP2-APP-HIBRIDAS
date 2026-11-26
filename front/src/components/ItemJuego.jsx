
import { Link } from "react-router"

export default function ItemJuego({ juego }) {
    return (
        <tr>
            <td>
                <img
                    className="img-tabla"
                    src={juego.imagen}
                    alt={juego.nombre}
                />
            </td>

            <td>{juego.nombre}</td>
            <td>{juego.categoria}</td>
            <td>{juego.desarrollador}</td>

            <td className="text-end">
                <Link
                    className="btn-tabla m-1"
                    to={`/juegos/admin/${juego._id}`}
                >
                    Ver
                </Link>

                <Link
                    className="btn-tabla m-1"
                    to={`/editar-juego/${juego._id}`}
                >
                    Editar
                </Link>

                <Link
                    className="btn-tabla m-1"
                    to={`/eliminar-juego/${juego._id}`}
                >
                    Eliminar
                </Link>
            </td>
        </tr>
    )
}
