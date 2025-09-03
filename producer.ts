import { Kafka } from "kafkajs";

async function runProducer() {
  const kafka = new Kafka({
    clientId: "test-producer",
    brokers: ["localhost:29092"],
  });

  const producer = kafka.producer();

  await producer.connect();

  console.log("🚀 Producer connected");

  const sendResult = await producer.send({
    topic: "test-topic",
    messages: [
      { key: "key1", value: "Hello Kafka from Bun + TS 🚀" },
      { key: "key2", value: "Another message" },
    ],
  });

  console.log("✅ Messages sent:", sendResult);

  await producer.disconnect();
}

runProducer().catch((err) => {
  console.error("❌ Producer error:", err);
  process.exit(1);
});
