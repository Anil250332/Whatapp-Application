export default function initSocket(io) {
  io.on("connection", (socket) => {
    console.log("A user connected");
  });
}