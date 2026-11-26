import React from 'react'
import { Link } from 'react-router'

export default function Home() {
  return (
    <section className="general-cont pt-5 pb-5 container-fluid text-light">
      <div className="titulo-destacados-contenedor mx-auto" id="home">
        <h1 className="juego-titulo-destacados fs-1 m-0 p-0">Bienvenido a BoxGaming</h1>
        <p className="mt-3 text-white-50">Descubrí los mejores videojuegos y explorá nuestro catálogo completo.</p>
        <Link to="/catalogo" className="crear-juego mt-2">Ver Juegos</Link>
      </div>
      <div className="mt-5">
        <div className="mx-auto">
          <div className="row row-cols-1 row-cols-md-2 row-cols-lg-3 g-4 mx-auto div-conten2" id="contenedor-juegos">
            <div className="col">
              <div className="card h-100" id='home-cont'>
                <div className="card-body">
                  <h2 className="card-title text-light">Nosotros</h2>
                  <p className="card-text text-muted">BoxGaming nace como una plataforma web pensada para centralizar y organizar videojuegos en un entorno ágil, combinando diseño limpio, navegación clara y gestión de datos en tiempo real.</p>
                </div>
              </div>
            </div>
            <div className="col">
              <div className="card h-100" id='home-cont'>
                <div className="card-body">
                  <h2 className="card-title text-light">Catálogo</h2>
                  <p className="card-text text-muted">Explorá todos los títulos disponibles en BoxGaming, revisá sus fichas con descripción, categoría y desarrollador, y accedé a sus enlaces de plataforma de forma simple y directa.</p>
                </div>
              </div>
            </div>
            <div className="col">
              <div className="card h-100" id='home-cont'>
                <div className="card-body">
                  <h2 className="card-title text-light">Comunidad</h2>
                  <p className="card-text text-muted">Registrate e iniciá sesión para formar parte de BoxGaming, acceder a funciones personalizadas dentro de la plataforma y compartir un espacio pensado para jugadores.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}