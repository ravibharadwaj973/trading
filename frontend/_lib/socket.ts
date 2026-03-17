import { io, Socket } from "socket.io-client";
const socket: Socket = io("localhost:5000", {
  withCredentials: true,
  transports: ["websocket", "polling"],
  reconnection: true,
  reconnectionAttempts: 5,
  reconnectionDelay: 1000,
  autoConnect: false,
});
export default socket;
