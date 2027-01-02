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
const TURN_URL = process.env.TURN_URL || "";
const TURN_USERNAME = process.env.TURN_USERNAME || "";
const TURN_CREDENTIAL = process.env.TURN_CREDENTIAL || "";
const GEMINI_API_KEY = process.env.GEMINI_API_KEY || "";

app.post("/api/ai-chat", async (req, res) => {
  try {
    const prompt = String(req.body?.prompt || "").trim().slice(0, 500);
    if (!prompt) return res.status(400).json({ error: "Empty prompt" });
    if (GEMINI_API_KEY) {
      const gRes = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${encodeURIComponent(GEMINI_API_KEY)}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ contents: [{ parts: [{ text: `Reply concisely and helpfully in 1-3 sentences for a voice chat room user: ${prompt}` }] }] })
      });
      const gData = await gRes.json();
      const text = gData?.candidates?.[0]?.content?.parts?.[0]?.text?.trim();
      if (text) return res.json({ answer: text, source: "gemini" });
    }
    const ddg = await fetch(`https://api.duckduckgo.com/?q=${encodeURIComponent(prompt)}&format=json&no_html=1&skip_disambig=1`).then(r => r.json()).catch(() => null);
    const ans = ddg?.AbstractText || ddg?.Answer || ddg?.RelatedTopics?.[0]?.Text || "";
    if (ans) return res.json({ answer: ans, source: "web" });
    return res.json({ answer: "", source: "fallback" });
  } catch (err) {
    res.json({ answer: "", source: "fallback" });
  }
});

function hasRealRazorpayKeys() {
  return !RAZORPAY_KEY_ID.startsWith("REPLACE_") && !RAZORPAY_KEY_SECRET.startsWith("REPLACE_");
}

app.post("/api/razorpay/create-order", async (req, res) => {
  try {
    const { plan = "supporter", uid = null, targetType = "self" } = req.body || {};
    if (!hasRealRazorpayKeys()) {
      return res.status(503).json({
        configured: false,
        message: "Add RAZORPAY_KEY_ID & RAZORPAY_KEY_SECRET in Render Environment."
      });
    }
    const authHeader = "Basic " + Buffer.from(`${RAZORPAY_KEY_ID}:${RAZORPAY_KEY_SECRET}`).toString("base64");
    const rpRes = await fetch("https://api.razorpay.com/v1/orders", {
      method: "POST",
      headers: { Authorization: authHeader, "Content-Type": "application/json" },
      body: JSON.stringify({
        amount: plan === "plus" ? 19900 : 9900,
        currency: "INR",
        receipt: `vh_${plan}_${Date.now()}`,
        notes: { plan, uid: uid || "guest", targetType }
      })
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
    const sig = req.headers["x-razorpay-signature"];
    if (!sig || RAZORPAY_WEBHOOK_SECRET.startsWith("REPLACE_")) {
      return res.status(400).json({ error: "Missing webhook secret or signature" });
    }
    const raw = Buffer.isBuffer(req.body) ? req.body : Buffer.from(JSON.stringify(req.body || {}));
    const exp = crypto.createHmac("sha256", RAZORPAY_WEBHOOK_SECRET).update(raw).digest("hex");
    if (
      Buffer.from(String(sig)).length !== Buffer.from(exp).length ||
      !crypto.timingSafeEqual(Buffer.from(String(sig)), Buffer.from(exp))
    ) {
      return res.status(400).json({ error: "Invalid webhook signature" });
    }
    res.json({ received: true });
  } catch (err) {
    res.status(500).json({ error: "Webhook processing failed" });
  }
});

app.get("/api/paypal/config", (req, res) => {
  res.json({
    configured: !PAYPAL_CLIENT_ID.startsWith("REPLACE_"),
    clientId: PAYPAL_CLIENT_ID.startsWith("REPLACE_") ? null : PAYPAL_CLIENT_ID
  });
});

app.get("/api/config", (req, res) => {
  res.json({
    turn: TURN_URL && TURN_USERNAME && TURN_CREDENTIAL
      ? { urls: TURN_URL.split(",").map(s => s.trim()).filter(Boolean), username: TURN_USERNAME, credential: TURN_CREDENTIAL }
      : null,
    version: "6.1"
  });
});

app.get("/api/yt-search", async (req, res) => {
  try {
    const q = (req.query.q || "").toString().trim().slice(0, 120);
    if (!q) return res.json([]);
    const result = await ytSearch(q);
    res.json((result.videos || []).slice(0, 10).map(v => ({
      videoId: v.videoId,
      title: v.title,
      author: v.author?.name || "",
      timestamp: v.timestamp || "",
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

const MAX_ROOMS = 300, MAX_TEXT = 500, MAX_IMAGE = 300000, reports = [];
const cleanStr = (v, max = 80) => String(v ?? "").trim().slice(0, max);
const getRole = (room, m) => (!m ? "Guest" : (m.uid && m.uid === room.ownerUid ? "Owner" : (m.uid && room.roles?.[m.uid]) || "Guest"));
const canModerate = (room, sid) => {
  const a = room.members.find(m => m.socketId === sid);
  return Boolean(a && ((a.uid && a.uid === room.ownerUid) || ["Owner", "Co-Owner"].includes(a.uid ? room.roles?.[a.uid] : null)));
};
const isOwner = (room, sid) => Boolean(room.members.find(m => m.socketId === sid && m.uid && m.uid === room.ownerUid));
const roomOf = sid => rooms.find(r => r.members.some(m => m.socketId === sid)) || null;

function throttle(getArr, limit, windowMs) {
  const now = Date.now(), a = getArr();
  while (a.length && now - a[0] > windowMs) a.shift();
  if (a.length >= limit) return false;
  a.push(now);
  return true;
}

function removeMemberFromAllRooms(socketId) {
  let changed = false, emptyTemp = false;
  rooms.forEach(room => {
    const m = room.members.find(x => x.socketId === socketId), before = room.members.length;
    room.members = room.members.filter(x => x.socketId !== socketId);
    if (room.members.length !== before) {
      changed = true;
      io.to(String(room.id)).emit("user-left", socketId);
      if (m) io.to(String(room.id)).emit("member-left", { socketId, uid: m.uid || null, name: m.name, img: m.img, role: getRole(room, m) });
      if (!room.isPermanent && room.members.length === 0) emptyTemp = true;
    }
  });
  if (emptyTemp) rooms = rooms.filter(r => r.isPermanent || r.members.length > 0);
  if (changed) io.emit("rooms-updated", rooms);
}

io.on("connection", socket => {
  socket.emit("rooms-updated", rooms);
  const msgTimes = [], pmTimes = [];

  socket.on("create-room", newRoom => {
    const topic = cleanStr(newRoom?.topic, 80);
    if (!topic) return;
    if (rooms.length >= MAX_ROOMS) rooms = rooms.filter((r, i) => r.isPermanent || r.members.length > 0 || i < 10);
    const maxUsersRaw = Number(newRoom.maxUsers);
    rooms.unshift({
      id: newRoom.id || Date.now(),
      isPermanent: false,
      locked: Boolean(newRoom.locked),
      owner: cleanStr(newRoom.owner, 40) || "Guest",
      ownerUid: (typeof newRoom.ownerUid === "string" && newRoom.ownerUid.slice(0, 60)) || null,
      ownerImg: cleanStr(newRoom.ownerImg, 300) || "https://i.pravatar.cc/120?img=11",
      createdAt: Date.now(),
      language: cleanStr(newRoom.language, 30) || "English",
      level: cleanStr(newRoom.level, 30) || "Any Level",
      topic,
      maxUsers: Number.isFinite(maxUsersRaw) ? Math.min(15, Math.max(0, Math.round(maxUsersRaw))) : 0,
      micPerm: ["all", "roles", "owner", "none"].includes(newRoom.micPerm) ? newRoom.micPerm : "all",
      camPerm: ["all", "roles", "owner", "none"].includes(newRoom.camPerm) ? newRoom.camPerm : "all",
      micRoles: newRoom.micRoles || { all: true, owner: false, co: false, guest: false },
      camRoles: newRoom.camRoles || { all: true, owner: false, co: false, guest: false },
      welcomeMsg: cleanStr(newRoom.welcomeMsg, 300),
      roomKey: cleanStr(newRoom.roomKey, 20),
      autoApprove: Boolean(newRoom.autoApprove),
      members: [], kickedUids: [], kicked: [], roles: {}
    });
    io.emit("rooms-updated", rooms);
  });

  socket.on("update-room", updated => {
    const room = rooms.find(r => String(r.id) === String(updated?.id));
    if (!room || (room.ownerUid && updated.actorUid !== room.ownerUid)) return;
    if (updated.topic) room.topic = cleanStr(updated.topic, 80);
    if (updated.language) room.language = cleanStr(updated.language, 30);
    if (updated.level) room.level = cleanStr(updated.level, 30);
    const mu = Number(updated.maxUsers);
    if (Number.isFinite(mu)) room.maxUsers = Math.min(15, Math.max(0, Math.round(mu)));
    if (typeof updated.locked === "boolean") room.locked = updated.locked;
    if (["all", "roles", "owner", "none"].includes(updated.micPerm)) room.micPerm = updated.micPerm;
    if (["all", "roles", "owner", "none"].includes(updated.camPerm)) room.camPerm = updated.camPerm;
    if (updated.micRoles && typeof updated.micRoles === "object") room.micRoles = updated.micRoles;
    if (updated.camRoles && typeof updated.camRoles === "object") room.camRoles = updated.camRoles;
    if (typeof updated.welcomeMsg === "string") room.welcomeMsg = cleanStr(updated.welcomeMsg, 300);
    if (typeof updated.roomKey === "string") room.roomKey = cleanStr(updated.roomKey, 20);
    if (typeof updated.autoApprove === "boolean") room.autoApprove = updated.autoApprove;
    io.emit("rooms-updated", rooms);
  });

  socket.on("join-room", ({ roomId, user, key, approved }) => {
    const idStr = String(roomId), room = rooms.find(r => String(r.id) === idStr);
    if (!room) return;
    if (user?.uid && room.kickedUids?.includes(user.uid)) return socket.emit("room-join-denied", { roomId: idStr, reason: "You were removed from this room." });
    if (room.maxUsers > 0 && room.members.length >= room.maxUsers) return socket.emit("room-join-denied", { roomId: idStr, reason: "Group is full." });
    const hasKey = Boolean(room.roomKey && key && String(key) === String(room.roomKey));
    if (room.locked && user?.uid !== room.ownerUid && !hasKey && !room.autoApprove && !approved) {
      const ownerMem = room.members.find(m => m.uid && m.uid === room.ownerUid);
      if (ownerMem) {
        io.to(ownerMem.socketId).emit("join-request-received", { roomId: idStr, requesterSocketId: socket.id, user: { uid: user?.uid || null, name: cleanStr(user?.name, 40) || "Guest", img: cleanStr(user?.img, 300) } });
        return socket.emit("room-join-pending", { roomId: idStr, reason: "Join request sent to Owner." });
      }
      return socket.emit("room-join-denied", { roomId: idStr, reason: "Room is locked." });
    }
    removeMemberFromAllRooms(socket.id);
    const member = {
      socketId: socket.id,
      uid: user?.uid || null,
      name: cleanStr(user?.name, 40) || "Guest",
      initials: (cleanStr(user?.initials, 4) || "GU").toUpperCase(),
      img: cleanStr(user?.img, 300) || "https://i.pravatar.cc/120?img=11",
      likes: 0, ytVideo: null, role: "Guest", status: "", hand: false, muted: false, micOn: false, camOn: false, screenOn: false, joinedAt: Date.now()
    };
    member.role = getRole(room, member);
    room.members.push(member);
    socket.join(idStr);
    socket.to(idStr).emit("user-joined", socket.id);
    socket.to(idStr).emit("member-joined", { socketId: socket.id, member });
    if (room.welcomeMsg) {
      const wText = room.welcomeMsg.replace(/\[username\]/gi, member.name);
      socket.emit("room-notice", { roomId: idStr, kind: "system", text: wText });
    }
    io.emit("rooms-updated", rooms);
  });

  socket.on("approve-join-request", ({ roomId, requesterSocketId }) => {
    const room = rooms.find(r => String(r.id) === String(roomId));
    if (!room || !canModerate(room, socket.id)) return;
    io.to(requesterSocketId).emit("join-request-approved", { roomId: String(room.id) });
  });
  socket.on("deny-join-request", ({ roomId, requesterSocketId }) => {
    const room = rooms.find(r => String(r.id) === String(roomId));
    if (!room || !canModerate(room, socket.id)) return;
    io.to(requesterSocketId).emit("room-join-denied", { roomId: String(room.id), reason: "Join request declined." });
  });

  socket.on("moderate-room", data => {
    const room = rooms.find(r => String(r.id) === String(data?.roomId));
    if (!room || !canModerate(room, socket.id)) return;
    const target = room.members.find(m => (data.targetSocketId && m.socketId === data.targetSocketId) || (data.targetUid && m.uid === data.targetUid));
    const actorName = room.members.find(m => m.socketId === socket.id)?.name || "Moderator";
    if (data.action === "role" && target?.uid && ["Owner", "Co-Owner", "Guest"].includes(data.role) && target.uid !== room.ownerUid) {
      room.roles = { ...(room.roles || {}), [target.uid]: data.role };
      target.role = getRole(room, target);
      io.to(String(room.id)).emit("room-moderated", { action: "role", targetUid: target.uid, role: target.role });
      io.to(String(room.id)).emit("room-notice", { roomId: String(room.id), kind: "mod", text: `${actorName} set ${target.name} to ${target.role}` });
    } else if (data.action === "kick" && target) {
      if (target.uid) {
        room.kickedUids = Array.from(new Set([...(room.kickedUids || []), target.uid]));
        room.kicked = [...(room.kicked || []).filter(k => k.uid !== target.uid), { uid: target.uid, name: target.name, by: actorName, at: Date.now() }];
      }
      room.members = room.members.filter(m => m.socketId !== target.socketId);
      io.sockets.sockets.get(target.socketId)?.leave(String(room.id));
      io.to(target.socketId).emit("kicked-from-room", { roomId: String(room.id), by: actorName });
      io.to(String(room.id)).emit("user-left", target.socketId);
      io.to(String(room.id)).emit("member-left", { socketId: target.socketId, uid: target.uid || null, name: target.name, img: target.img, role: getRole(room, target), kicked: true });
    } else if (data.action === "mute" && target) {
      target.muted = true;
      io.to(target.socketId).emit("force-muted", { roomId: String(room.id), by: actorName });
    } else if (data.action === "lower-hand" && target) {
      target.hand = false;
    } else if (data.action === "lower-all-hands") {
      room.members.forEach(m => { m.hand = false; });
    } else if (data.action === "transfer" && isOwner(room, socket.id) && target?.uid) {
      const oldUid = room.ownerUid;
      room.ownerUid = target.uid; room.owner = target.name; room.ownerImg = target.img;
      if (oldUid) room.roles = { ...(room.roles || {}), [oldUid]: "Co-Owner" };
      if (room.roles && target.uid in room.roles) delete room.roles[target.uid];
      room.members.forEach(m => { m.role = getRole(room, m); });
    } else if (data.action === "unkick" && data.targetUid) {
      room.kickedUids = (room.kickedUids || []).filter(u => u !== data.targetUid);
      room.kicked = (room.kicked || []).filter(k => k.uid !== data.targetUid);
    }
    io.emit("rooms-updated", rooms);
  });

  socket.on("yt-stream-update", ({ roomId, video }) => {
    const m = rooms.find(r => String(r.id) === String(roomId))?.members.find(x => x.socketId === socket.id);
    if (m) {
      m.ytVideo = video ? { videoId: cleanStr(video.videoId, 40), title: cleanStr(video.title, 120), thumbnail: cleanStr(video.thumbnail, 300) } : null;
      io.emit("rooms-updated", rooms);
    }
  });
  socket.on("yt-sync", ({ roomId, action, videoId, currentTime }) => {
    const r = rooms.find(x => String(x.id) === String(roomId));
    if (r?.members.some(m => m.socketId === socket.id)) socket.to(String(r.id)).emit("yt-sync", { action, videoId, currentTime });
  });
  socket.on("raise-hand", ({ raised }) => { const r = roomOf(socket.id), m = r?.members.find(x => x.socketId === socket.id); if (m) { m.hand = Boolean(raised); io.to(String(r.id)).emit("rooms-updated", rooms); } });
  socket.on("mic-state", ({ on }) => { const r = roomOf(socket.id), m = r?.members.find(x => x.socketId === socket.id); if (m && m.micOn !== Boolean(on)) { m.micOn = Boolean(on); io.to(String(r.id)).emit("rooms-updated", rooms); } });
  socket.on("media-state", ({ camOn, screenOn }) => {
    const r = roomOf(socket.id);
    const m = r?.members.find(x => x.socketId === socket.id);
    if (m) {
      m.camOn = Boolean(camOn);
      m.screenOn = Boolean(screenOn);
      io.to(String(r.id)).emit("rooms-updated", rooms);
    }
  });
  socket.on("set-status", ({ status }) => { const r = roomOf(socket.id), m = r?.members.find(x => x.socketId === socket.id); if (m) { m.status = ["", "AFK", "BRB", "Busy", "🎶", ".zZ"].includes(status) ? status : ""; io.emit("rooms-updated", rooms); } });
  socket.on("reaction", ({ emoji }) => { const r = roomOf(socket.id), e = String(emoji || "").slice(0, 8); if (r && e) io.to(String(r.id)).emit("reaction", { socketId: socket.id, emoji: e }); });
  socket.on("leave-room", roomId => { socket.leave(String(roomId)); removeMemberFromAllRooms(socket.id); });
  socket.on("chat-message", ({ roomId, text, image, sticker, audio, audioDur, replyTo }) => {
    const r = rooms.find(x => String(x.id) === String(roomId)), m = r?.members.find(x => x.socketId === socket.id);
    if (!m || !throttle(() => msgTimes, 6, 4000)) return;
    const t = cleanStr(text, MAX_TEXT);
    const img = typeof image === "string" && image.startsWith("data:image/") && image.length <= MAX_IMAGE ? image : null;
    const stk = typeof sticker === "string" && (sticker.startsWith("https://") || sticker.startsWith("http://") || sticker.startsWith("data:image/")) && sticker.length <= 20000 ? sticker : null;
    const aud = typeof audio === "string" && audio.startsWith("data:audio/") && audio.length <= 650000 ? audio : null;
    const rep = replyTo && typeof replyTo === "object" ? { name: cleanStr(replyTo.name, 40), img: cleanStr(replyTo.img, 300), text: cleanStr(replyTo.text, 120) } : null;
    if (!t && !img && !stk && !aud) return;
    io.to(String(r.id)).emit("chat-message", {
      id: crypto.randomUUID(),
      roomId: String(r.id),
      socketId: socket.id,
      uid: m.uid || null,
      name: m.name,
      img: m.img,
      role: getRole(r, m),
      text: t,
      image: img,
      sticker: stk,
      audio: aud,
      audioDur: aud ? cleanStr(audioDur, 10) : null,
      replyTo: rep,
      reactions: {},
      at: Date.now()
    });
  });
  socket.on("chat-react", ({ roomId, msgId, emoji }) => {
    const r = rooms.find(x => String(x.id) === String(roomId));
    if (!r?.members.some(m => m.socketId === socket.id) || !msgId || !emoji) return;
    io.to(String(r.id)).emit("chat-react", { roomId: String(r.id), msgId: String(msgId), emoji: String(emoji).slice(0, 8) });
  });
  socket.on("game-sync", ({ roomId, game, state }) => {
    const r = rooms.find(x => String(x.id) === String(roomId));
    if (!r?.members.some(m => m.socketId === socket.id) || !game) return;
    socket.to(String(r.id)).emit("game-sync", { roomId: String(r.id), fromSocketId: socket.id, game: cleanStr(game, 30), state });
  });
  socket.on("collab-sync", ({ roomId, kind, payload }) => {
    const r = rooms.find(x => String(x.id) === String(roomId));
    if (!r?.members.some(m => m.socketId === socket.id) || !kind) return;
    socket.to(String(r.id)).emit("collab-sync", { roomId: String(r.id), fromSocketId: socket.id, kind: cleanStr(kind, 20), payload });
  });
  socket.on("typing", ({ roomId }) => { const r = rooms.find(x => String(x.id) === String(roomId)); if (r?.members.some(m => m.socketId === socket.id)) socket.to(String(r.id)).emit("typing", { socketId: socket.id }); });
  socket.on("pm", ({ roomId, targetSocketId, text, image }) => {
    const r = rooms.find(x => String(x.id) === String(roomId)), me = r?.members.find(x => x.socketId === socket.id), target = r?.members.find(x => x.socketId === targetSocketId);
    if (!me || !target || !throttle(() => pmTimes, 10, 4000)) return;
    const t = cleanStr(text, MAX_TEXT), img = typeof image === "string" && image.startsWith("data:image/") && image.length <= MAX_IMAGE ? image : null;
    if (!t && !img) return;
    const msg = { id: crypto.randomUUID(), roomId: String(r.id), socketId: socket.id, uid: me.uid || null, name: me.name, img: me.img, role: getRole(r, me), text: t, image: img, at: Date.now() };
    io.to(target.socketId).emit("pm", { from: { socketId: me.socketId, uid: me.uid || null, name: me.name, img: me.img, role: msg.role }, msg });
    socket.emit("pm-sent", { targetSocketId: target.socketId, msg });
  });
  socket.on("room-pm", ({ roomId, toSocketId, toUid, toName, text, image }) => {
    const r = roomOf(socket.id);
    if (!r || String(r.id) !== String(roomId) || (!toSocketId && !toUid && !toName)) return;
    const sender = r.members.find(m => m.socketId === socket.id);
    if (!sender) return;
    const requestedUid = String(toUid || "").trim();
    const requestedSocketId = String(toSocketId || "");
    let targets = [];
    if (requestedUid) {
      targets = r.members.filter(m => String(m.uid || "") === requestedUid);
    } else if (requestedSocketId) {
      const bySocket = r.members.find(m => m.socketId === requestedSocketId);
      if (bySocket) {
        targets = bySocket.uid
          ? r.members.filter(m => String(m.uid) === String(bySocket.uid))
          : [bySocket];
      }
    } else if (toName) {
      const requestedName = cleanStr(toName, 60).toLocaleLowerCase();
      const nameMatches = r.members.filter(m => cleanStr(m.name, 60).toLocaleLowerCase() === requestedName);
      const sameAccountMatches = nameMatches.length > 0 && nameMatches.every(m =>
        m.uid && String(m.uid) === String(nameMatches[0].uid)
      );
      if (sameAccountMatches) {
        targets = r.members.filter(m => String(m.uid) === String(nameMatches[0].uid));
      } else if (nameMatches.length === 1) {
        const namedMember = nameMatches[0];
        targets = namedMember.uid
          ? r.members.filter(m => String(m.uid) === String(namedMember.uid))
          : nameMatches;
      }
    }
    targets = targets.filter(m =>
      m.socketId !== sender.socketId &&
      !(sender.uid && m.uid && String(m.uid) === String(sender.uid))
    );
    if (!targets.length || !throttle(() => pmTimes, 10, 4000)) return;
    const cleanText = cleanStr(text, MAX_TEXT);
    const cleanImage = typeof image === "string" && image.startsWith("data:image/") && image.length <= MAX_IMAGE ? image : null;
    if (!cleanText && !cleanImage) return;
    const primaryTarget = targets[0];
    const payload = {
      id: crypto.randomUUID(),
      isPm: true,
      scope: "room-only",
      roomId: String(r.id),
      fromSocketId: sender.socketId,
      fromUid: sender.uid || "",
      fromName: sender.name || "Member",
      fromImg: sender.img || "",
      fromRole: getRole(r, sender),
      toSocketId: primaryTarget.socketId,
      toUid: primaryTarget.uid || "",
      toName: primaryTarget.name || "Member",
      toImg: primaryTarget.img || "",
      toRole: getRole(r, primaryTarget),
      text: cleanText,
      image: cleanImage,
      ts: Date.now()
    };
    const recipientSocketIds = new Set([sender.socketId, ...targets.map(m => m.socketId)]);
    recipientSocketIds.forEach(sid => io.to(sid).emit("room-pm", payload));
  });
  socket.on("report", ({ roomId, targetUid, targetName, text }) => {
    reports.push({ at: Date.now(), fromSocket: socket.id, roomId: cleanStr(roomId, 20), targetUid: cleanStr(targetUid, 60), targetName: cleanStr(targetName, 40), text: cleanStr(text, 200) });
    while (reports.length > 200) reports.shift();
  });
  socket.on("webrtc-offer", ({ targetId, offer }) => { if (roomOf(socket.id)?.members.some(m => m.socketId === targetId)) io.to(targetId).emit("webrtc-offer", { senderId: socket.id, offer }); });
  socket.on("webrtc-answer", ({ targetId, answer }) => { if (roomOf(socket.id)?.members.some(m => m.socketId === targetId)) io.to(targetId).emit("webrtc-answer", { senderId: socket.id, answer }); });
  socket.on("webrtc-ice-candidate", ({ targetId, candidate }) => { if (roomOf(socket.id)?.members.some(m => m.socketId === targetId)) io.to(targetId).emit("webrtc-ice-candidate", { senderId: socket.id, candidate }); });
  socket.on("disconnect", () => removeMemberFromAllRooms(socket.id));
});

const PORT = process.env.PORT || 3000;
server.listen(PORT, () => console.log(`VoiceHub server running on port ${PORT}`));
