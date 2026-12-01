import "dotenv/config"
import http from "node:http"
import express from "express"
import { Server } from "socket.io"
import path from "node:path"
const PORT = process.env.PORT ?? 8000

const main = async () => {
    const app = express()
    const server = http.createServer(app) 
    const socket = new Server()
    socket.attach(server)

    app.use(express.static(path.resolve("./public")))
    server.listen(PORT, () => {
        console.log(`server started ${PORT}`)
    })

    //socket handlers

    //express handlers
}

main().catch(e => {
    console.log(e)
})