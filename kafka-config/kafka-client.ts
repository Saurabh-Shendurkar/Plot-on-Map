import {Kafka} from "kafkajs"

export const kafka_client= new Kafka({
    clientId:'Chai-code',
    brokers:[`localhost:9092`]
})