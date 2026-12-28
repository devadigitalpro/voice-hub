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

// 10 Permanent Default Rooms (EXACT same IDs as public/script.js)
let rooms = [
  { id: 1, isPermanent: true, owner: "VoiceHub Admin", language: "Tamil", level: "Any Level", topic: "Chill Tamil Chat & Movies", maxUsers: 8, members: [] },
  { id: 2, isPermanent: true, owner: "VoiceHub Admin", language: "English", level: "Any Level", topic: "Daily English Speaking Practice", maxUsers: 8, members: [] },
  { id: 3, isPermanent: true, owner: "VoiceHub Admin", language: "English", level: "Beginner", topic: "Beginners Friendly English", maxUsers: 6, members: [] },
  { id: 4, isPermanent: true, owner: "VoiceHub Admin", language: "Hindi", level: "Any Level", topic: "Hindi Casual Conversations", maxUsers: 6, members: [] },
  { id: 5, isPermanent: true, owner: "VoiceHub Admin", language: "Malayalam", level: "Any Level", topic: "Malayalam Hangout Room", maxUsers: 6, members: [] },
  { id: 6, isPermanent: true, owner: "VoiceHub Admin", language: "Telugu", level: "Any Level", topic: "Telugu Coffee & Talk", maxUsers: 6, members: [] },
  { id: 7, isPermanent: true, owner: "VoiceHub Admin", language: "Kannada", level: "Any Level", topic: "Kannada Tech & Casual Talk", maxUsers: 6, members: [] },
  { id: 8, isPermanent: true, owner: "VoiceHub Admin", language: "Japanese", level: "Beginner", topic: "Anime & Japanese Practice", maxUsers: 6, members: [] },
  { id: 9, isPermanent: true, owner: "VoiceHub Admin", language: "Korean", level: "Any Level", topic: "K-Drama & Korean Speaking", maxUsers: 6, members: [] },
  { id: 10, isPermanent: true, owner: "VoiceHub Admin", language: "French", level: "Intermediate", topic: "French Conversation Club", maxUsers: 6, members: [] }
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
  // Delete empty non-permanent custom rooms
  rooms = rooms.filter(r => r.isPermanent || r.members.length > 0);
  if (changed) {
    io.emit("rooms-updated", rooms);
  }
}

io.on("connection", (socket) => {
  // Send current rooms immediately when a user opens the website
  socket.emit("rooms-updated", rooms);

  // Create a new custom room
  socket.on("create-room", (newRoom) => {
    if (!newRoom || !newRoom.topic) return;
    const roomObj = {
      ...newRoom,
      id: newRoom.id || Date.now(),
      isPermanent: false,
      members: []
    };
    rooms.unshift(roomObj);
    io.emit("rooms-updated", rooms);
  });

  // Join a room
  socket.on("join-room", ({ roomId, user }) => {
    const idStr = String(roomId);
    const room = rooms.find(r => String(r.id) === idStr);
    if (!room) return;

    // Leave any previous room first
    removeMemberFromAllRooms(socket.id);

    const member = {
      socketId: socket.id,
      uid: user?.uid || null,
      name: user?.name || "Guest",
      initials: user?.initials || "GU",
      img: user?.img || "https://i.pravatar.cc/120?img=11",
      likes: 0
    };

    room.members.push(member);
    socket.join(idStr);

    // Notify everyone in the room so WebRTC connects both ways
    socket.to(idStr).emit("user-joined", socket.id);

    // Broadcast updated rooms to ALL users (lobby + inside rooms)
    io.emit("rooms-updated", rooms);
  });

  // Leave a room
  socket.on("leave-room", (roomId) => {
    const idStr = String(roomId);
    socket.leave(idStr);
    removeMemberFromAllRooms(socket.id);
  });

  // Real-time Room Text Chat
  socket.on("chat-message", ({ roomId, user, text }) => {
    if (!roomId || !text) return;
    io.to(String(roomId)).emit("chat-message", { user, text });
  });

  // WebRTC Signaling (Offer / Answer / ICE Candidate)
  socket.on("webrtc-offer", ({ targetId, offer }) => {
    io.to(targetId).emit("webrtc-offer", { senderId: socket.id, offer });
  });

  socket.on("webrtc-answer", ({ targetId, answer }) => {
    io.to(targetId).emit("webrtc-answer", { senderId: socket.id, answer });
  });

  socket.on("webrtc-ice-candidate", ({ targetId, candidate }) => {
    io.to(targetId).emit("webrtc-ice-candidate", { senderId: socket.id, candidate });
  });

  // Handle Disconnect / Tab Close
  socket.on("disconnect", () => {
    removeMemberFromAllRooms(socket.id);
  });
});

const PORT = process.env.PORT || 3000;
server.listen(PORT, () => {
  console.log(`VoiceHub server running on port ${PORT}`);
});
