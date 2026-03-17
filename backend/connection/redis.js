const { createClient } = require("redis");

const redis = createClient({
   
  url: process.env.REDIS_URL,
});

// Event listener for a successful connection
redis.on("connect", () => {
  console.log("Redis connected successfully ✅");
});

// Event listener for errors (prevents app crashes)
redis.on("error", (err) => {
  console.error("Redis Client Error ❌", err);
});

// Self-invoking function to initiate the connection
(async () => {
  try {
    await redis.connect();
  } catch (err) {
    console.error("Could not connect to Redis:", err);
  }
})();

module.exports = {redis};