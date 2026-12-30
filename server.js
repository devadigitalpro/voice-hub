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

app.get("/health", (req, res) => res.json({ status: "ok", time: Date.now() }));

app.use("/api/razorpay/webhook", express.raw({ type: "application/json" }));
app.use(express.json({ limit: "1mb" }));
app.use(express.static(path.join(__dirname, "public")));

const RAZORPAY_KEY_ID = process.env.RAZORPAY_KEY_ID || "REPLACE_WITH_RAZORPAY_KEY_ID_IN_ENV";
const RAZORPAY_KEY_SECRET = process.env.RAZORPAY_KEY_SECRET || "REPLACE_WITH_RAZORPAY_KEY_SECRET_IN_ENV";
const RAZORPAY_WEBHOOK_SECRET = process.env.RAZORPAY_WEBHOOK_SECRET || "REPLACE_WITH_RAZORPAY_WEBHOOK_SECRET_IN_ENV";
const PAYPAL_CLIENT_ID = process.env.PAYPAL_CLIENT_ID || "REPLACE_WITH_PAYPAL_CLIENT_ID_IN_ENV";
const TURN_URL = process.env.TURN_URL || "";          // e.g. turn:turn.example.com:3478
const TURN_USERNAME = process.env.TURN_USERNAME || "";
const TURN_CREDENTIAL = process.env.TURN_CREDENTIAL || "";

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

// Public client config (ICE servers for IP Shield). No secrets are exposed.
app.get("/api/config", (req, res) => {
  const turn = TURN_URL && TURN_USERNAME && TURN_CREDENTIAL
    ? { urls: TURN_URL.split(",").map(s => s.trim()).filter(Boolean), username: TURN_USERNAME, credential: TURN_CREDENTIAL }
    : null;
  res.json({ turn, version: "6.1" });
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
  { id: 1, isPermanent: true, locked: false, owner: "VoiceHub Admin", ownerUid: "admin", ownerImg: "https://i.pravatar.cc/120?img=12", createdAt: Date.now(), language: "Tamil", level: "Any Level", topic: "Live Tamil Voice Practice", maxUsers: 0, micPerm: "all", camPerm: "all", members: [], kickedUids: [], kicked: [], roles: {} },
  { id: 2, isPermanent: true, locked: false, owner: "VoiceHub Admin", ownerUid: "admin", ownerImg: "https://i.pravatar.cc/120?img=11", createdAt: Date.now(), language: "English", level: "Any Level", topic: "Live English Voice Practice", maxUsers: 0, micPerm: "all", camPerm: "all", members: [], kickedUids: [], kicked: [], roles: {} },
  { id: 3, isPermanent: true, locked: false, owner: "VoiceHub Admin", ownerUid: "admin", ownerImg: "https://i.pravatar.cc/120?img=33", createdAt: Date.now(), language: "Hindi", level: "Any Level", topic: "Live Hindi Voice Practice", maxUsers: 0, micPerm: "all", camPerm: "all", members: [], kickedUids: [], kicked: [], roles: {} }
];

const MAX_ROOMS = 300;
const MAX_TEXT = 500;
const MAX_IMAGE = 300000; // ~220KB data-URL image cap
const reports = [];

function cleanStr(v, max = 80) {
  return String(v ?? "").trim().slice(0, max);
}

function getRole(room, member) {
  if (!member) return "Guest";
  if (member.uid && member.uid === room.ownerUid) return "Owner";
  return (member.uid && room.roles?.[member.uid]) || "Guest";
}

function canModerate(room, socketId) {
  const actor = room.members.find(m => m.socketId === socketId);
  if (!actor) return false;
  if (actor.uid && actor.uid === room.ownerUid) return true;
  const role = actor.uid ? room.roles?.[actor.uid] : null;
  return role === "Owner" || role === "Co-Owner";
}

function isOwner(room, socketId) {
  const actor = room.members.find(m => m.socketId === socketId);
  return Boolean(actor && actor.uid && actor.uid === room.ownerUid);
}

function roomOf(socketId) {
  return rooms.find(r => r.members.some(m => m.socketId === socketId)) || null;
}

function throttle(getTime, limit, windowMs) {
  const now = Date.now();
  const arr = getTime();
  while (arr.length && now - arr[0] > windowMs) arr.shift();
  if (arr.length >= limit) return false;
  arr.push(now);
  return true;
}

function removeMemberFromAllRooms(socketId) {
  let changed = false, hasEmptyTempRoom = false;
  rooms.forEach(room => {
    const member = room.members.find(m => m.socketId === socketId);
    const before = room.members.length;
    room.members = room.members.filter(m => m.socketId !== socketId);
    if (room.members.length !== before) {
      changed = true;
      io.to(String(room.id)).emit("user-left", socketId);
      if (member) io.to(String(room.id)).emit("member-left", { socketId, uid: member.uid || null, name: member.name, img: member.img, role: getRole(room, member) });
      if (!room.isPermanent && room.members.length === 0) hasEmptyTempRoom = true;
    }
  });
  if (hasEmptyTempRoom) rooms = rooms.filter(r => r.isPermanent || r.members.length > 0);
  if (changed) io.emit("rooms-updated", rooms);
}

io.on("connection", (socket) => {
  socket.emit("rooms-updated", rooms);
  const msgTimes = [], pmTimes = [];

  socket.on("create-room", (newRoom) => {
    const topic = cleanStr(newRoom?.topic, 80);
    if (!topic) return;
    if (rooms.length >= MAX_ROOMS) {
      for (let i = rooms.length - 1; i >= 0 && rooms.length >= MAX_ROOMS; i--) {
        if (!rooms[i].isPermanent && rooms[i].members.length === 0) rooms.splice(i, 1);
      }
    }
    const maxUsersRaw = Number(newRoom.maxUsers);
    const micPerm = ["all", "roles", "owner"].includes(newRoom.micPerm) ? newRoom.micPerm : "all";
    const camPerm = ["all", "roles", "owner"].includes(newRoom.camPerm) ? newRoom.camPerm : "all";
    rooms.unshift({
      id: newRoom.id || Date.now(), isPermanent: false, locked: Boolean(newRoom.locked),
      owner: cleanStr(newRoom.owner, 40) || "Guest",
      ownerUid: (typeof newRoom.ownerUid === "string" && newRoom.ownerUid.slice(0, 60)) || null,
      ownerImg: cleanStr(newRoom.ownerImg, 300) || "https://i.pravatar.cc/120?img=11", createdAt: Date.now(),
      language: cleanStr(newRoom.language, 30) || "English", level: cleanStr(newRoom.level, 30) || "Any Level",
      topic,
      maxUsers: Number.isFinite(maxUsersRaw) ? Math.min(15, Math.max(0, Math.round(maxUsersRaw))) : 0,
      micPerm, camPerm,
      members: [], kickedUids: [], kicked: [], roles: {}
    });
    io.emit("rooms-updated", rooms);
  });

  socket.on("update-room", (updated) => {
    const room = rooms.find(r => String(r.id) === String(updated?.id));
    if (!room || (room.ownerUid && updated.actorUid !== room.ownerUid)) return;
    if (updated.topic) room.topic = cleanStr(updated.topic, 80);
    if (updated.language) room.language = cleanStr(updated.language, 30);
    if (updated.level) room.level = cleanStr(updated.level, 30);
    const mu = Number(updated.maxUsers);
    if (Number.isFinite(mu)) room.maxUsers = Math.min(15, Math.max(0, Math.round(mu)));
    if (typeof updated.locked === "boolean") room.locked = updated.locked;
    if (["all", "roles", "owner"].includes(updated.micPerm)) room.micPerm = updated.micPerm;
    if (["all", "roles", "owner"].includes(updated.camPerm)) room.camPerm = updated.camPerm;
    io.emit("rooms-updated", rooms);
  });

  socket.on("join-room", ({ roomId, user }) => {
    const idStr = String(roomId), room = rooms.find(r => String(r.id) === idStr);
    if (!room) return;
    if (room.locked && user?.uid !== room.ownerUid) return socket.emit("room-join-denied", { roomId: idStr, reason: "Room is locked." });
    if (user?.uid && room.kickedUids?.includes(user.uid)) return socket.emit("room-join-denied", { roomId: idStr, reason: "You were removed from this room." });
    if (room.maxUsers > 0 && room.members.length >= room.maxUsers) return socket.emit("room-join-denied", { roomId: idStr, reason: "Group is full." });
    removeMemberFromAllRooms(socket.id);
    const member = {
      socketId: socket.id, uid: user?.uid || null, name: cleanStr(user?.name, 40) || "Guest",
      initials: (cleanStr(user?.initials, 4) || "GU").toUpperCase(),
      img: cleanStr(user?.img, 300) || "https://i.pravatar.cc/120?img=11", likes: 0, ytVideo: null,
      role: "Guest", status: "", hand: false, muted: false, micOn: false, joinedAt: Date.now()
    };
    member.role = getRole(room, member);
    room.members.push(member);
    socket.join(idStr);
    socket.to(idStr).emit("user-joined", socket.id);
    socket.to(idStr).emit("member-joined", { socketId: socket.id, member });
    io.emit("rooms-updated", rooms);
  });

  socket.on("moderate-room", (data) => {
    const { roomId, action } = data || {};
    const room = rooms.find(r => String(r.id) === String(roomId));
    if (!room || !canModerate(room, socket.id)) return;
    const targetSocketId = data.targetSocketId;
    const targetUid = typeof data.targetUid === "string" ? data.targetUid : null;
    const target = room.members.find(m => (targetSocketId && m.socketId === targetSocketId) || (targetUid && m.uid === targetUid));
    const actor = room.members.find(m => m.socketId === socket.id);
    const actorName = actor?.name || "Moderator";

    if (action === "role" && target && target.uid && ["Owner", "Co-Owner", "Guest"].includes(data.role)) {
      if (target.uid === room.ownerUid) return;
      room.roles = room.roles || {};
      room.roles[target.uid] = data.role;
      target.role = getRole(room, target);
      io.to(String(room.id)).emit("room-moderated", { action: "role", targetUid: target.uid, role: target.role });
      io.to(String(room.id)).emit("room-notice", { roomId: String(room.id), kind: "mod", text: `${actorName} has set ${target.name} to ${target.role}` });
    } else if (action === "kick") {
      if (target) {
        if (target.uid) {
          room.kickedUids = Array.from(new Set([...(room.kickedUids || []), target.uid]));
          room.kicked = [...(room.kicked || []).filter(k => k.uid !== target.uid), { uid: target.uid, name: target.name, by: actorName, at: Date.now() }];
        }
        room.members = room.members.filter(m => m.socketId !== target.socketId);
        io.sockets.sockets.get(target.socketId)?.leave(String(room.id));
        io.to(target.socketId).emit("kicked-from-room", { roomId: String(room.id), by: actorName });
        io.to(String(room.id)).emit("user-left", target.socketId);
        io.to(String(room.id)).emit("member-left", { socketId: target.socketId, uid: target.uid || null, name: target.name, img: target.img, role: getRole(room, target), kicked: true });
        io.to(String(room.id)).emit("room-notice", { roomId: String(room.id), kind: "mod", text: `${actorName} has kicked ${target.name}` });
      }
    } else if (action === "mute") {
      if (target) {
        target.muted = true;
        io.to(target.socketId).emit("force-muted", { roomId: String(room.id), by: actorName });
        io.to(String(room.id)).emit("room-notice", { roomId: String(room.id), kind: "mod", text: `${actorName} has muted ${target.name}` });
      }
    } else if (action === "lower-hand") {
      if (target && target.hand) {
        target.hand = false;
        io.to(String(room.id)).emit("room-notice", { roomId: String(room.id), kind: "mod", text: `${actorName} has lowered ${target.name}'s hand` });
      }
    } else if (action === "transfer") {
      if (!isOwner(room, socket.id) || !target || !target.uid) return;
      const oldOwnerUid = room.ownerUid, oldOwnerName = room.owner;
      room.ownerUid = target.uid; room.owner = target.name; room.ownerImg = target.img;
      if (oldOwnerUid) room.roles = { ...(room.roles || {}), [oldOwnerUid]: "Co-Owner" };
      if (room.roles && target.uid in room.roles) delete room.roles[target.uid];
      room.members.forEach(m => { m.role = getRole(room, m); });
      io.to(String(room.id)).emit("room-moderated", { action: "role", targetUid: oldOwnerUid, role: "Co-Owner" });
      io.to(String(room.id)).emit("room-moderated", { action: "role", targetUid: target.uid, role: "Owner" });
      io.to(String(room.id)).emit("room-notice", { roomId: String(room.id), kind: "mod", text: `${oldOwnerName} has transferred the group to ${target.name}` });
    } else if (action === "unkick") {
      const entry = (room.kicked || []).find(k => k.uid === targetUid);
      if (entry) {
        room.kickedUids = (room.kickedUids || []).filter(u => u !== targetUid);
        room.kicked = (room.kicked || []).filter(k => k.uid !== targetUid);
        io.to(String(room.id)).emit("room-notice", { roomId: String(room.id), kind: "mod", text: `${actorName} has allowed ${entry.name} to join again` });
      }
    }
    io.emit("rooms-updated", rooms);
  });

  socket.on("yt-stream-update", ({ roomId, video }) => {
    const room = rooms.find(r => String(r.id) === String(roomId));
    const member = room?.members.find(m => m.socketId === socket.id);
    if (member) {
      member.ytVideo = video ? { videoId: cleanStr(video.videoId, 40), title: cleanStr(video.title, 120), thumbnail: cleanStr(video.thumbnail, 300) } : null;
      io.emit("rooms-updated", rooms);
    }
  });

  socket.on("yt-sync", ({ roomId, action, videoId, currentTime }) => {
    const room = rooms.find(r => String(r.id) === String(roomId));
    if (room && room.members.some(m => m.socketId === socket.id)) socket.to(String(room.id)).emit("yt-sync", { action, videoId, currentTime });
  });

  socket.on("raise-hand", ({ raised }) => {
    const room = roomOf(socket.id); if (!room) return;
    const member = room.members.find(m => m.socketId === socket.id); if (!member) return;
    member.hand = Boolean(raised);
    io.to(String(room.id)).emit("rooms-updated", rooms);
  });

  socket.on("mic-state", ({ on }) => {
    const room = roomOf(socket.id); if (!room) return;
    const member = room.members.find(m => m.socketId === socket.id); if (!member || member.micOn === Boolean(on)) return;
    member.micOn = Boolean(on);
    io.to(String(room.id)).emit("rooms-updated", rooms);
  });

  socket.on("set-status", ({ status }) => {
    const room = roomOf(socket.id); if (!room) return;
    const member = room.members.find(m => m.socketId === socket.id); if (!member) return;
    member.status = ["", "AFK", "BRB", "Busy", ".zZ"].includes(status) ? status : "";
    io.emit("rooms-updated", rooms);
  });

  socket.on("reaction", ({ emoji }) => {
    const room = roomOf(socket.id); if (!room) return;
    const e = String(emoji || "").slice(0, 8);
    if (!e) return;
    io.to(String(room.id)).emit("reaction", { socketId: socket.id, emoji: e });
  });

  socket.on("leave-room", (roomId) => { socket.leave(String(roomId)); removeMemberFromAllRooms(socket.id); });

  socket.on("chat-message", ({ roomId, user, text, image }) => {
    const room = rooms.find(r => String(r.id) === String(roomId));
    const member = room?.members.find(m => m.socketId === socket.id);
    if (!member) return;
    if (!throttle(() => msgTimes, 6, 4000)) return;
    const t = cleanStr(text, MAX_TEXT);
    const img = typeof image === "string" && image.startsWith("data:image/") && image.length <= MAX_IMAGE ? image : null;
    if (!t && !img) return;
    io.to(String(room.id)).emit("chat-message", {
      id: crypto.randomUUID(), roomId: String(room.id), socketId: socket.id, uid: member.uid || null, name: member.name, img: member.img,
      role: getRole(room, member), text: t, image: img, at: Date.now()
    });
  });

  socket.on("typing", ({ roomId }) => {
    const room = rooms.find(r => String(r.id) === String(roomId));
    if (room && room.members.some(m => m.socketId === socket.id)) socket.to(String(room.id)).emit("typing", { socketId: socket.id });
  });

  socket.on("pm", ({ roomId, targetSocketId, text, image }) => {
    const room = rooms.find(r => String(r.id) === String(roomId));
    if (!room) return;
    const me = room.members.find(m => m.socketId === socket.id);
    const target = room.members.find(m => m.socketId === targetSocketId);
    if (!me || !target) return;
    if (!throttle(() => pmTimes, 10, 4000)) return;
    const t = cleanStr(text, MAX_TEXT);
    const img = typeof image === "string" && image.startsWith("data:image/") && image.length <= MAX_IMAGE ? image : null;
    if (!t && !img) return;
    const msg = { id: crypto.randomUUID(), roomId: String(room.id), socketId: socket.id, uid: me.uid || null, name: me.name, img: me.img, role: getRole(room, me), text: t, image: img, at: Date.now() };
    io.to(target.socketId).emit("pm", { from: { socketId: me.socketId, uid: me.uid || null, name: me.name, img: me.img, role: msg.role }, msg });
    socket.emit("pm-sent", { targetSocketId: target.socketId, msg });
  });

  socket.on("report", ({ roomId, targetUid, targetName, text }) => {
    reports.push({ at: Date.now(), fromSocket: socket.id, roomId: cleanStr(roomId, 20), targetUid: cleanStr(targetUid, 60), targetName: cleanStr(targetName, 40), text: cleanStr(text, 200) });
    while (reports.length > 200) reports.shift();
    socket.emit("report-received", { ok: true });
  });

  socket.on("webrtc-offer", ({ targetId, offer }) => {
    const room = roomOf(socket.id);
    if (room && room.members.some(m => m.socketId === targetId)) io.to(targetId).emit("webrtc-offer", { senderId: socket.id, offer });
  });
  socket.on("webrtc-answer", ({ targetId, answer }) => {
    const room = roomOf(socket.id);
    if (room && room.members.some(m => m.socketId === targetId)) io.to(targetId).emit("webrtc-answer", { senderId: socket.id, answer });
  });
  socket.on("webrtc-ice-candidate", ({ targetId, candidate }) => {
    const room = roomOf(socket.id);
    if (room && room.members.some(m => m.socketId === targetId)) io.to(targetId).emit("webrtc-ice-candidate", { senderId: socket.id, candidate });
  });

  socket.on("disconnect", () => removeMemberFromAllRooms(socket.id));
});

const PORT = process.env.PORT || 3000;
server.listen(PORT, () => console.log(`VoiceHub server running on port ${PORT}`));
