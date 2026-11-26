
import { StrictMode, lazy, Suspense } from "react"
import { createRoot } from "react-dom/client"

import "bootstrap/dist/css/bootstrap.min.css"
import "bootstrap/dist/js/bootstrap.bundle.min.js"
import "./style.css"

import { createBrowserRouter } from "react-router"
import { RouterProvider } from "react-router/dom"

import Layout from "./components/Layout.jsx"
import ProtectedRoute from "./components/ProtectedRoute.jsx"
import { SessionProvider } from "./context/session.context.jsx"

const Home = lazy(() => import("./pages/Home.jsx"))
const Catalogo = lazy(() => import("./pages/Catalogo.jsx"))
const Login = lazy(() => import("./pages/auth/Login.jsx"))
const Register = lazy(() => import("./pages/auth/Register.jsx"))
const Logout = lazy(() => import("./pages/auth/Logout.jsx"))

const Juegos = lazy(() => import("./pages/crud/Juegos.jsx"))
const DetalleJuego = lazy(() => import("./pages/crud/DetalleJuego.jsx"))
const DetalleJuegoAdmin = lazy(() => import("./pages/crud/DetalleJuegoAdmin.jsx"))
const NuevoJuego = lazy(() => import("./pages/crud/NuevoJuego.jsx"))
const EditarJuego = lazy(() => import("./pages/crud/EditarJuego.jsx"))
const EliminarJuego = lazy(() => import("./pages/crud/EliminarJuego.jsx"))
const Categorias = lazy(() => import("./pages/crud/Categorias.jsx"))

const CerrarSesion = <Suspense fallback={<div>Cargando...</div>}><Logout /></Suspense>

const router = createBrowserRouter([
    {
        path: "/",
        element: <Layout />,
        children: [
            {
                index: true,
                element: <Suspense fallback={<div>Cargando...</div>}><Home /></Suspense>
            },
            {
                path: "catalogo",
                element: <Suspense fallback={<div>Cargando...</div>}><Catalogo /></Suspense>
            },
            {
                path: "juegos/:id",
                element: <Suspense fallback={<div>Cargando...</div>}><DetalleJuego /></Suspense>
            },
            {
                path: "juegos",
                element: (
                    <Suspense fallback={<div>Cargando...</div>}>
                        <ProtectedRoute element={<Juegos />} rol={["admin"]} />
                    </Suspense>
                )
            },
            {
                path: "juegos/admin/:id",
                element: (
                    <Suspense fallback={<div>Cargando...</div>}>
                        <ProtectedRoute element={<DetalleJuegoAdmin />} rol={["admin"]} />
                    </Suspense>
                )
            },
            {
                path: "categorias",
                element: (
                    <Suspense fallback={<div>Cargando...</div>}>
                        <ProtectedRoute element={<Categorias />} rol={["admin"]} />
                    </Suspense>
                )
            },
            {
                path: "login",
                element: <Suspense fallback={<div>Cargando...</div>}><Login /></Suspense>
            },
            {
                path: "register",
                element: <Suspense fallback={<div>Cargando...</div>}><Register /></Suspense>
            },
            {
                path: "salir",
                element: CerrarSesion
            },
            {
                path: "nuevo-juego",
                element: (
                    <Suspense fallback={<div>Cargando...</div>}>
                        <ProtectedRoute element={<NuevoJuego />} rol={["admin"]} />
                    </Suspense>
                )
            },
            {
                path: "editar-juego/:id",
                element: (
                    <Suspense fallback={<div>Cargando...</div>}>
                        <ProtectedRoute element={<EditarJuego />} rol={["admin"]} />
                    </Suspense>
                )
            },
            {
                path: "eliminar-juego/:id",
                element: (
                    <Suspense fallback={<div>Cargando...</div>}>
                        <ProtectedRoute element={<EliminarJuego />} rol={["admin"]} />
                    </Suspense>
                )
            }
        ]
    },
    {
        path: "*",
        element: <div className="text-center mt-5"><h1>404</h1><p>Página no encontrada</p></div>
    }
])

createRoot(document.getElementById("root")).render(
    <StrictMode>
        <SessionProvider>
            <RouterProvider router={router} />
        </SessionProvider>
    </StrictMode>
)
