import "dotenv/config"
import http from "node:http"
import express from "express"
import { Server } from "socket.io"
const PORT = process.env.PORT ?? 8000

const main = async () => {
    const app = express()
    const server = http.createServer(app)
    const socket = new Server()
    socket.attach(server)

    server.listen(PORT, () => {
        console.log(`server started ${PORT}`)
    })

}

main().catch(e => {
    console.log(e)
})