import {kafka_client} from "./kafka-client"

async function setup() {
    const admin= kafka_client.admin()
    console.log("kafka admin connecting....")
    await admin.connect()
    console.log("kafka admin connection success.")
    try {
        const topicCreation=await admin.createTopics({
            topics:[{topic:'location-updates', numPartitions:2}]
        })
        if(topicCreation) console.log("created topics")
    } finally {
        console.log("\nkafka admin disconnecting.")
        await admin.disconnect()
    }
}

setup()
    .catch((error) => {
        console.error("Kafka admin setup failed:", error)
        process.exitCode = 1
    })