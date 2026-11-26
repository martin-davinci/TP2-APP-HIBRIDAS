
export function call(uri, method = "GET", body = undefined) {
    const url = import.meta.env.VITE_API_URL || "http://localhost:3333/api"

    const usuario = JSON.parse(localStorage.getItem("usuario") || "null")

    const headers = {
        "Content-Type": "application/json"
    }

    if (usuario?.token) {
        headers.authorization = "Bearer " + usuario.token
    }

    return fetch(url + uri, {
        method,
        headers,
        body: body === undefined ? undefined : JSON.stringify(body)
    }).then(async (res) => {
        const data = await res.json()

        if (!res.ok) {
            throw new Error(data.message || "Error en la solicitud")
        }

        return data
    })
}
