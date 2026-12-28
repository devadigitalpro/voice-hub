const express = require("express");
const http = require("http");
const { Server } = require("socket.io");
const path = require("path");

const app = express();
const server = http.createServer(app);
const io = new Server(server);

app.use(express.static(path.join(__dirname, "public")));

// Server-side shared rooms list
let rooms = [
  {
    id: 1, language: "Tamil", level: "Any Level", topic: "Chill Tamil Chat & Movies", maxUsers: 5,
    members: [
      { initials: "DK", likes: 113, img: "https://i.pravatar.cc/120?img=12" },
      { initials: "AR", likes: 79,  img: "https://i.pravatar.cc/120?img=32" },
      { initials: "SV", likes: 45,  img: "https://i.pravatar.cc/120?img=15" }
    ]
  },
  {
    id: 2, language: "English", level: "Upper Advanced", topic: "English Fluency Practice", maxUsers: 5,
    members: [
      { initials: "SM", likes: 137, img: "https://i.pravatar.cc/120?img=5" },
      { initials: "SH", likes: 10,  img: "https://i.pravatar.cc/120?img=1" },
      { initials: "JH", likes: 1,   img: "https://i.pravatar.cc/120?img=8" },
      { initials: "MK", likes: 75,  img: "https://i.pravatar.cc/120?img=20" }
    ]
  },
  {
    id: 3, language: "Hindi", level: "Advanced", topic: "Late Night Conversations", maxUsers: 4,
    members: [
      { initials: "RJ", likes: 81,  img: "https://i.pravatar.cc/120?img=33" },
      { initials: "VN", likes: 24,  img: "https://i.pravatar.cc/120?img=47" }
    ]
  },
  {
    id: 4, language: "English", level: "Beginner", topic: "Beginners Daily Speaking", maxUsers: 4,
    members: [
      { initials: "PR", likes: 18,  img: "https://i.pravatar.cc/120?img=44" },
      { initials: "AK", likes: 9,   img: "https://i.pravatar.cc/120?img=52" },
      { initials: "NK", likes: 32,  img: "https://i.pravatar.cc/120?img=56" },
      { initials: "DV", likes: 64,  img: "https://i.pravatar.cc/120?img=11" }
    ]
  }
];

io.on("connection", (socket) => {
  console.log("User connected:", socket.id);

  // Send current rooms list to newly connected user
  socket.emit("rooms-updated", rooms);

  // When anyone creates a new room -> sync to ALL users
  socket.on("create-room", (newRoom) => {
    rooms.unshift(newRoom);
    io.emit("rooms-updated", rooms);
  });

  // Join a specific room
  socket.on("join-room", (roomId) => {
    socket.join(roomId);
    socket.to(roomId).emit("user-joined", socket.id);
  });

  // Real-time text chat
  socket.on("chat-message", ({ roomId, user, text }) => {
    io.to(roomId).emit("chat-message", { user, text });
  });

  // WebRTC Audio Signaling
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
    console.log("User disconnected:", socket.id);
    io.emit("user-left", socket.id);
  });
});

const PORT = 3000;
server.listen(PORT, () => {
  console.log(`VoiceHub running at http://localhost:${PORT}`);
});