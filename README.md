# Kafka Test with Bun + TypeScript

This project demonstrates a simple **Kafka producer and consumer** using [KafkaJS](https://www.npmjs.com/package/kafkajs) with [Bun](https://bun.sh/).

## 🚀 Prerequisites

- [Docker](https://www.docker.com/) running with the provided `docker-compose.yml` (Kafka broker available at `localhost:29092`)
- [Bun](https://bun.sh/) installed

## 📦 Install dependencies

```bash
bun install
```

Run the consumer

```bash
bun run consumer.ts
```

This will connect to Kafka and listen for messages on test-topic.

Run the producer

```bash
bun run producer.ts
```

This will send test messages to Kafka. You should see them appear in the consumer logs.

## Configuration

Kafka broker: localhost:29092 (external listener configured in docker-compose.yml)

Topic: test-topic

Consumer group: test-group
