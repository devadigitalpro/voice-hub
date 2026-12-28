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

// 6 Permanent Locked Dummy Showcase Groups + 2 Live Open Groups for Testing
let rooms = [
  {
    id: 101, isPermanent: true, isDummy: true, owner: "VoiceHub Admin",
    language: "English", level: "Upper Advanced", topic: "Global Fluency Club", maxUsers: 4,
    members: [
      { socketId: "d1", name: "Alex", initials: "AL", likes: 142, img: "https://i.pravatar.cc/120?img=12" },
      { socketId: "d2", name: "Sara", initials: "SA", likes: 98,  img: "https://i.pravatar.cc/120?img=5" },
      { socketId: "d3", name: "Liam", initials: "LI", likes: 64,  img: "https://i.pravatar.cc/120?img=8" },
      { socketId: "d4", name: "Maya", initials: "MA", likes: 112, img: "https://i.pravatar.cc/120?img=20" }
    ]
  },
  {
    id: 102, isPermanent: true, isDummy: true, owner: "VoiceHub Admin",
    language: "Tamil", level: "Any Level", topic: "Chennai Weekend Hangout", maxUsers: 3,
    members: [
      { socketId: "d5", name: "Karthik", initials: "KA", likes: 89, img: "https://i.pravatar.cc/120?img=11" },
      { socketId: "d6", name: "Priya",   initials: "PR", likes: 74, img: "https://i.pravatar.cc/120?img=32" },
      { socketId: "d7", name: "Vijay",   initials: "VI", likes: 51, img: "https://i.pravatar.cc/120?img=15" }
    ]
  },
  {
    id: 103, isPermanent: true, isDummy: true, owner: "VoiceHub Admin",
    language: "Hindi", level: "Intermediate", topic: "Late Night Chai & Talk", maxUsers: 3,
    members: [
      { socketId: "d8",  name: "Rahul", initials: "RA", likes: 63, img: "https://i.pravatar.cc/120?img=33" },
      { socketId: "d9",  name: "Ananya", initials: "AN", likes: 91, img: "https://i.pravatar.cc/120?img=47" },
      { socketId: "d10", name: "Rohan", initials: "RO", likes: 44, img: "https://i.pravatar.cc/120?img=52" }
    ]
  },
  {
    id: 104, isPermanent: true, isDummy: true, owner: "VoiceHub Admin",
    language: "Japanese", level: "Beginner", topic: "Tokyo Anime & Culture", maxUsers: 3,
    members: [
      { socketId: "d11", name: "Kenji", initials: "KE", likes: 120, img: "https://i.pravatar.cc/120?img=56" },
      { socketId: "d12", name: "Yuki",  initials: "YU", likes: 88,  img: "https://i.pravatar.cc/120?img=44" },
      { socketId: "d13", name: "Hana",  initials: "HA", likes: 77,  img: "https://i.pravatar.cc/120?img=25" }
    ]
  },
  {
    id: 105, isPermanent: true, isDummy: true, owner: "VoiceHub Admin",
    language: "Korean", level: "Any Level", topic: "Seoul K-Drama Speaking", maxUsers: 2,
    members: [
      { socketId: "d14", name: "Min", initials: "MI", likes: 134, img: "https://i.pravatar.cc/120?img=16" },
      { socketId: "d15", name: "Jisoo", initials: "JI", likes: 105, img: "https://i.pravatar.cc/120?img=29" }
    ]
  },
  {
    id: 106, isPermanent: true, isDummy: true, owner: "VoiceHub Admin",
    language: "French", level: "Advanced", topic: "Paris Cafe Conversations", maxUsers: 2,
    members: [
      { socketId: "d16", name: "Lucas", initials: "LU", likes: 59, img: "https://i.pravatar.cc/120?img=13" },
      { socketId: "d17", name: "Chloe", initials: "CH", likes: 82, img: "https://i.pravatar.cc/120?img=36" }
    ]
  },
  // Live Open Rooms for Real Audio & Chat Testing
  {
    id: 1, isPermanent: true, isDummy: false, owner: "VoiceHub Admin",
    language: "Tamil", level: "Any Level", topic: "Live Tamil Voice Practice", maxUsers: 8, members: []
  },
  {
    id: 2, isPermanent: true, isDummy: false, owner: "VoiceHub Admin",
    language: "English", level: "Any Level", topic: "Live English Voice Practice", maxUsers: 8, members: []
  }
];

function removeMemberFromAllRooms(socketId) {
  let changed = false;
  rooms.forEach(room => {
    if (room.isDummy) return;
    const before = room.members.length;
    room.members = room.members.filter(m => m.socketId !== socketId);
    if (room.members.length !== before) {
      changed = true;
      io.to(String(room.id)).emit("user-left", socketId);
    }
  });
  rooms = rooms.filter(r => r.isPermanent || r.members.length > 0);
  if (changed) io.emit("rooms-updated", rooms);
}

io.on("connection", (socket) => {
  socket.emit("rooms-updated", rooms);

  socket.on("create-room", (newRoom) => {
    if (!newRoom || !newRoom.topic) return;
    rooms.unshift({
      ...newRoom,
      id: newRoom.id || Date.now(),
      isPermanent: false,
      isDummy: false,
      members: []
    });
    io.emit("rooms-updated", rooms);
  });

  socket.on("join-room", ({ roomId, user }) => {
    const idStr = String(roomId);
    const room = rooms.find(r => String(r.id) === idStr);
    if (!room || room.isDummy) return;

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
