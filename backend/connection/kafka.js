const { Kafka } = require("kafkajs");

const kafka = new Kafka({
  clientId: "trading-app",
  
  brokers: [process.env.KAFKA_BROKER||"localhost:9092"], // Ensure this is "localhost:9092" or similar
});
console.log(process.env.REDIS_URL)
const producer = kafka.producer();

// Create a function to manage the connection safely
const connectProducer = async () => {
  try {
    await producer.connect();
 
console.log("Successfully connected to Kafka Broker");
  } catch (error) {
    console.error("Failed to connect to Kafka:", error);
    process.exit(1); // Exit if the message broker is critical to your app
  }
};

// Start the connection process immediately
connectProducer();

module.exports = { producer };