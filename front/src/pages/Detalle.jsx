import { useEffect, useState } from 'react'
import { useParams } from 'react-router'
import Loading from '../../components/Loading'
import Error from '../../components/Error'
import DetalleJuego from '../../components/DetalleJuego'

export default function DetalleJuegoPage() {
    const { id } = useParams()
    const [estado, setEstado] = useState("LOADING")
    const [juego, setJuego] = useState(null)

    useEffect(() => {
        setEstado("LOADING")
        fetch(`http://localhost:3333/api/juegos/${id}`)
            .then(res => {
                if (!res.ok) throw new Error(`Error HTTP: ${res.status}`)
                return res.json()
            })
            .then(data => {
                const detalle = data?.juego ?? data?.data ?? data
                setJuego(detalle)
                setEstado("READY")
            })
            .catch(() => setEstado("ERROR"))
    }, [id])

    if (estado === "ERROR") return <Error mensaje="Juego no encontrado" />
    if (estado === "LOADING") return <Loading />

    return <DetalleJuego juego={juego} />
}