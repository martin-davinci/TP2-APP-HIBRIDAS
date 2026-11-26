import { Link } from "react-router"

export default function Footer() {
    return (
        <footer>
            <div className="divisor container-fluid"></div>
            <div className="contenido">
                <div className="informacion p-5 container-sm">
                    <h2 className="info-titulo"><Link to="/">BoxGaming</Link></h2>

                    <div className="redes">
                        <a href="https://www.instagram.com/" target="_blank" rel="noreferrer">
                            <img className="modal-redes" src="/public//img/iconos/instagram.png" alt="Ícono de la red social Instagram"/>
                        </a>
                        <a href="https://x.com/?lang=es" target="_blank" rel="noreferrer">
                            <img className="modal-redes" src="/public/img/iconos/twitter.png" alt="Ícono de la red social Twitter"/>
                        </a>
                        <a href="https://www.facebook.com/?locale=es_LA" target="_blank" rel="noreferrer">
                            <img className="modal-redes" src="/public/img/iconos/facebook.png" alt="Ícono de la red social Facebook"/>
                        </a>
                    </div>
                    <a href="https://www.google.com/search?q=pol%C3%ADtica+de+privacidad" target="_blank" rel="noreferrer" className="politica-text d-flex justify-content-center">Política de Privacidad</a>
                </div>
            </div>
            <p className="copy text-center">Copyright &copy; {new Date().getFullYear()} | BoxGaming - Todos los derechos reservados.</p>
        </footer>
    )
}