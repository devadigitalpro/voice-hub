const express = require("express");
const http = require("http");
const { Server } = require("socket.io");
const path = require("path");

const app = express();
const server = http.createServer(app);
const io = new Server(server, {
  cors: { origin: "*" }
});

app.use(express.static(path.join(__dirname, "public")));

// 3 Clean Permanent Live Rooms
let rooms = [
  {
    id: 1, isPermanent: true, owner: "VoiceHub Admin", ownerUid: "admin",
    ownerImg: "https://i.pravatar.cc/120?img=12", createdAt: Date.now(),
    language: "Tamil", level: "Any Level", topic: "Live Tamil Voice Practice", maxUsers: 0, members: []
  },
  {
    id: 2, isPermanent: true, owner: "VoiceHub Admin", ownerUid: "admin",
    ownerImg: "https://i.pravatar.cc/120?img=11", createdAt: Date.now(),
    language: "English", level: "Any Level", topic: "Live English Voice Practice", maxUsers: 0, members: []
  },
  {
    id: 3, isPermanent: true, owner: "VoiceHub Admin", ownerUid: "admin",
    ownerImg: "https://i.pravatar.cc/120?img=33", createdAt: Date.now(),
    language: "Hindi", level: "Any Level", topic: "Live Hindi Voice Practice", maxUsers: 0, members: []
  }
];

function removeMemberFromAllRooms(socketId) {
  let changed = false;
  rooms.forEach(room => {
    const before = room.members.length;
    room.members = room.members.filter(m => m.socketId !== socketId);
    if (room.members.length !== before) {
      changed = true;
      io.to(String(room.id)).emit("user-left", socketId);
    }
  });
  // Do NOT delete newly created empty rooms so creator can join later!
  if (changed) io.emit("rooms-updated", rooms);
}

io.on("connection", (socket) => {
  socket.emit("rooms-updated", rooms);

  socket.on("create-room", (newRoom) => {
    if (!newRoom || !newRoom.topic) return;
    const roomObj = {
      id: newRoom.id || Date.now(),
      isPermanent: false,
      owner: newRoom.owner || "Guest",
      ownerUid: newRoom.ownerUid || null,
      ownerImg: newRoom.ownerImg || "https://i.pravatar.cc/120?img=11",
      createdAt: newRoom.createdAt || Date.now(),
      language: newRoom.language || "English",
      level: newRoom.level || "Any Level",
      topic: newRoom.topic,
      maxUsers: Number(newRoom.maxUsers) || 0, // 0 = Unlimited
      members: []
    };
    rooms.unshift(roomObj);
    io.emit("rooms-updated", rooms);
  });

  socket.on("join-room", ({ roomId, user }) => {
    const idStr = String(roomId);
    const room = rooms.find(r => String(r.id) === idStr);
    if (!room) return;

    removeMemberFromAllRooms(socket.id);

    room.members.push({
      socketId: socket.id,
      uid: user?.uid || null,
      name: user?.name || "Guest",
      initials: user?.initials || "GU",
      img: user?.img || "https://i.pravatar.cc/120?img=11",
      likes: 0
    });

    socket.join(idStr);
    socket.to(idStr).emit("user-joined", socket.id);
    io.emit("rooms-updated", rooms);
  });

  socket.on("leave-room", (roomId) => {
    socket.leave(String(roomId));
    removeMemberFromAllRooms(socket.id);
  });

  socket.on("chat-message", ({ roomId, user, text }) => {
    if (!roomId || !text) return;
    io.to(String(roomId)).emit("chat-message", { user, text });
  });

  socket.on("webrtc-offer", ({ targetId, offer }) => {
    io.to(targetId).emit("webrtc-offer", { senderId: socket.id, offer });
  });

  socket.on("webrtc-answer", ({ targetId, answer }) => {
    io.to(targetId).emit("webrtc-answer", { senderId: socket.id, answer });
  });

  socket.on("webrtc-ice-candidate", ({ targetId, candidate }) => {
    io.to(targetId).emit("webrtc-ice-candidate", { senderId: socket.id, candidate });
  });

  socket.on("disconnect", () => {
    removeMemberFromAllRooms(socket.id);
  });
});

const PORT = process.env.PORT || 3000;
server.listen(PORT, () => console.log(`VoiceHub server running on port ${PORT}`));
