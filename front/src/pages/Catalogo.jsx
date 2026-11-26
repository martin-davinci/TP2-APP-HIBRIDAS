import { useEffect, useMemo, useState } from "react"
import { Link } from "react-router"
import { useApiJuegos } from "../services/juegos.service"
import ItemError from "../components/ItemError"

export default function Home() {
  const [juegos, setJuegos] = useState([])
  const [estado, setEstado] = useState("LOADING")
  const [categoriaSeleccionada, setCategoriaSeleccionada] = useState("Todos")

  const { getJuegos } = useApiJuegos()

  const fetchJuegos = async () => {
    setEstado("LOADING")
    try {
      const data = await getJuegos()
      const lista = Array.isArray(data) ? data : data.juegos ?? []
      setJuegos(lista)
      setEstado("READY")
    } catch (error) {
      console.error(error)
      setEstado("ERROR")
    }
  }

  useEffect(() => {
    fetchJuegos()
  }, [])

  const categorias = useMemo(() => {
    const unicas = new Set(
      juegos.map((juego) => juego.categoria).filter(Boolean)
    )
    return ["Todos", ...Array.from(unicas)]
  }, [juegos])

  const juegosFiltrados = useMemo(() => {
    if (categoriaSeleccionada === "Todos") return juegos
    return juegos.filter((juego) => juego.categoria === categoriaSeleccionada)
  }, [juegos, categoriaSeleccionada])

  return (
    <section className="pt-5 pb-1 container-fluid" id="juegos">
      <div className="titulo-destacados-contenedor mx-auto d-flex justify-content-between align-items-end">
        <h2 className="juego-titulo-destacados mb-0">Juegos</h2>
        <div className="d-flex align-items-center gap-3">
          <div className="nav-item dropdown">
            <button className="btn dropdown-toggle nav-link-filtro" type="button" data-bs-toggle="dropdown" aria-expanded="false"> {categoriaSeleccionada === "Todos" ? "Filtrar" : categoriaSeleccionada} </button>
            <ul className="dropdown-menu dropdown-menu-dark" id="drop-lista">
              {categorias.map((categoria) => (
                <li key={categoria}>
                  <button type="button" className={`dropdown-item ${ categoriaSeleccionada === categoria ? "active" : "" }`} onClick={() => setCategoriaSeleccionada(categoria)}>{categoria}</button>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      <div className="mt-5 juegos-cont">
        <div className="mx-auto">
          {estado === "LOADING" && (
            <div className="text-center py-5">
              <div className="spinner-border text-light" role="status">
                <span className="visually-hidden">Cargando...</span>
              </div>
            </div>
          )}

          {estado === "ERROR" && <ItemError />}

          {estado === "READY" && (
            <div className="row row-cols-2 row-cols-md-2 row-cols-lg-4 g-4 mx-auto div-conten2" id="contenedor-juegos">
              {juegosFiltrados.map((juego) => (
                <div className="col" key={juego._id}>
                  <div className="card h-100">
                    <img className="img card-img-top" src={juego.imagen} alt={juego.nombre}/>
                    <div className="card-body">
                      <h2 className="card-title text-light">{juego.nombre}</h2>
                      <p className="card-text text-muted">{juego.categoria}</p>
                    </div>
                    <Link to={`/juegos/${juego._id}`} className="btn-comprar btn btn-primary d-flex justify-content-center border-0 rounded-0" >Ver Más</Link>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  )
}