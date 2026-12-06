import "dotenv/config"
import http from "node:http"
import express from "express"
import { Server } from "socket.io"
import path from "node:path"
const PORT = process.env.PORT ?? 8000

const main = async () => {
    const app = express()
    const server = http.createServer(app) 
    const io = new Server()
    io.attach(server)

    app.use(express.static(path.resolve("./public")))
    server.listen(PORT, () => {
        console.log(`server started ${PORT}`)
    })

    //socket handlers
    io.on("connection",(socket)=>{
        console.log(`${socket.id} connected`)

        socket.on('user-location-change',(userLocation)=>{
            const {lat, long}= userLocation
            console.log(`[socketId:${socket.id}] userLocation: { latitude : ${lat}, longitude : ${long}  }`)
        })
    })

    //express handlers
}

main().catch(e => {
    console.log(e)
})