const path = require("path");
const express = require("express");
const http = require("http");
const { Server } = require("socket.io");

const app = express();
const server = http.createServer(app);
const io = new Server(server, { cors: { origin: "*" } });

const PORT = process.env.PORT || 3000;

app.use(express.static(path.join(__dirname)));

const rooms = [
  {
    id: "room-general",
    title: "Global Voice Lounge",
    capacityMode: "unlimited",
    maxUsers: null,
    participants: 3,
    micActive: true,
    speakerLevel: 72
  }
];

io.on("connection", (socket) => {
  socket.emit("rooms:sync", rooms);

  socket.on("room:create", ({ title, capacityMode = "unlimited", maxUsers = 10 }) => {
    const newRoom = {
      id: `room-${Date.now()}`,
      title: String(title || "Untitled Room").slice(0, 80),
      capacityMode: capacityMode === "limited" ? "limited" : "unlimited",
      maxUsers: capacityMode === "limited" ? Math.max(2, Number(maxUsers) || 10) : null,
      participants: 0,
      micActive: true,
      speakerLevel: 65
    };
    rooms.unshift(newRoom);
    io.emit("rooms:sync", rooms);
    socket.emit("room:created", newRoom);
  });

  socket.on("room:join", ({ roomId }) => {
    const room = rooms.find((r) => r.id === roomId);
    if (!room) return;
    socket.join(roomId);
    room.participants += 1;
    io.emit("rooms:sync", rooms);
  });

  socket.on("room:leave", ({ roomId }) => {
    const room = rooms.find((r) => r.id === roomId);
    if (!room) return;
    socket.leave(roomId);
    room.participants = Math.max(0, room.participants - 1);
    io.emit("rooms:sync", rooms);
  });

  socket.on("social:dm", (payload) => {
    io.emit("social:dm", {
      sender: String(payload?.sender || "User").slice(0, 40),
      to: String(payload?.to || "General").slice(0, 40),
      text: String(payload?.text || "").slice(0, 500),
      ts: Date.now()
    });
  });
});

server.listen(PORT, () => {
  console.log(`VoiceHub running on http://localhost:${PORT}`);
});
