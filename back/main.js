import express from "express"
import cors from "cors"
import dotenv from "dotenv"

import juegosRoute from "./routes/games.route.js"
import juegosApiRoute from "./api/routes/games.route.js"
import usuariosApiRoute from "./api/routes/users.route.js"
import categoriasApiRoute from "./api/routes/categories.route.js"

dotenv.config()

const app = express()

app.use(cors())
app.use(express.urlencoded({ extended: true }))
app.use(express.json())

app.use("/", express.static("public"))

app.get("/", (req, res) => {
    res.redirect("/juegos")
})

app.use(juegosRoute)
app.use(juegosApiRoute)
app.use(usuariosApiRoute)
app.use(categoriasApiRoute)

const PORT = process.env.PORT || 3333

app.listen(PORT, () => {
    console.log(`Funcionando en http://localhost:${PORT}`)
})
