import { Server } from "socket.io";

export const initSocket = (server: any) => {
  const io = new Server(server, {
    cors: { origin: "http://localhost:3000", credentials: true },
  });

  io.on("connection", (socket) => {
    console.log("Client connected:", socket.id);

    socket.on("joinRoom", (room) => {
      socket.join(room);
      console.log(`User joined room: ${room}`);
    });

    socket.on("sendMessage", (data) => {
      io.to(data.room).emit("receiveMessage", data.message);
    });

    socket.on("disconnect", () => console.log("Client disconnected:", socket.id));
  });

  return io;
};