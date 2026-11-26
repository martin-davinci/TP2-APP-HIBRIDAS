import { MongoClient } from "mongodb"

export function db() {
    const MONGO_URI = process.env.MONGO_URI || "mongodb+srv://admin:ah-parcial1@ah.ynfwpdb.mongodb.net/?appName=AH"
    const client = new MongoClient(MONGO_URI)
    const db = client.db("AH20232CP1")
    return db
}

export function client() {
    const MONGO_URI = process.env.MONGO_URI || "mongodb+srv://admin:ah-parcial1@ah.ynfwpdb.mongodb.net/?appName=AH"
    const client = new MongoClient(MONGO_URI)
    return client
}
