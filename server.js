const express = require("express");
const http = require("http");
const { Server } = require("socket.io");
const path = require("path");
const crypto = require("crypto");
const ytSearch = require("yt-search");

const app = express();
const server = http.createServer(app);
const io = new Server(server, { cors: { origin: "*" } });

app.use((req, res, next) => {
  res.setHeader("Cache-Control", "no-store, no-cache, must-revalidate, proxy-revalidate");
  res.setHeader("Pragma", "no-cache");
  res.setHeader("Expires", "0");
  next();
});

// Keep-alive health check for UptimeRobot
app.get("/health", (req, res) => res.json({ status: "ok", time: Date.now() }));

app.use("/api/razorpay/webhook", express.raw({ type: "application/json" }));
app.use(express.json());
app.use(express.static(path.join(__dirname, "public")));

const RAZORPAY_KEY_ID = process.env.RAZORPAY_KEY_ID || "REPLACE_WITH_RAZORPAY_KEY_ID_IN_ENV";
const RAZORPAY_KEY_SECRET = process.env.RAZORPAY_KEY_SECRET || "REPLACE_WITH_RAZORPAY_KEY_SECRET_IN_ENV";
const RAZORPAY_WEBHOOK_SECRET = process.env.RAZORPAY_WEBHOOK_SECRET || "REPLACE_WITH_RAZORPAY_WEBHOOK_SECRET_IN_ENV";
const PAYPAL_CLIENT_ID = process.env.PAYPAL_CLIENT_ID || "REPLACE_WITH_PAYPAL_CLIENT_ID_IN_ENV";

function hasRealRazorpayKeys() {
  return !RAZORPAY_KEY_ID.startsWith("REPLACE_") && !RAZORPAY_KEY_SECRET.startsWith("REPLACE_");
}

app.post("/api/razorpay/create-order", async (req, res) => {
  try {
    const { plan = "supporter", uid = null, targetType = "self" } = req.body || {};
    const amountInr = plan === "plus" ? 19900 : 9900;
    if (!hasRealRazorpayKeys()) {
      return res.status(503).json({
        configured: false,
        message: "Razorpay keys not configured yet. Add RAZORPAY_KEY_ID & RAZORPAY_KEY_SECRET in Render Environment."
      });
    }
    const authHeader = "Basic " + Buffer.from(`${RAZORPAY_KEY_ID}:${RAZORPAY_KEY_SECRET}`).toString("base64");
    const rpRes = await fetch("https://api.razorpay.com/v1/orders", {
      method: "POST",
      headers: { Authorization: authHeader, "Content-Type": "application/json" },
      body: JSON.stringify({ amount: amountInr, currency: "INR", receipt: `vh_${plan}_${Date.now()}`, notes: { plan, uid: uid || "guest", targetType } })
    });
    const data = await rpRes.json();
    if (!rpRes.ok) return res.status(rpRes.status).json({ error: data.error?.description || "Order creation failed" });
    res.json({ configured: true, keyId: RAZORPAY_KEY_ID, order: data });
  } catch (err) {
    res.status(500).json({ error: "Server error creating Razorpay order" });
  }
});

app.post("/api/razorpay/webhook", (req, res) => {
  try {
    const signature = req.headers["x-razorpay-signature"];
    if (!signature || RAZORPAY_WEBHOOK_SECRET.startsWith("REPLACE_")) return res.status(400).json({ error: "Missing webhook secret or signature" });
    const rawBody = Buffer.isBuffer(req.body) ? req.body : Buffer.from(JSON.stringify(req.body || {}));
    const expected = crypto.createHmac("sha256", RAZORPAY_WEBHOOK_SECRET).update(rawBody).digest("hex");
    const sigBuf = Buffer.from(String(signature)), expBuf = Buffer.from(expected);
    if (sigBuf.length !== expBuf.length || !crypto.timingSafeEqual(sigBuf, expBuf)) return res.status(400).json({ error: "Invalid webhook signature" });
    res.json({ received: true });
  } catch (err) {
    res.status(500).json({ error: "Webhook processing failed" });
  }
});

app.get("/api/paypal/config", (req, res) => {
  res.json({ configured: !PAYPAL_CLIENT_ID.startsWith("REPLACE_"), clientId: PAYPAL_CLIENT_ID.startsWith("REPLACE_") ? null : PAYPAL_CLIENT_ID });
});

app.get("/api/yt-search", async (req, res) => {
  try {
    const q = (req.query.q || "").toString().trim().slice(0, 120);
    if (!q) return res.json([]);
    const result = await ytSearch(q);
    res.json((result.videos || []).slice(0, 10).map(v => ({
      videoId: v.videoId, title: v.title, author: v.author?.name || "", timestamp: v.timestamp || "",
      thumbnail: v.thumbnail || `https://i.ytimg.com/vi/${v.videoId}/mqdefault.jpg`
    })));
  } catch (err) {
    res.status(500).json({ error: "Search failed" });
  }
});

let rooms = [
  { id: 1, isPermanent: true, locked: false, owner: "VoiceHub Admin", ownerUid: "admin", ownerImg: "https://i.pravatar.cc/120?img=12", createdAt: Date.now(), language: "Tamil", level: "Any Level", topic: "Live Tamil Voice Practice", maxUsers: 0, micPerm: "all", camPerm: "all", members: [], kickedUids: [], roles: {} },
  { id: 2, isPermanent: true, locked: false, owner: "VoiceHub Admin", ownerUid: "admin", ownerImg: "https://i.pravatar.cc/120?img=11", createdAt: Date.now(), language: "English", level: "Any Level", topic: "Live English Voice Practice", maxUsers: 0, micPerm: "all", camPerm: "all", members: [], kickedUids: [], roles: {} },
  { id: 3, isPermanent: true, locked: false, owner: "VoiceHub Admin", ownerUid: "admin", ownerImg: "https://i.pravatar.cc/120?img=33", createdAt: Date.now(), language: "Hindi", level: "Any Level", topic: "Live Hindi Voice Practice", maxUsers: 0, micPerm: "all", camPerm: "all", members: [], kickedUids: [], roles: {} }
];

const MAX_ROOMS = 300;

function cleanStr(v, max = 80) {
  return String(v ?? "").trim().slice(0, max);
}

function canModerate(room, socketId) {
  const actor = room.members.find(m => m.socketId === socketId);
  if (!actor) return false;
  if (actor.uid && actor.uid === room.ownerUid) return true;
  const role = actor.uid ? room.roles?.[actor.uid] : null;
  return role === "Owner" || role === "Co-Owner";
}

function removeMemberFromAllRooms(socketId) {
  let changed = false, hasEmptyTempRoom = false;
  rooms.forEach(room => {
    const before = room.members.length;
    room.members = room.members.filter(m => m.socketId !== socketId);
    if (room.members.length !== before) {
      changed = true;
      io.to(String(room.id)).emit("user-left", socketId);
      if (!room.isPermanent && room.members.length === 0) hasEmptyTempRoom = true;
    }
  });
  if (hasEmptyTempRoom) rooms = rooms.filter(r => r.isPermanent || r.members.length > 0);
  if (changed) io.emit("rooms-updated", rooms);
}

io.on("connection", (socket) => {
  socket.emit("rooms-updated", rooms);

  socket.on("create-room", (newRoom) => {
    const topic = cleanStr(newRoom?.topic, 80);
    if (!topic) return;
    if (rooms.length >= MAX_ROOMS) {
      for (let i = rooms.length - 1; i >= 0 && rooms.length >= MAX_ROOMS; i--) {
        if (!rooms[i].isPermanent && rooms[i].members.length === 0) rooms.splice(i, 1);
      }
    }
    const maxUsersRaw = Number(newRoom.maxUsers);
    rooms.unshift({
      id: newRoom.id || Date.now(), isPermanent: false, locked: Boolean(newRoom.locked),
      owner: cleanStr(newRoom.owner, 40) || "Guest",
      ownerUid: (typeof newRoom.ownerUid === "string" && newRoom.ownerUid.slice(0, 60)) || null,
      ownerImg: cleanStr(newRoom.ownerImg, 300) || "https://i.pravatar.cc/120?img=11", createdAt: Date.now(),
      language: cleanStr(newRoom.language, 40) || "English", level: cleanStr(newRoom.level, 30) || "Any Level",
      topic,
      micPerm: ["all", "roles", "owner"].includes(newRoom.micPerm) ? newRoom.micPerm : "all",
      camPerm: ["all", "roles", "owner"].includes(newRoom.camPerm) ? newRoom.camPerm : "all",
      maxUsers: Number.isFinite(maxUsersRaw) ? Math.min(50, Math.max(0, Math.round(maxUsersRaw))) : 0,
      members: [], kickedUids: [], roles: {}
    });
    io.emit("rooms-updated", rooms);
  });

  socket.on("update-room", (updated) => {
    const room = rooms.find(r => String(r.id) === String(updated?.id));
    if (!room || (room.ownerUid && updated.actorUid !== room.ownerUid)) return;
    if (updated.topic) room.topic = cleanStr(updated.topic, 80);
    if (updated.language) room.language = cleanStr(updated.language, 40);
    if (updated.level) room.level = cleanStr(updated.level, 30);
    if (["all", "roles", "owner"].includes(updated.micPerm)) room.micPerm = updated.micPerm;
    if (["all", "roles", "owner"].includes(updated.camPerm)) room.camPerm = updated.camPerm;
    const mu = Number(updated.maxUsers);
    if (updated.maxUsers !== undefined && Number.isFinite(mu)) room.maxUsers = Math.min(50, Math.max(0, Math.round(mu)));
    if (updated.locked !== undefined) room.locked = Boolean(updated.locked);
    io.emit("rooms-updated", rooms);
  });

  socket.on("join-room", ({ roomId, user }) => {
    const idStr = String(roomId), room = rooms.find(r => String(r.id) === idStr);
    if (!room) return;
    if (room.locked && user?.uid !== room.ownerUid) return socket.emit("room-join-denied", { roomId: idStr, reason: "Room is locked." });
    if (user?.uid && room.kickedUids?.includes(user.uid)) return socket.emit("room-join-denied", { roomId: idStr, reason: "You were removed from this room." });
    if (room.maxUsers > 0 && room.members.length >= room.maxUsers) return socket.emit("room-join-denied", { roomId: idStr, reason: "Group is full." });
    removeMemberFromAllRooms(socket.id);
    room.members.push({
      socketId: socket.id, uid: user?.uid || null, name: cleanStr(user?.name, 40) || "Guest",
      initials: (cleanStr(user?.initials, 4) || "GU").toUpperCase(),
      img: cleanStr(user?.img, 300) || "https://i.pravatar.cc/120?img=11", likes: 0, ytVideo: null
    });
    socket.join(idStr);
    socket.to(idStr).emit("user-joined", socket.id);
    io.emit("rooms-updated", rooms);
  });

  socket.on("moderate-room", ({ roomId, action, targetUid, targetSocketId, role }) => {
    const room = rooms.find(r => String(r.id) === String(roomId));
    if (!room || !canModerate(room, socket.id)) return;
    if (action === "role" && targetUid && ["Owner", "Co-Owner", "Guest"].includes(role)) {
      room.roles = room.roles || {};
      room.roles[targetUid] = role;
      io.to(String(room.id)).emit("room-moderated", { action: "role", targetUid, role });
    } else if (action === "kick") {
      const target = room.members.find(m => (targetSocketId && m.socketId === targetSocketId) || (targetUid && m.uid === targetUid));
      if (target) {
        if (target.uid) room.kickedUids = Array.from(new Set([...(room.kickedUids || []), target.uid]));
        room.members = room.members.filter(m => m.socketId !== target.socketId);
        io.to(target.socketId).emit("kicked-from-room", { roomId: String(room.id) });
        io.to(String(room.id)).emit("user-left", target.socketId);
      }
    }
    io.emit("rooms-updated", rooms);
  });

  socket.on("yt-stream-update", ({ roomId, video }) => {
    const room = rooms.find(r => String(r.id) === String(roomId));
    const member = room?.members.find(m => m.socketId === socket.id);
    if (member) { member.ytVideo = video || null; io.emit("rooms-updated", rooms); }
  });

  socket.on("yt-sync", ({ roomId, action, videoId, currentTime }) => {
    if (roomId) socket.to(String(roomId)).emit("yt-sync", { action, videoId, currentTime });
  });

  socket.on("leave-room", (roomId) => { socket.leave(String(roomId)); removeMemberFromAllRooms(socket.id); });
  socket.on("chat-message", ({ roomId, user, text }) => { const t = cleanStr(text, 500); if (roomId && t) io.to(String(roomId)).emit("chat-message", { user: cleanStr(user, 40) || "Guest", text: t }); });
  socket.on("webrtc-offer", ({ targetId, offer }) => io.to(targetId).emit("webrtc-offer", { senderId: socket.id, offer }));
  socket.on("webrtc-answer", ({ targetId, answer }) => io.to(targetId).emit("webrtc-answer", { senderId: socket.id, answer }));
  socket.on("webrtc-ice-candidate", ({ targetId, candidate }) => io.to(targetId).emit("webrtc-ice-candidate", { senderId: socket.id, candidate }));
  socket.on("disconnect", () => removeMemberFromAllRooms(socket.id));
});

const PORT = process.env.PORT || 3000;
server.listen(PORT, () => console.log(`VoiceHub server running on port ${PORT}`));
