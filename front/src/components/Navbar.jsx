
import { Link } from "react-router"
import { useUsuario } from "../context/session.context"

export default function Navbar() {
    const usuario = useUsuario()

    return (
        <nav className="navbar bg-body-tertiary fixed-top m-0 p-0">
            <div className="b-navegacion container-fluid p-4">
                <Link className="titulo" to="/">BoxGaming</Link>
                <button className="navbar-toggler" type="button" data-bs-toggle="offcanvas" data-bs-target="#panel_navegacion" aria-controls="panel_navegacion" aria-label="Toggle navigation"><span className="navbar-toggler-icon"></span></button>
                <div className="offcanvas offcanvas-end" tabIndex={-1} id="panel_navegacion" aria-labelledby="panel_navegacionLabel">
                    <div className="offcanvas-header d-flex justify-content-between pt-4">
                        <h2 className="titulo offcanvas-title text-light">BoxGaming</h2>
                        <button type="button" className="btn-cruz fs-5" data-bs-dismiss="offcanvas" aria-label="Cerrar">X</button>
                    </div>

                    <div className="offcanvas-body">
                        <ul className="navbar-nav flex-grow-1 pe-3">
                            <li className="nav-item">
                                <Link className="nav-link" to="/">
                                    Inicio
                                </Link>
                            </li>
                            <li className="nav-item">
                                <Link className="nav-link" to="/catalogo">
                                    Catálogo
                                </Link>
                            </li>

                            {usuario?.rol === "admin" && (
                                <>
                                    <li className="nav-item">
                                        <Link className="nav-link" to="/juegos">
                                            Juegos
                                        </Link>
                                    </li>
                                    <li className="nav-item">
                                        <Link className="nav-link" to="/categorias">
                                            Categorias
                                        </Link>
                                    </li>
                                </>
                            )}

                            {usuario ? (
                                <li className="nav-item">
                                    <Link className="nav-link" to="/salir">
                                        Cerrar sesión
                                    </Link>
                                </li>
                            ) : (
                                <>
                                    <li className="nav-item">
                                        <Link className="nav-link" to="/login">
                                            Iniciar sesión
                                        </Link>
                                    </li>

                                    <li className="nav-item">
                                        <Link className="nav-link" to="/register">
                                            Registro
                                        </Link>
                                    </li>
                                </>
                            )}
                        </ul>
                    </div>
                </div>
            </div>
        </nav>
    )
}
