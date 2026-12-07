import {kafka_client} from "./kafka-client"
import "dotenv/config"

const PORT= process.env.PORT||8001

const kafkaConsumer= kafka_client.consumer({groupId:`db-connector-${PORT}`})
await kafkaConsumer.connect()
await kafkaConsumer.subscribe({topics:['location-updates'], fromBeginning: true})
kafkaConsumer.run({
   eachMessage:async({topic,message,partition,heartbeat})=>{
    const data =JSON.parse(message.value!.toString())
    console.log(`insert into db :`, data)
    await heartbeat()
   }
})