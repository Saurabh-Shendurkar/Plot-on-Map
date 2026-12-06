import "dotenv/config"
import http from "node:http"
import express from "express"
import { Server } from "socket.io"
import path from "node:path"
import {kafka_client} from "./kafka-config/kafka-client"

const PORT = process.env.PORT ?? 8000

const main = async () => {
    const app = express()
    const server = http.createServer(app) 
    const io = new Server()
    io.attach(server)

    const kafkaProducer= kafka_client.producer()
    await kafkaProducer.connect()

    const kafkaConsumer= kafka_client.consumer({groupId:`socket-server-${PORT}`})
    await kafkaConsumer.connect()
    await kafkaConsumer.subscribe({topics:['location-updates'], fromBeginning:true})
    kafkaConsumer.run({
        eachMessage:async({topic, partition, message, heartbeat})=>{
            const data = await JSON.parse(message.value!.toString())
            console.log(`kafka consumer message recived, data: `,data)
            io.emit('server:location:update',{id:data.id, lat:data.lat, long:data.long})
            await heartbeat()
        }
    })

    app.use(express.static(path.resolve("./public")))
    server.listen(PORT, () => {
        console.log(`server started ${PORT}`)
    })

    //socket handlers
    io.on("connection",(socket)=>{
        console.log(`${socket.id} connected`)

        socket.on('user-location-change',async (userLocation)=>{
            const {lat, long}= userLocation
            console.log(`[socketId:${socket.id}] userLocation: { latitude : ${lat}, longitude : ${long}  }`)

            kafkaProducer.send({
                topic:'location-updates',
                messages:[{
                    key:socket.id,
                    value:JSON.stringify({id:socket.id, lat, long})
                }]
            })
        })

    })

    //express handlers
}

main().catch(e => {
    console.log(e)
})