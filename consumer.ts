import { Kafka } from "kafkajs";

async function runConsumer() {
  const kafka = new Kafka({
    clientId: "test-consumer",
    brokers: ["localhost:29092"],
  });

  const consumer = kafka.consumer({ groupId: "test-group" });

  await consumer.connect();
  console.log("📡 Consumer connected");

  await consumer.subscribe({ topic: "test-topic", fromBeginning: true });

  await consumer.run({
    eachMessage: async ({ topic, partition, message }) => {
      console.log(
        `📥 [${topic}] Partition: ${partition}, Key: ${message.key?.toString()}, Value: ${message.value?.toString()}`
      );
    },
  });
}

runConsumer().catch((err) => {
  console.error("❌ Consumer error:", err);
  process.exit(1);
});
