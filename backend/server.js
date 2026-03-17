const express = require("express");
const http = require("http");
const cors = require("cors");
const dotenv = require("dotenv");
const rateLimit = require("express-rate-limit");
const helmet = require("helmet");
const morgan = require("morgan");
const { redis } = require("./connection/redis");
const { producer } = require("./connection/kafka");
const { connectDB } = require("./connection/db");
const authRouter = require("./routes/auth");
const tradeRoute = require("./routes/trade");
const { ApolloServer, gql } = require("apollo-server-express");
const socketIo = require("socket.io");
const cookieParser = require("cookie-parser");
const { getdata } = require("./lib/tradedata");

dotenv.config();

const app = express();
const server = http.createServer(app);
const io = socketIo(server, {
  cors: {
    origin: "http://localhost:3000",
    credential: true,
  },
});

app.use(express.json());

connectDB();
const corsOption = {
  origin: "http://localhost:3000",
  credential: true,
  methods: ["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],
  allowedHeaders: [
    "Content-Type",
    "Authorization",
    "X-Requested-With",
    "Cookie",
  ],
};
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 100,
  message: "Too many requests from this IP, please try again later.",
  standardHeaders: true,
  legacyHeaders: false,
});
app.use("/api/", limiter);
app.use(express.json({ limit: "10mb" }));
app.use(express.urlencoded({ extended: true, limit: "10mb" }));
app.use(cookieParser());
app.use(cors(corsOption));
app.use(helmet());
app.use(morgan("dev"));

io.on("connection", (socket) => {
  console.log(socket.id);
  socket.emit("hello",{
    message:"must hai ",
    success:false
  })
  socket.on("Watchstock", async (symbol) => {

    setInterval(async () => {
      const data = await getdata(symbol);
      socket.emit("priceUpdated", {
        symbol,
        price: data.regularMarketPrice,
      });
    }, 3000);
  });
  io.on("disconnected", () => {
    console.log("disconnected", socket.id);
  });
});
app.use("/api/auth", authRouter);
app.use("/api/trade", tradeRoute);

server.listen(5000, () => {
  console.log("Server is Running on http://localhost:5000/test");
});
