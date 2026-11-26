
import { ObjectId } from "mongodb"
import { db as conexion } from "../config/db.js"
import bcrypt from "bcrypt"
import jwt from "jsonwebtoken"

export async function getUsers() {
    const db = conexion()

    return await db.collection("usuarios")
        .find({}, { projection: { password: 0 } })
        .toArray()
}

export async function getUserById(id) {
    const db = conexion()

    if (!ObjectId.isValid(id)) return null

    return await db.collection("usuarios").findOne(
        { _id: new ObjectId(id) },
        { projection: { password: 0 } }
    )
}

export async function userExists(id) {
    const db = conexion()

    if (!ObjectId.isValid(id)) return false

    const count = await db.collection("usuarios")
        .countDocuments({ _id: new ObjectId(id) })

    return count > 0
}

export async function saveUsers(usuario) {
    const db = conexion()

    const existe = await db.collection("usuarios").findOne({
        $or: [
            { email: usuario.email },
            { username: usuario.username }
        ]
    })

    if (existe) return false

    const nuevoUsuario = {
        name: usuario.name,
        username: usuario.username,
        email: usuario.email,
        rol: "user",
        password: await bcrypt.hash(usuario.password, 10)
    }

    const resultado = await db.collection("usuarios")
        .insertOne(nuevoUsuario)

    return {
        _id: resultado.insertedId,
        name: nuevoUsuario.name,
        username: nuevoUsuario.username,
        email: nuevoUsuario.email,
        rol: nuevoUsuario.rol
    }
}

export async function login(usuario) {
    const db = conexion()

    const usuarioDB = await db.collection("usuarios")
        .findOne({ email: usuario.email })

    if (!usuarioDB) return false

    const valido = await bcrypt.compare(
        usuario.password,
        usuarioDB.password
    )

    if (!valido) return false

    const payload = {
        _id: usuarioDB._id.toString(),
        email: usuarioDB.email,
        usuario: usuarioDB.username,
        name: usuarioDB.name,
        rol: usuarioDB.rol
    }

    const token = jwt.sign(
        payload,
        process.env.JWT_SECRET || "boxgaming_clave_secreta",
        { expiresIn: "2h" }
    )

    return {
        ...payload,
        token
    }
}
