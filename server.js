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
  { id: 1, isPermanent: true, locked: false, owner: "VoiceHub Admin", ownerUid: "admin", ownerImg: "https://i.pravatar.cc/120?img=12", createdAt: Date.now(), language: "Tamil", level: "Any Level", topic: "Live Tamil Voice Practice", maxUsers: 0, members: [], kickedUids: [], roles: {} },
  { id: 2, isPermanent: true, locked: false, owner: "VoiceHub Admin", ownerUid: "admin", ownerImg: "https://i.pravatar.cc/120?img=11", createdAt: Date.now(), language: "English", level: "Any Level", topic: "Live English Voice Practice", maxUsers: 0, members: [], kickedUids: [], roles: {} },
  { id: 3, isPermanent: true, locked: false, owner: "VoiceHub Admin", ownerUid: "admin", ownerImg: "https://i.pravatar.cc/120?img=33", createdAt: Date.now(), language: "Hindi", level: "Any Level", topic: "Live Hindi Voice Practice", maxUsers: 0, members: [], kickedUids: [], roles: {} }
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
      language: cleanStr(newRoom.language, 30) || "English", level: cleanStr(newRoom.level, 30) || "Any Level",
      topic,
      maxUsers: Number.isFinite(maxUsersRaw) ? Math.min(15, Math.max(0, Math.round(maxUsersRaw))) : 0,
      members: [], kickedUids: [], roles: {}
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
    room.locked = Boolean(updated.locked);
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
```[cite: 29, 33]

### 2. `public/index.html`
```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>VoiceHub - Language Practice Community</title>
  <link rel="stylesheet" href="style.css" />
</head>
<body>
  <header class="navbar glass-surface">
    <div class="brand" onclick="minimizeToLobby()">
      <svg viewBox="0 0 32 32" width="28" height="28">
        <defs><linearGradient id="vhD" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#38bdf8"/><stop offset="100%" stop-color="#0a84ff"/></linearGradient></defs>
        <rect x="2" y="2" width="28" height="28" rx="9" fill="url(#vhD)"/>
        <path d="M10 8h5.5a6.5 6.5 0 0 1 0 16H10V8zm4 4v8h1.5a2.5 2.5 0 0 0 0-8H14z" fill="#070d18"/>
      </svg>
      <span class="brand-name">VoiceHub</span>
    </div>

    <div class="nav-right">
      <span id="conn-status" class="conn-pill" title="Connection status"><span class="conn-dot"></span><span id="connStatusText">Connecting…</span></span>
      <button type="button" id="loginBtn" class="btn-primary" style="padding:8px 14px;font-size:13px;">Sign in with Google</button>
      <div id="userPill" class="user-pill" style="display:none;">
        <img id="userAvatarImg" src="" alt="User" class="user-avatar-img" />
        <span id="userNameText">User</span>
      </div>

      <div id="profileDropdown" class="profile-dropdown">
        <div class="pd-header">
          <img id="pdAvatar" src="" alt="Profile" class="pd-avatar" />
          <div class="pd-id-row"><span>ID: <strong id="pdUserId">—</strong></span><button type="button" id="copyIdBtn" class="btn-copy-id">Copy ID</button></div>
          <div class="pd-name" id="pdName">Name: User</div>
          <div class="pd-email" id="pdEmail">Email: —</div>
          <div class="pd-stats"><span>Followers: <strong id="pdFollowers">0</strong></span><span>Friends: <strong id="pdFriends">0</strong></span><span>Following: <strong id="pdFollowing">0</strong></span></div>
        </div>
        <div class="pd-menu">
          <button type="button" class="pd-item" onclick="openSocialFromMenu()">Social / Friends</button>
          <button type="button" class="pd-item" onclick="openPremiumModal()">Support Us / Premium</button>
          <button type="button" class="pd-item" onclick="openSettings()">Theme &amp; Settings</button>
          <button type="button" class="pd-item pd-warn" onclick="requestSelfBan7Days()">7-Day Self-Ban Request</button>
          <button type="button" class="pd-item pd-logout" id="openLogoutConfirmBtn">Logout</button>
        </div>
      </div>
    </div>
  </header>

  <div id="minimizedRoomBar" class="minimized-bar" style="display:none;">
    <span id="minimizedRoomText">Active Room</span>
    <div style="display:flex;gap:8px;">
      <button type="button" class="btn-primary" style="padding:6px 12px;font-size:12px;" onclick="restoreRoomView()">Return to Room</button>
      <button type="button" class="btn-danger" style="padding:6px 12px;font-size:12px;" onclick="leaveRoomCompletely()">Leave</button>
    </div>
  </div>

  <main class="container" id="lobbyView">
    <h1 class="main-title">Language Practice Community</h1>
    <div class="top-actions">
      <button type="button" id="openModalBtn" class="btn-primary">+ Create a new group</button>
      <button type="button" id="premiumBtn" class="btn-premium">Support Us / Premium</button>
      <button type="button" class="btn-app-outline" onclick="openDocModal('app')">VoiceHub App</button>
      <button type="button" class="btn-glass" onclick="openDocModal('privacy')">Privacy Policy</button>
      <button type="button" class="btn-glass" onclick="openDocModal('contact')">Contact Us</button>
      <button type="button" class="btn-glass" onclick="openDocModal('about')">About Us</button>
      <button type="button" class="btn-glass" onclick="openDocModal('community')">Community</button>
    </div>

    <div class="search-row">
      <button type="button" id="settingsBtn" class="btn-settings glass-surface" title="Search Scope">⚙</button>
      <div id="searchScopePopover" class="search-popover">
        <div class="sp-title">Search Filter</div>
        <label class="sp-opt"><input type="radio" name="searchScope" value="all" checked /> Topic + Users</label>
        <label class="sp-opt"><input type="radio" name="searchScope" value="group" /> Group Topic Only</label>
        <label class="sp-opt"><input type="radio" name="searchScope" value="users" /> Users Only</label>
      </div>

      <div class="search-box glass-surface">
        <div id="searchChips" class="search-chips"></div>
        <input type="text" id="searchInput" placeholder="Search by Topic, Language, Level or User" aria-label="Search rooms" autocomplete="off" />
        <button type="button" id="searchClearBtn" class="search-clear" title="Clear search" style="display:none;">✕</button>
        <button type="button" id="searchBtn" class="btn-search" title="Search">
          <svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="2.2"><circle cx="11" cy="11" r="7"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>
        </button>
      </div>

      <div class="grid-toggle" id="gridToggle">
        <button type="button" class="grid-btn active" data-cols="3">3x</button>
        <button type="button" class="grid-btn" data-cols="2">2x</button>
        <button type="button" class="grid-btn" data-cols="1">1x</button>
      </div>
    </div>

    <div class="lang-bar-wrapper collapsed-mode" id="langBarWrapper">
      <button type="button" id="expandLangsBtn" class="tab expand-toggle-btn" aria-expanded="false" aria-controls="filterTabs">
        <span id="expandChevron" class="expand-chevron">▾</span>
        <span id="expandLabel">Expand</span>
      </button>
      <div class="filter-tabs collapsed" id="filterTabs"></div>
    </div>

    <div class="search-result-info" id="searchResultInfo" style="display:none;"></div>

    <section class="rooms-grid cols-3" id="roomsContainer"></section>
  </main>

  <section class="room-fullscreen" id="roomView" style="display:none;">
    <div class="room-main-area">
      <div class="floating-controls glass-surface">
        <button type="button" class="ctrl-icon-btn active" id="micBtn" title="Toggle Microphone" onclick="toggleMic()">
          <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3z"/><path d="M19 10v2a7 7 0 0 1-14 0v-2"/><line x1="12" y1="19" x2="12" y2="22"/></svg>
        </button>
        <button type="button" class="ctrl-icon-btn" id="camBtn" title="Camera" onclick="promptMediaPermission('camera')">
          <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2"><path d="M23 7l-7 5 7 5V7z"/><rect x="1" y="5" width="15" height="14" rx="2"/></svg>
        </button>
        <button type="button" class="ctrl-icon-btn" id="shareBtn" title="Screen Share" onclick="promptMediaPermission('screen')">
          <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2"><rect x="2" y="3" width="20" height="14" rx="2"/><line x1="8" y1="21" x2="16" y2="21"/><line x1="12" y1="17" x2="12" y2="21"/></svg>
        </button>
        <button type="button" class="ctrl-icon-btn leave" title="Leave Room" onclick="leaveRoomCompletely()">
          <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M10.68 13.31a16 16 0 0 0 3.41 2.6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7 2 2 0 0 1 1.72 2v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.42 19.42 0 0 1-3.33-2.67m-2.67-3.34a19.79 19.79 0 0 1-3.07-8.63A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91"/><line x1="23" y1="1" x2="1" y2="23"/></svg>
        </button>
        <button type="button" class="ctrl-icon-btn stop-yt" id="stopYtBtn" title="Stop YouTube" style="display:none;" onclick="stopMyYoutubeStream()">■</button>
      </div>

      <div id="inlinePermBar" class="inline-perm-bar" style="display:none;">
        <span id="inlinePermText">Allow permission?</span>
        <button type="button" class="btn-primary" style="padding:4px 10px;font-size:12px;" id="inlinePermAllowBtn">Allow</button>
        <button type="button" class="btn-glass" style="padding:4px 10px;font-size:12px;" onclick="hidePermBar()">Cancel</button>
      </div>

      <div class="spotlight-area" id="spotlightArea">
        <p class="spotlight-hint">Click any profile below to view photo, video, or YouTube stream</p>
      </div>

      <div class="bottom-strip-wrapper">
        <div class="bottom-strip" id="stageMembers"></div>
      </div>
    </div>

    <aside class="room-sidebar glass-surface">
      <div class="sidebar-top-tabs">
        <button type="button" class="st-btn active" id="rtChatTab" title="Chat" onclick="switchRoomSidebar('chat')">
          <svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>
        </button>
        <button type="button" class="st-btn" id="rtFriendsTab" title="Friends DM" onclick="switchRoomSidebar('friends')">
          <svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="2"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>
        </button>
        <button type="button" class="st-btn" id="rtAppsTab" title="Apps & Tools" onclick="switchRoomSidebar('apps')">
          <svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/></svg>
        </button>
        <button type="button" class="st-btn" title="Room Info" onclick="openActiveRoomPopover(event)">
          <svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9c.26.604.852.997 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/></svg>
        </button>
        <button type="button" class="st-btn" title="Minimize" onclick="minimizeToLobby()">
          <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2"><polyline points="4 14 10 14 10 20"/><polyline points="20 10 14 10 14 4"/><line x1="14" y1="10" x2="21" y2="3"/><line x1="3" y1="21" x2="10" y2="14"/></svg>
        </button>
      </div>

      <div class="sidebar-room-info">
        <div class="info-label">Room Info <span id="myRoleBadge" class="role-pill">Guest</span></div>
        <h3 id="activeRoomTitle">Room Topic</h3>
        <span id="activeRoomMeta">Language • Level</span>
      </div>

      <div id="roomChatPane" style="display:flex;flex-direction:column;flex:1;overflow:hidden;">
        <div id="dmBanner" class="dm-banner" style="display:none;"><span id="dmTargetLabel">DM</span><button type="button" onclick="clearDmTarget()">Clear</button></div>
        <div class="chat-messages" id="chatMessages"></div>
        <form class="chat-form" id="chatForm">
          <input type="text" id="chatInput" placeholder="Type a message..." required />
          <button type="submit" class="btn-send" title="Send">➤</button>
        </form>
      </div>

      <div id="roomFriendsPane" style="display:none;flex-direction:column;flex:1;overflow:hidden;padding:10px;">
        <div id="roomFriendActiveStrip" class="friend-active-strip"></div>
        <div id="roomFriendsList" class="social-list" style="max-height:140px;"></div>
        <div id="roomDmBanner" class="dm-banner" style="display:none;margin-top:6px;"><span id="roomDmPeerName">Friend Chat</span><button type="button" onclick="clearRoomDm()">Room</button></div>
        <div id="roomDmMessages" class="social-chat-messages"></div>
        <form id="roomDmForm" class="social-chat-form" style="display:none;">
          <input type="text" id="roomDmInput" placeholder="Message friend..." required />
          <button type="submit" class="btn-send">➤</button>
        </form>
      </div>

      <div id="roomAppsPane" style="display:none;flex-direction:column;flex:1;overflow:hidden;padding:12px;">
        <div id="appsGridMenu" class="apps-scroll-wrap">
          <div class="drawer-section-title">Apps</div>
          <div class="apps-grid">
            <button type="button" class="app-tile" onclick="openYoutubeSearch()"><div class="app-icon yt-icon">▶</div><span>YouTube</span></button>
            <button type="button" class="app-tile" onclick="promptMediaPermission('screen')"><div class="app-icon sc-icon">❐</div><span>Screen Share</span></button>
          </div>
          <div class="drawer-section-title">Tools</div>
          <div class="apps-grid">
            <button type="button" class="app-tile" id="magicMicTile" onclick="toggleMagicMic()"><div class="app-icon tl-icon">🎙</div><span id="magicMicLabel">Krisp Mic</span></button>
            <button type="button" class="app-tile" id="magicCamTile" onclick="toggleMagicCamera()"><div class="app-icon tl-icon">✦</div><span id="magicCamLabel">Magic Cam</span></button>
            <button type="button" class="app-tile" id="ipShieldTile" onclick="toggleIpShield()"><div class="app-icon tl-icon">IP</div><span>IP Shield</span></button>
            <button type="button" class="app-tile" onclick="openModerationTab('mod')"><div class="app-icon tl-icon">★</div><span>Mod List</span></button>
            <button type="button" class="app-tile" onclick="openModerationTab('block')"><div class="app-icon tl-icon">⊘</div><span>Block List</span></button>
            <button type="button" class="app-tile" onclick="openModerationTab('kick')"><div class="app-icon tl-icon">👟</div><span>Kick List</span></button>
          </div>
        </div>
        <div id="ytSearchContainer" style="display:none;flex-direction:column;flex:1;overflow:hidden;">
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;"><strong style="font-size:13px;color:#f87171;">YouTube (No Login)</strong><button type="button" class="btn-close-sm" onclick="closeRoomAppSubpanel()">✕</button></div>
          <form id="ytSearchForm" style="display:flex;gap:6px;margin-bottom:10px;"><input type="text" id="ytSearchInput" placeholder="Search YouTube..." required style="flex:1;background:#070d18;border:1px solid rgba(56,189,248,0.3);border-radius:8px;padding:7px 10px;color:#fff;" /><button type="submit" class="btn-primary" style="padding:7px 12px;font-size:12px;">Go</button></form>
          <div id="ytResultsList" class="yt-results-list"></div>
        </div>
        <div id="appSubpanel" style="display:none;flex-direction:column;flex:1;overflow-y:auto;">
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;"><strong id="appSubpanelTitle" style="font-size:13px;color:#7dd3fc;">Tool</strong><button type="button" class="btn-close-sm" onclick="closeRoomAppSubpanel()">✕</button></div>
          <div id="appSubpanelBody" style="display:flex;flex-direction:column;gap:8px;"></div>
        </div>
      </div>
    </aside>
  </section>

  <div class="floating-fab-group" id="lobbyFabs">
    <div class="fab-wrap">
      <span class="fab-tooltip" id="scrollTooltip">Scroll To Bottom</span>
      <button type="button" id="scrollFabBtn" class="fab-btn" aria-label="Scroll">
        <svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><polyline points="6 9 12 15 18 9"/></svg>
      </button>
    </div>
    <div class="fab-wrap">
      <span class="fab-tooltip">Social</span>
      <button type="button" id="socialFabBtn" class="fab-btn" aria-label="Social">
        <svg viewBox="0 0 24 24" width="24" height="24" fill="currentColor"><circle cx="12" cy="5.5" r="2.6"/><circle cx="6.2" cy="16.5" r="2.6"/><circle cx="17.8" cy="16.5" r="2.6"/><path d="M10.8 7.5L7.4 14.5M13.2 7.5L16.6 14.5M8.8 16.5h6.4" stroke="currentColor" stroke-width="2" fill="none"/></svg>
      </button>
    </div>
  </div>

  <aside id="socialPanel" class="social-panel glass-surface">
    <div class="social-header">
      <div class="social-tabs">
        <button type="button" class="social-tab active" data-tab="people" title="People">
          <svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="2"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>
        </button>
        <button type="button" class="social-tab" data-tab="chat" title="Chat">
          <svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>
          <span id="socialUnreadDot" class="tab-unread-dot" style="display:none;"></span>
        </button>
      </div>
      <button type="button" id="closeSocialBtn" class="btn-close-sm">✕</button>
    </div>
    <div id="socialPeopleView" style="display:flex;flex-direction:column;flex:1;overflow:hidden;">
      <div id="socialSignedOut" class="social-signedout" style="display:none;">
        <svg viewBox="0 0 24 24" width="42" height="42" fill="none" stroke="#7dd3fc" stroke-width="1.6"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>
        <p>Sign in to follow friends, see who is online,<br />and join their rooms.</p>
        <button type="button" id="socialSignInBtn" class="btn-primary">Sign in with Google</button>
      </div>
      <div id="socialSignedIn" style="display:flex;flex-direction:column;flex:1;overflow:hidden;">
        <div class="social-filter-row">
          <label class="sf-opt"><input type="radio" name="socialFilter" value="all" checked /><span>👥 All</span></label>
          <label class="sf-opt"><input type="radio" name="socialFilter" value="friends" /><span>♥ Friends</span></label>
          <label class="sf-opt"><input type="radio" name="socialFilter" value="following" /><span>♡ Following</span></label>
        </div>
        <div class="social-search-row">
          <input type="text" id="socialSearchInput" placeholder="Search by Name" />
          <button type="button" class="btn-followers-pill" onclick="toggleFollowersMode()">👥 Followers</button>
        </div>
        <div id="socialListContainer" class="social-list"></div>
      </div>
    </div>
    <div id="socialChatView" style="display:none;flex-direction:column;flex:1;overflow:hidden;">
      <div id="socialDmAvatarStrip" class="social-dm-strip" style="display:none;"></div>
      <div id="socialDmPeerBar" class="dm-banner" style="display:none;"></div>
      <div class="dm-retention-note">Old messages auto-delete after 7 days.</div>
      <div id="socialChatContent" class="social-chat-messages"></div>
      <form id="socialChatForm" class="social-chat-form" style="display:none;">
        <input type="text" id="socialChatInput" placeholder="Message friend..." required />
        <button type="submit" class="btn-send">➤</button>
      </form>
    </div>
  </aside>

  <div id="roomInfoPopover" class="room-info-popover"></div>
  <div id="userProfilePopover" class="user-profile-popover"></div>

  <div class="modal-overlay" id="docModal"><div class="modal glass-panel paper-modal"><h2 id="docModalTitle">Document</h2><div id="docModalBody" style="font-size:13.5px;color:#cbd5e1;line-height:1.7;"></div><div class="modal-actions"><button type="button" class="btn-primary" onclick="closeDocModal()">Close</button></div></div></div>
  <div class="modal-overlay" id="premiumModal"><div class="modal glass-panel paper-modal"><h2 style="color:#fde047;">Support Us / Premium</h2><div class="plan-grid"><button type="button" class="plan-card active" id="planSupporterBtn" onclick="selectPlan('supporter')"><strong>Supporter (30d)</strong><span>₹99 / $5</span></button><button type="button" class="plan-card" id="planPlusBtn" onclick="selectPlan('plus')"><strong>Supporter Plus (30d)</strong><span>₹199 / $10</span></button></div><div class="gateway-actions"><button type="button" class="btn-razorpay" onclick="startRazorpayCheckout()">Razorpay (₹)</button><button type="button" class="btn-paypal" onclick="startPaypalCheckout()">PayPal ($)</button></div><div id="paymentStatusBox" class="payment-status-box">Ready. Add keys in Render Environment.</div><div class="modal-actions"><button type="button" class="btn-glass" onclick="closePremiumModal()">Close</button></div></div></div>
  <div class="modal-overlay" id="createModal"><div class="modal glass-panel paper-modal"><h2 id="createModalTitle">Create a New Group</h2><form id="createRoomForm"><label>Topic (Optional)</label><input type="text" id="roomTopic" placeholder="e.g., Daily English Speaking" /><label>Language</label><select id="roomLang"></select><label>Level</label><select id="roomLevel"><option>Any Level</option><option>Beginner</option><option>Intermediate</option><option>Advanced</option></select><label>Max Users</label><select id="roomMax"><option value="0">Unlimited</option><option value="2">2</option><option value="4">4</option><option value="6">6</option><option value="10">10</option><option value="15">15</option></select><label class="check-row"><input type="checkbox" id="roomLockedCheck" /><span>Lock room (owner only)</span></label><div class="modal-actions"><button type="button" id="closeModalBtn" class="btn-glass">Cancel</button><button type="submit" class="btn-primary" id="saveRoomBtn">Create Room</button></div></form></div></div>
  <div class="modal-overlay" id="settingsModal"><div class="modal glass-panel paper-modal"><h2>Settings</h2><label>Show Full Rooms</label><select id="showFullToggle"><option value="yes">Yes</option><option value="no">No</option></select><div class="modal-actions"><button type="button" class="btn-primary" onclick="closeSettings()">Done</button></div></div></div>
  <div class="modal-overlay" id="logoutModal"><div class="modal glass-panel paper-modal" style="text-align:center;"><h2>Confirm Logout</h2><div class="modal-actions" style="justify-content:center;"><button type="button" id="cancelLogoutBtn" class="btn-glass">Cancel</button><button type="button" id="confirmLogoutBtn" class="btn-danger">Logout</button></div></div></div>

  <script src="https://checkout.razorpay.com/v1/checkout.js"></script>
  <script src="https://www.gstatic.com/firebasejs/10.12.2/firebase-app-compat.js"></script>
  <script src="https://www.gstatic.com/firebasejs/10.12.2/firebase-auth-compat.js"></script>
  <script src="https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore-compat.js"></script>
  <script>firebase.initializeApp({apiKey:"AIzaSyBQgQtijWnRt42b7XkMJ2NjZx-VwJUhPa4",authDomain:"voice-hub-b2532.firebaseapp.com",projectId:"voice-hub-b2532",storageBucket:"voice-hub-b2532.firebasestorage.app",messagingSenderId:"1043973592152",appId:"1:1043973592152:web:e4cab85f843665b783262d",measurementId:"G-XM4EX0KNB4"});</script>
  <script src="/socket.io/socket.io.js"></script>
  <script src="script.js"></script>
</body>
</html>
```[cite: 28, 33]

### 3. `public/style.css`
```css
:root { --bg-deep:#070d18; --blue-primary:#0a84ff; --blue-glow:#38bdf8; --gold-bright:#facc15; --red-leave:#ff453a; --text-main:#f5f7fb; --text-muted:#94a3b8; --glass-bg:rgba(15,25,42,0.65); --glass-border:rgba(56,189,248,0.22); }
* { margin:0; padding:0; box-sizing:border-box; font-family:-apple-system,BlinkMacSystemFont,"SF Pro Display","Segoe UI",Roboto,sans-serif; }
body { background:radial-gradient(circle at 20% 20%,#0d1b36 0%,#060b14 100%); color:var(--text-main); min-height:100vh; overflow-x:hidden; }
.glass-surface { background:var(--glass-bg); backdrop-filter:blur(24px) saturate(175%); border:1px solid var(--glass-border); box-shadow:0 10px 30px rgba(0,0,0,0.38); }

.navbar { display:flex; justify-content:space-between; align-items:center; padding:12px 32px; position:sticky; top:0; z-index:60; }
.brand { display:flex; align-items:center; gap:10px; cursor:pointer; }
.brand-name { font-size:19px; font-weight:700; }
.nav-right { display:flex; align-items:center; gap:12px; position:relative; }
.user-pill { display:flex; align-items:center; gap:8px; padding:4px 12px 4px 5px; border-radius:999px; background:rgba(10,132,255,0.16); border:1px solid rgba(56,189,248,0.45); color:#7dd3fc; font-size:13px; font-weight:600; cursor:pointer; }
.user-avatar-img { width:28px; height:28px; border-radius:50%; object-fit:cover; }
.profile-dropdown { display:none; position:absolute; top:48px; right:0; width:290px; padding:18px; border-radius:18px; z-index:120; background:rgba(13,22,38,0.97); border:1px solid rgba(56,189,248,0.35); }
.profile-dropdown.open { display:block; }
.pd-header { text-align:center; padding-bottom:12px; border-bottom:1px solid rgba(56,189,248,0.16); }
.pd-avatar { width:64px; height:64px; border-radius:50%; object-fit:cover; border:2px solid var(--blue-glow); margin:0 auto 8px; display:block; }
.pd-id-row { display:flex; justify-content:center; gap:8px; font-size:12px; color:var(--text-muted); margin-bottom:4px; }
.btn-copy-id { background:none; border:none; color:var(--blue-glow); font-weight:600; cursor:pointer; }
.pd-name { font-size:15px; font-weight:600; }
.pd-email { font-size:12px; color:var(--text-muted); margin-bottom:10px; word-break:break-all; }
.pd-stats { display:flex; justify-content:space-between; font-size:11.5px; color:#cbd5e1; }
.pd-menu { display:flex; flex-direction:column; gap:4px; padding-top:10px; }
.pd-item { width:100%; background:none; border:none; color:var(--text-main); font-size:13.5px; padding:9px 12px; border-radius:10px; cursor:pointer; text-align:left; }
.pd-item:hover { background:rgba(10,132,255,0.2); }
.pd-warn { color:#fde047; }
.pd-logout { color:#ff6b6b; }

.minimized-bar { position:sticky; top:58px; z-index:55; display:flex; justify-content:space-between; align-items:center; padding:10px 28px; background:rgba(10,132,255,0.22); border-bottom:1px solid rgba(56,189,248,0.45); backdrop-filter:blur(18px); }
.container { max-width:1320px; margin:0 auto; padding:28px 24px 80px; }
.main-title { text-align:center; font-size:32px; font-weight:700; margin-bottom:22px; }
.top-actions { display:flex; gap:10px; justify-content:center; flex-wrap:wrap; margin-bottom:18px; }

.btn-primary { background:linear-gradient(180deg,#3b82f6,#0a84ff); color:#fff; border:1px solid rgba(147,197,253,0.55); padding:10px 18px; border-radius:12px; font-weight:600; cursor:pointer; box-shadow:0 0 18px rgba(10,132,255,0.45); }
.btn-premium { background:linear-gradient(135deg,#fde047,#eab308); color:#090e1a; border:1px solid #fef08a; padding:10px 18px; border-radius:12px; font-weight:800; cursor:pointer; box-shadow:0 0 24px rgba(250,204,21,0.65); }
.btn-app-outline { background:rgba(10,132,255,0.12); color:#7dd3fc; border:1px solid rgba(56,189,248,0.42); padding:10px 16px; border-radius:12px; cursor:pointer; }
.btn-glass { background:rgba(15,25,42,0.55); color:var(--text-main); border:1px solid rgba(56,189,248,0.18); padding:10px 16px; border-radius:12px; cursor:pointer; }
.btn-danger { background:linear-gradient(180deg,#ff5f57,#e11d48); color:#fff; border:none; padding:10px 18px; border-radius:12px; font-weight:600; cursor:pointer; }

.search-row { display:flex; gap:10px; margin-bottom:12px; align-items:center; position:relative; }
.btn-settings { width:44px; height:44px; border-radius:12px; color:#e0f2fe; font-size:18px; cursor:pointer; flex-shrink:0; display:flex; align-items:center; justify-content:center; }
.search-popover { display:none; position:absolute; top:52px; left:0; width:230px; padding:10px; border-radius:14px; z-index:90; background:rgba(13,22,38,0.98); border:1px solid rgba(56,189,248,0.48); box-shadow:0 14px 32px rgba(0,0,0,0.65); }
.search-popover.open { display:flex; flex-direction:column; gap:6px; }
.sp-title { font-size:11px; color:#7dd3fc; font-weight:700; text-transform:uppercase; }
.sp-opt { display:flex; align-items:center; gap:8px; font-size:12.5px; cursor:pointer; padding:4px 6px; border-radius:8px; }

.search-box { flex:1; display:flex; align-items:center; border-radius:12px; min-height:44px; flex-wrap:wrap; overflow:hidden; }
.search-chips { display:flex; gap:6px; padding-left:8px; flex-wrap:wrap; }
.search-chip { display:inline-flex; align-items:center; gap:6px; padding:4px 9px; border-radius:8px; font-size:12px; font-weight:600; background:rgba(10,132,255,0.22); border:1px solid #38bdf8; color:#e0f2fe; }
.search-chip button { background:none; border:none; color:#fff; cursor:pointer; font-weight:700; font-size:13px; line-height:1; }
.search-box input { flex:1; min-width:170px; background:transparent; border:none; padding:0 14px; height:44px; color:#fff; outline:none; }
.btn-search { background:rgba(10,132,255,0.22); color:#e0f2fe; border:none; border-left:1px solid rgba(56,189,248,0.25); padding:0 18px; height:44px; cursor:pointer; display:flex; align-items:center; justify-content:center; }

.grid-toggle { display:flex; gap:2px; padding:2px; border-radius:12px; height:44px; flex-shrink:0; border:1.5px solid rgba(56,189,248,0.52); background:rgba(10,18,32,0.86); }
.grid-btn { position:relative; z-index:1; background:transparent; color:#94a3b8; border:none; padding:0 14px; cursor:pointer; font-weight:700; border-radius:9px; transition:color .16s,background .16s,box-shadow .16s; }
.grid-btn.active { z-index:3; color:#fff; background:rgba(10,132,255,0.34); box-shadow:0 0 0 2px #38bdf8, 0 0 16px rgba(56,189,248,0.9), inset 0 0 8px rgba(56,189,248,0.45); }

.lang-bar-wrapper { width:100%; display:flex; gap:8px; align-items:flex-start; margin-bottom:14px; }
.expand-toggle-btn { flex-shrink:0; height:34px; justify-content:center; font-weight:700; }
.expand-toggle-btn.open { background:var(--blue-primary); color:#fff; border-color:var(--blue-glow); box-shadow:0 0 12px rgba(56,189,248,0.45); }
.expand-chevron { display:inline-block; transition:transform .25s ease; }
.expand-chevron.rotated { transform:rotate(180deg); }
.filter-tabs { display:flex; gap:7px; flex-wrap:wrap; align-items:center; flex:1; overflow:hidden; transition:max-height .3s ease; max-height:1200px; }
.filter-tabs.collapsed { max-height:34px; }
.tab { display:inline-flex; align-items:center; min-height:34px; padding:5px 11px; border-radius:9px; border:1px solid rgba(56,189,248,0.28); background:rgba(15,25,42,0.58); color:#dbeafe; font-size:12px; cursor:pointer; white-space:nowrap; }
.tab.active,.tab:hover { background:var(--blue-primary); color:#fff; border-color:var(--blue-glow); box-shadow:0 0 12px rgba(56,189,248,0.45); }

.rooms-grid { display:grid; gap:20px; }
.rooms-grid.cols-3 { grid-template-columns:repeat(3,1fr); }
.rooms-grid.cols-2 { grid-template-columns:repeat(2,1fr); }
.rooms-grid.cols-1 { grid-template-columns:1fr; }
@media (max-width:1024px) { .rooms-grid.cols-3 { grid-template-columns:repeat(2,1fr); } }
@media (max-width:768px) { .navbar { padding:10px 14px; } .search-row { flex-wrap:wrap; } .grid-toggle { height:40px; } .rooms-grid.cols-3,.rooms-grid.cols-2 { grid-template-columns:1fr; } }

.room-card { background:rgba(13,23,40,0.62); backdrop-filter:blur(28px); border:1px solid rgba(56,189,248,0.22); border-radius:22px; padding:20px; display:flex; flex-direction:column; justify-content:space-between; min-height:240px; transition:transform .2s,border-color .2s,box-shadow .2s; }
.room-card:hover { transform:translateY(-4px); border-color:#38bdf8; box-shadow:0 0 24px rgba(56,189,248,0.55),inset 0 0 14px rgba(56,189,248,0.16); }
.room-card.my-room { background:rgba(12,34,68,0.82); border-color:#38bdf8; box-shadow:0 0 22px rgba(56,189,248,0.48),inset 0 0 12px rgba(10,132,255,0.22); }
.room-card.is-full .btn-join-dashed,.room-card.is-locked .btn-join-dashed { color:#fca5a5; border-style:solid; border-color:#ef4444; background:rgba(239,68,68,0.18); box-shadow:0 0 16px rgba(239,68,68,0.55); }
.card-header { display:flex; justify-content:space-between; align-items:center; margin-bottom:6px; }
.card-title-group { display:flex; align-items:center; gap:10px; }
.mini-ring { width:24px; height:24px; border-radius:50%; border:2.5px solid var(--blue-primary); }
.card-lang { font-weight:700; font-size:15px; }
.card-level { font-style:italic; font-size:13px; color:var(--text-muted); margin-left:6px; }
.card-badge-you { font-size:10px; font-weight:700; color:#7dd3fc; border:1px solid rgba(56,189,248,0.65); background:rgba(10,132,255,0.24); padding:2px 7px; border-radius:999px; margin-left:6px; }
.card-gear-btn,.card-edit-btn { background:none; border:none; color:#e0f2fe; cursor:pointer; padding:5px 8px; border-radius:8px; font-size:18px; }
.card-topic { font-size:13px; color:#dbeafe; margin:0 0 18px 34px; }
.avatars-row { display:flex; flex-wrap:wrap; gap:12px; margin:8px 0 22px; align-items:center; }
.member-slot { display:flex; flex-direction:column; align-items:center; gap:4px; cursor:pointer; }
.avatar-img-circle { width:58px; height:58px; border-radius:50%; object-fit:cover; border:2px solid rgba(56,189,248,0.35); }
.avatar-fallback-circle { width:58px; height:58px; border-radius:50%; display:flex; align-items:center; justify-content:center; font-weight:700; font-size:18px; color:#fff; }
.member-name-mini { font-size:10.5px; color:#e2e8f0; max-width:64px; overflow:hidden; text-overflow:ellipsis; white-space:nowrap; }
.likes-count { font-size:11px; color:#7dd3fc; font-weight:600; }
.avatar-empty { width:58px; height:58px; border-radius:50%; border:1.5px dashed rgba(96,165,250,0.32); background:rgba(10,18,32,0.35); }
.unlimited-pill { font-size:12px; color:#94a3b8; font-style:italic; padding:14px 10px; }
.btn-join-dashed { width:100%; background:rgba(10,132,255,0.12); color:#7dd3fc; border:1px dashed rgba(56,189,248,0.48); padding:10px; border-radius:12px; font-weight:600; cursor:pointer; transition:all .2s ease; }
.btn-join-dashed:hover:not(:disabled) { color:#fff; border-style:solid; border-color:#38bdf8; background:rgba(10,132,255,0.38); box-shadow:0 0 20px rgba(56,189,248,0.72); }
.room-card.my-room .btn-join-dashed:not(:disabled) { border-style:solid; border-color:#38bdf8; background:rgba(10,132,255,0.28); color:#fff; box-shadow:0 0 16px rgba(56,189,248,0.55); }

.check-row { display:flex; align-items:center; gap:10px; margin-top:14px; font-size:13px; color:#e2e8f0; cursor:pointer; }
.check-row input { width:16px; height:16px; flex-shrink:0; accent-color:#38bdf8; }

.room-fullscreen { display:flex; height:calc(100vh - 60px); width:100%; overflow:hidden; }
.room-main-area { flex:1; display:flex; flex-direction:column; justify-content:space-between; align-items:center; padding:18px 20px; position:relative; }
.floating-controls { display:flex; gap:10px; padding:8px 12px; border-radius:14px; }
.ctrl-icon-btn { width:44px; height:40px; border-radius:11px; border:1px solid rgba(56,189,248,0.28); background:rgba(15,23,42,0.85); color:#94a3b8; cursor:pointer; display:flex; align-items:center; justify-content:center; }
.ctrl-icon-btn.active { background:var(--blue-primary); color:#fff; border-color:var(--blue-glow); box-shadow:0 0 14px rgba(56,189,248,0.5); }
.ctrl-icon-btn.muted-black { background:#090d16; color:#64748b; border-color:rgba(148,163,184,0.3); }
.ctrl-icon-btn.leave { background:var(--red-leave); color:#fff; border-color:var(--red-leave); }
.ctrl-icon-btn.stop-yt { background:#dc2626; color:#fff; border-color:#f87171; }
.inline-perm-bar { display:flex; align-items:center; gap:10px; padding:8px 14px; border-radius:12px; background:rgba(15,25,42,0.94); border:1px solid rgba(56,189,248,0.5); font-size:12.5px; margin-top:8px; }

.spotlight-area { flex:1; width:100%; display:flex; flex-direction:column; align-items:center; justify-content:center; gap:12px; overflow:hidden; }
.spotlight-hint { color:rgba(148,163,184,0.65); font-size:14px; }
.spotlight-card { display:flex; flex-direction:column; align-items:center; gap:12px; padding:26px 40px; border-radius:26px; background:rgba(15,25,42,0.58); border:1px solid rgba(56,189,248,0.28); }
.spotlight-avatar { width:220px; height:220px; border-radius:50%; object-fit:cover; border:4px solid var(--blue-primary); }
.spotlight-video { width:100%; max-width:760px; max-height:60vh; border-radius:18px; border:2px solid var(--blue-glow); background:#000; }
.spotlight-yt-frame { width:min(92%,780px); aspect-ratio:16/9; border-radius:18px; border:2px solid #f87171; background:#000; }

.bottom-strip-wrapper { width:100%; display:flex; justify-content:center; }
.bottom-strip { display:flex; gap:12px; overflow-x:auto; padding:10px 8px; }
.strip-tile { position:relative; width:96px; height:96px; border-radius:16px; overflow:hidden; border:2px solid rgba(56,189,248,0.25); cursor:pointer; flex-shrink:0; background:#1e293b; }
.strip-tile.selected { border-color:var(--blue-glow); box-shadow:0 0 18px rgba(56,189,248,0.65); transform:translateY(-3px); }
.strip-tile.speaking { border-color:#38bdf8; box-shadow:0 0 0 3px rgba(56,189,248,0.55); }
.strip-tile img,.strip-tile video { width:100%; height:100%; object-fit:cover; }
.strip-name { position:absolute; bottom:6px; left:6px; background:rgba(7,13,24,0.82); color:#f8fafc; font-size:10px; font-weight:600; padding:2px 6px; border-radius:6px; }
.strip-gear { position:absolute; top:5px; right:5px; width:22px; height:22px; border-radius:6px; border:none; background:rgba(7,13,24,0.85); color:#7dd3fc; font-size:12px; cursor:pointer; }
.yt-live-badge { position:absolute; top:5px; left:5px; background:#dc2626; color:#fff; font-size:9px; font-weight:800; padding:2px 5px; border-radius:4px; }
.eq-bars { position:absolute; right:6px; bottom:6px; display:flex; flex-direction:column-reverse; align-items:flex-end; gap:2px; height:26px; }
.eq-bar { width:11px; height:3px; border-radius:2px; background:linear-gradient(90deg,#38bdf8,#67e8f9); }

.room-sidebar { width:330px; display:flex; flex-direction:column; border-radius:0; }
@media (max-width:820px) {
  .room-fullscreen { flex-direction:column; height:auto; min-height:calc(100vh - 60px); }
  .room-sidebar { width:100%; height:360px; border-top:1px solid rgba(56,189,248,0.28); }
}

.sidebar-top-tabs { display:flex; justify-content:space-around; padding:10px 8px; border-bottom:1px solid rgba(56,189,248,0.16); }
.st-btn { background:none; border:none; color:var(--text-muted); padding:7px 10px; border-radius:8px; cursor:pointer; display:flex; align-items:center; justify-content:center; }
.st-btn.active { background:rgba(10,132,255,0.22); color:#7dd3fc; }
.sidebar-room-info { padding:12px 16px; border-bottom:1px solid rgba(56,189,248,0.14); }
.role-pill { font-size:10px; padding:1px 7px; border-radius:999px; background:rgba(10,132,255,0.24); color:#7dd3fc; border:1px solid rgba(56,189,248,0.5); margin-left:6px; }

.friend-active-strip,.social-dm-strip { display:flex; gap:8px; overflow-x:auto; padding:8px 10px; border-bottom:1px solid rgba(56,189,248,0.18); background:rgba(7,13,24,0.45); }
.friend-chip-btn { display:inline-flex; align-items:center; gap:6px; padding:4px 10px 4px 5px; border-radius:999px; border:1px solid rgba(56,189,248,0.4); background:rgba(15,25,42,0.85); color:#e2e8f0; font-size:11.5px; cursor:pointer; white-space:nowrap; }
.friend-chip-btn.active { border-color:#38bdf8; box-shadow:0 0 12px rgba(56,189,248,0.65); }
.friend-chip-btn img { width:22px; height:22px; border-radius:50%; object-fit:cover; }
.social-dm-avatar-btn { position:relative; width:36px; height:36px; border-radius:50%; border:2px solid rgba(56,189,248,0.4); padding:0; background:transparent; cursor:pointer; flex-shrink:0; }
.social-dm-avatar-btn.active { border-color:#38bdf8; box-shadow:0 0 12px rgba(56,189,248,0.75); }
.social-dm-avatar-btn img { width:100%; height:100%; border-radius:50%; object-fit:cover; }

.apps-scroll-wrap { flex:1; overflow-y:auto; }
.drawer-section-title { font-size:12px; font-weight:700; color:#94a3b8; margin:12px 0 8px; text-transform:uppercase; }
.apps-grid { display:grid; grid-template-columns:repeat(2,1fr); gap:10px; }
.app-tile { background:rgba(15,25,42,0.75); border:1px solid rgba(56,189,248,0.22); border-radius:14px; padding:14px 10px; color:#e2e8f0; cursor:pointer; display:flex; flex-direction:column; align-items:center; gap:8px; font-size:12px; font-weight:600; }
.app-tile.active { border-color:#38bdf8; background:rgba(10,132,255,0.25); }
.app-icon { width:38px; height:38px; border-radius:11px; display:flex; align-items:center; justify-content:center; color:#fff; font-weight:800; }
.yt-icon { background:#dc2626; } .sc-icon { background:#0284c7; } .tl-icon { background:rgba(30,41,59,0.95); border:1px solid rgba(148,163,184,0.35); }
.mod-row { display:flex; justify-content:space-between; align-items:center; gap:6px; padding:8px 10px; border-radius:10px; background:rgba(15,25,42,0.78); border:1px solid rgba(56,189,248,0.18); font-size:12px; }
.mod-row select,.mod-row button { background:#070d18; color:#e2e8f0; border:1px solid rgba(56,189,248,0.35); border-radius:6px; padding:4px 6px; font-size:11px; cursor:pointer; }

.chat-messages { flex:1; padding:14px; display:flex; flex-direction:column; gap:8px; overflow-y:auto; }
.chat-msg { padding:8px 12px; border-radius:10px; font-size:13px; background:rgba(10,132,255,0.14); border:1px solid rgba(56,189,248,0.34); box-shadow:0 0 12px rgba(56,189,248,0.18); line-height:1.4; }
.chat-msg.system { color:var(--text-muted); font-style:italic; background:none; border:none; box-shadow:none; text-align:center; font-size:12px; }
.chat-form { display:flex; gap:8px; padding:8px 12px 12px; }
.chat-form input { flex:1; background:rgba(7,13,24,0.78); border:1px solid rgba(56,189,248,0.22); border-radius:10px; padding:9px 12px; color:#fff; outline:none; }
.btn-send { background:var(--blue-primary); color:#fff; border:none; border-radius:10px; padding:0 13px; cursor:pointer; }

.floating-fab-group { position:fixed; right:24px; bottom:24px; display:flex; flex-direction:column; gap:14px; z-index:95; }
.fab-wrap { position:relative; display:flex; align-items:center; justify-content:flex-end; }
.fab-btn { width:58px; height:58px; border-radius:50%; border:2px solid #7dd3fc; background:linear-gradient(135deg,#0a84ff,#0284c7); color:#fff; cursor:pointer; display:flex; align-items:center; justify-content:center; box-shadow:0 0 18px rgba(56,189,248,0.72),0 10px 28px rgba(0,0,0,0.45); transition:transform .18s,box-shadow .18s; }
.fab-btn:hover { transform:scale(1.07); box-shadow:0 0 26px rgba(56,189,248,0.95); }
.fab-tooltip { position:absolute; right:68px; background:#0b1220; color:#fff; font-size:12px; font-weight:600; padding:6px 12px; border-radius:8px; white-space:nowrap; opacity:0; pointer-events:none; transition:.18s; }
.fab-wrap:hover .fab-tooltip { opacity:1; }

.social-panel { display:none; position:fixed; right:96px; bottom:24px; width:332px; height:435px; border-radius:16px; z-index:96; flex-direction:column; overflow:hidden; }
.social-panel.open { display:flex; }
.social-header { display:flex; justify-content:space-between; align-items:center; padding:10px 14px; border-bottom:1px solid rgba(56,189,248,0.16); }
.social-tabs { display:flex; gap:8px; }
.social-tab { position:relative; background:none; border:none; color:var(--text-muted); padding:6px 10px; border-radius:8px; cursor:pointer; display:flex; align-items:center; }
.social-tab.active { background:rgba(10,132,255,0.24); color:#7dd3fc; }
.tab-unread-dot { position:absolute; top:3px; right:4px; width:8px; height:8px; border-radius:50%; background:#ef4444; box-shadow:0 0 8px #ef4444; }
.social-filter-row { display:flex; justify-content:space-between; gap:4px; padding:9px 10px; border-bottom:1px solid rgba(56,189,248,0.16); font-size:11.5px; }
.sf-opt { display:inline-flex; align-items:center; gap:4px; cursor:pointer; color:#e2e8f0; }
.social-search-row { display:flex; gap:6px; padding:8px 10px; }
.social-search-row input { flex:1; background:rgba(7,13,24,0.72); border:1px solid rgba(56,189,248,0.25); border-radius:8px; padding:6px 9px; color:#fff; font-size:12px; outline:none; }
.btn-followers-pill { background:rgba(10,132,255,0.2); color:#7dd3fc; border:1px solid rgba(56,189,248,0.45); border-radius:8px; padding:0 9px; font-size:11px; font-weight:600; cursor:pointer; white-space:nowrap; }
.btn-followers-pill.active { background:#0a84ff; color:#fff; }
.social-list,.social-chat-messages { flex:1; padding:10px; overflow-y:auto; display:flex; flex-direction:column; gap:8px; }
.social-item { display:flex; justify-content:space-between; align-items:center; padding:8px 10px; border-radius:10px; background:rgba(15,25,42,0.78); border:1px solid rgba(56,189,248,0.14); }
.social-item-left { display:flex; align-items:center; gap:10px; cursor:pointer; min-width:0; }
.social-item-left .social-item-name { font-size:12.5px; font-weight:600; white-space:nowrap; overflow:hidden; text-overflow:ellipsis; }
.avatar-status-wrap { position:relative; display:inline-flex; flex-shrink:0; }
.avatar-status-wrap img { width:36px; height:36px; border-radius:50%; object-fit:cover; }
.online-dot { position:absolute; right:-1px; bottom:-1px; width:10px; height:10px; border-radius:50%; background:#22c55e; border:2px solid #0f172a; box-shadow:0 0 8px #22c55e; }
.row-unread-dot { width:9px; height:9px; border-radius:50%; background:#ef4444; box-shadow:0 0 8px #ef4444; flex-shrink:0; }
.btn-jump-room { background:rgba(10,132,255,0.22); color:#38bdf8; border:1px solid rgba(56,189,248,0.55); border-radius:8px; width:30px; height:28px; font-size:13px; cursor:pointer; display:inline-flex; align-items:center; justify-content:center; }
.btn-jump-room.blocked { color:#fca5a5; border-color:#ef4444; background:rgba(239,68,68,0.22); box-shadow:0 0 10px rgba(239,68,68,0.45); cursor:not-allowed; }
.btn-heart-break { background:none; border:none; color:#ef4444; font-size:15px; cursor:pointer; padding:2px 5px; }
.dm-retention-note { text-align:center; font-size:10.5px; color:#94a3b8; padding:5px 8px; border-bottom:1px solid rgba(56,189,248,0.12); }
.social-chat-form { display:flex; gap:6px; padding:10px; border-top:1px solid rgba(56,189,248,0.16); }
.social-chat-form input { flex:1; background:rgba(7,13,24,0.75); border:1px solid rgba(56,189,248,0.22); border-radius:8px; padding:8px 10px; color:#fff; outline:none; }
.dm-banner { display:flex; justify-content:space-between; align-items:center; padding:6px 12px; font-size:12px; background:rgba(10,132,255,0.18); color:#7dd3fc; }
.dm-banner button { background:rgba(10,132,255,0.28); color:#fff; border:none; border-radius:6px; padding:2px 8px; font-size:11px; cursor:pointer; }
.btn-close-sm { background:none; border:none; color:#94a3b8; font-size:18px; cursor:pointer; }

.room-info-popover,.user-profile-popover { display:none; position:fixed; z-index:220; width:275px; padding:14px; border-radius:16px; background:rgba(13,22,38,0.98); border:1px solid rgba(56,189,248,0.48); font-size:12.5px; }
.room-info-popover.open,.user-profile-popover.open { display:block; }
.rip-header { display:flex; align-items:center; gap:10px; padding-bottom:8px; border-bottom:1px solid rgba(56,189,248,0.18); margin-bottom:8px; }
.rip-avatar { width:46px; height:46px; border-radius:50%; object-fit:cover; }
.rip-row { display:flex; justify-content:space-between; margin-bottom:4px; }
.pop-actions-row { display:flex; gap:8px; margin-top:10px; }
.btn-report-sm { flex:1; background:rgba(239,68,68,0.2); color:#fca5a5; border:1px solid rgba(239,68,68,0.5); border-radius:8px; padding:6px; cursor:pointer; }
.btn-follow-sm { flex:1; background:var(--blue-primary); color:#fff; border:none; border-radius:8px; padding:6px; cursor:pointer; }

.modal-overlay { display:none; position:fixed; inset:0; background:rgba(5,10,18,0.68); backdrop-filter:blur(12px); justify-content:center; align-items:center; z-index:150; }
.modal-overlay.show { display:flex; }
.glass-panel { background:rgba(15,25,42,0.94); border:1px solid rgba(56,189,248,0.28); border-radius:22px; padding:24px; width:90%; max-width:440px; }
.paper-modal { animation:paperUnfold .28s cubic-bezier(.22,1,.36,1); }
@keyframes paperUnfold { from { opacity:0; transform:translateY(-16px) scale(.96); } to { opacity:1; transform:translateY(0) scale(1); } }
.modal label { display:block; margin-top:10px; margin-bottom:5px; font-size:13px; color:var(--text-muted); }
.modal input,.modal select { width:100%; padding:10px 12px; border-radius:12px; border:1px solid rgba(56,189,248,0.22); background:rgba(7,13,24,0.8); color:#fff; }
.modal-actions { display:flex; justify-content:flex-end; gap:10px; margin-top:18px; }
.plan-grid,.gateway-actions { display:grid; grid-template-columns:repeat(2,1fr); gap:10px; margin-top:12px; }
.plan-card { background:rgba(15,25,42,0.75); border:1px solid rgba(56,189,248,0.25); border-radius:12px; padding:10px; color:#fff; cursor:pointer; display:flex; flex-direction:column; }
.plan-card.active { border-color:var(--gold-bright); background:rgba(250,204,21,0.18); }
.btn-razorpay { background:#2563eb; color:#fff; border:none; border-radius:10px; padding:10px; font-weight:700; cursor:pointer; }
.btn-paypal { background:#facc15; color:#090e1a; border:none; border-radius:10px; padding:10px; font-weight:700; cursor:pointer; }
.payment-status-box { margin-top:12px; padding:10px; border-radius:10px; background:rgba(7,13,24,0.8); font-size:12px; color:#fef08a; }

.conn-pill { display:inline-flex; align-items:center; gap:6px; padding:5px 12px; border-radius:999px; background:rgba(15,25,42,0.62); border:1px solid rgba(56,189,248,0.22); font-size:11.5px; font-weight:600; color:#fbbf24; white-space:nowrap; }
.conn-dot { width:8px; height:8px; border-radius:50%; background:#fbbf24; box-shadow:0 0 8px currentColor; flex-shrink:0; }
.conn-pill.online { color:#34d399; border-color:rgba(52,211,153,0.45); }
.conn-pill.online .conn-dot { background:#10b981; }
.conn-pill.offline { color:#f87171; border-color:rgba(248,113,113,0.45); }
.conn-pill.offline .conn-dot { background:#ef4444; animation:connPulse 1.2s ease-in-out infinite; }
@keyframes connPulse { 0%,100% { opacity:1; } 50% { opacity:.35; } }

.search-clear { display:none; align-items:center; background:none; border:none; border-left:1px solid rgba(56,189,248,0.25); color:#94a3b8; padding:0 12px; height:44px; font-size:14px; cursor:pointer; flex-shrink:0; }
.search-clear:hover { color:#ff6b6b; }
.search-result-info { display:flex; justify-content:space-between; align-items:center; gap:10px; padding:0 2px 12px; font-size:12.5px; color:#94a3b8; }
.search-result-info .sri-text { white-space:nowrap; overflow:hidden; text-overflow:ellipsis; }
.btn-reset-filters { background:none; border:1px solid rgba(56,189,248,0.35); color:#7dd3fc; font-size:11.5px; font-weight:700; padding:4px 10px; border-radius:8px; cursor:pointer; white-space:nowrap; flex-shrink:0; }
.btn-reset-filters:hover { background:rgba(10,132,255,0.2); }
.no-rooms-box { grid-column:1/-1; text-align:center; padding:34px 20px; color:#94a3b8; font-size:14px; display:flex; flex-direction:column; gap:14px; align-items:center; }

.social-signedout { flex:1; display:flex; flex-direction:column; align-items:center; justify-content:center; gap:16px; padding:26px 22px; text-align:center; color:#cbd5e1; font-size:13px; line-height:1.65; }
.social-item-text { display:flex; flex-direction:column; min-width:0; }
.social-item-left .social-item-sub { font-size:10.5px; font-weight:500; color:#94a3b8; white-space:nowrap; overflow:hidden; text-overflow:ellipsis; max-width:135px; }
.btn-follow-back { background:rgba(34,197,94,0.14); color:#4ade80; border:1px solid rgba(74,222,128,0.5); border-radius:8px; padding:4px 10px; font-size:11px; font-weight:700; cursor:pointer; white-space:nowrap; }
.btn-follow-back:hover { background:#16a34a; color:#fff; }
.btn-heart-break.confirm { color:#fca5a5; font-size:11px; font-weight:700; letter-spacing:.2px; }
.with-you-tag { font-size:10.5px; color:#34d399; font-weight:700; white-space:nowrap; }

.yt-results-list { flex:1; overflow-y:auto; display:flex; flex-direction:column; gap:8px; }
.yt-item { display:flex; gap:8px; padding:6px; border-radius:10px; background:rgba(15,25,42,0.75); border:1px solid rgba(56,189,248,0.16); cursor:pointer; text-align:left; transition:.16s; }
.yt-item:hover { border-color:#f87171; background:rgba(220,38,38,0.14); }
.yt-item img { width:78px; height:48px; border-radius:6px; object-fit:cover; flex-shrink:0; }
.yt-item-title { font-size:11.5px; font-weight:600; color:#f8fafc; display:-webkit-box; -webkit-line-clamp:2; -webkit-box-orient:vertical; overflow:hidden; word-break:break-word; }

@media (max-width:768px) { .search-result-info { flex-wrap:wrap; } .search-box input { min-width:120px; } }
```[cite: 30, 33]

### 4. `public/script.js`
```javascript
const TAB_ID = "vh_" + Date.now() + "_" + Math.random().toString(36).slice(2);
try { localStorage.setItem("vh_active_tab", TAB_ID); } catch (e) {}

const RAZORPAY_PUBLIC_KEY_ID = /* >>> RAZORPAY_KEY_ID_START <<< */ "rzp_test_REPLACE_HERE" /* >>> RAZORPAY_KEY_ID_END <<< */;
const PAYPAL_PUBLIC_CLIENT_ID = /* >>> PAYPAL_CLIENT_ID_START <<< */ "sb_REPLACE_PAYPAL_CLIENT_ID_HERE" /* >>> PAYPAL_CLIENT_ID_END <<< */;

const ALL_LANGUAGES = [
  "English", "Hindi", "Indonesian", "Bengali", "Vietnamese", "Arabic", "Urdu",
  "Telugu", "Chinese", "Tamil", "French", "Japanese", "Spanish", "Nepali",
  "Uzbek", "Turkish", "German", "Russian", "Kannada", "Filipino", "Punjabi",
  "Chhattisgarhi", "Marathi", "Sundanese", "Cebuano", "Zulu", "Akan Twi",
  "Persian", "Pashto", "Bhojpuri", "Afrikaans", "Kazakh", "Norwegian",
  "Malayalam", "Italian", "Luo", "Latin", "Swedish", "Kurdish", "Gujarati",
  "Danish", "Maltese", "Bulgarian", "Belarusian"
];
const avatarColors = ["#e11d48","#0d9488","#9333ea","#d97706","#2563eb","#059669"];

let rooms = [
  { id: 1, isPermanent: true, locked: false, owner: "VoiceHub Admin", ownerUid: "admin", ownerImg: "https://i.pravatar.cc/120?img=12", createdAt: Date.now(), language: "Tamil", level: "Any Level", topic: "Live Tamil Voice Practice", maxUsers: 0, members: [], kickedUids: [], roles: {} },
  { id: 2, isPermanent: true, locked: false, owner: "VoiceHub Admin", ownerUid: "admin", ownerImg: "https://i.pravatar.cc/120?img=11", createdAt: Date.now(), language: "English", level: "Any Level", topic: "Live English Voice Practice", maxUsers: 0, members: [], kickedUids: [], roles: {} },
  { id: 3, isPermanent: true, locked: false, owner: "VoiceHub Admin", ownerUid: "admin", ownerImg: "https://i.pravatar.cc/120?img=33", createdAt: Date.now(), language: "Hindi", level: "Any Level", topic: "Live Hindi Voice Practice", maxUsers: 0, members: [], kickedUids: [], roles: {} }
];

let sessionRecentRoomIds = [];
try {
  const saved = JSON.parse(sessionStorage.getItem("vh_session_recent") || "[]");
  if (Array.isArray(saved)) sessionRecentRoomIds = saved.map(String);
} catch (e) {}

let isLangExpanded = false, selectedLang = "All", searchChips = [], searchQuery = "", searchScope = "all", showFullRooms = true, selectedPlan = "supporter";
let editingRoomId = null;
let magicMicEnabled = false, magicCamEnabled = false, ipShieldEnabled = true;
let activeDmPeer = null, roomDmPeer = null, showingFollowersMode = false;

let currentUser = { uid: null, name: "Guest", email: "", initials: "GU", img: "https://i.pravatar.cc/120?img=11" };
let myFollowing = [], myFollowers = [], allUsersCache = [], onlineUsersMap = {}, socialFilter = "all", socialSearch = "", friendsChatMsgs = [];
let lastReadDmAt = 0, unsubscribeFriendsChat = null, unsubscribeUsersPresence = null;

let currentRoomId = null, activeSpotlightKey = null, myYtVideo = null;
let localStream = null, localVideoStream = null, screenStream = null;
let isMicOn = true, isCamOn = false, isScreenSharing = false;
let audioCtx = null, analyser = null, meterAnim = null;
const peerConnections = {}, remoteVideoStreams = {};
let ytSearchResults = [];
const $ = (id) => document.getElementById(id);

function escapeHtml(v) {
  return String(v ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
}
function setConnStatus(state) {
  const pill = $("conn-status"); if (!pill) return;
  pill.classList.remove("online", "offline");
  const t = $("connStatusText");
  if (state === "online") { pill.classList.add("online"); if (t) t.textContent = "Online"; }
  else if (state === "offline") { pill.classList.add("offline"); if (t) t.textContent = "Reconnecting…"; }
  else if (t) t.textContent = "Connecting…";
}

let auth = null, db = null, provider = null, socket = null;
try {
  if (typeof firebase !== "undefined") {
    auth = firebase.auth();
    provider = new firebase.auth.GoogleAuthProvider();
    db = firebase.firestore();
  }
} catch (e) {}

try {
  if (typeof io !== "undefined") {
    socket = io({ reconnection: true, reconnectionDelay: 2000, reconnectionDelayMax: 8000 });
  }
} catch (e) {}

window.addEventListener("storage", (e) => {
  if (e.key === "vh_active_tab" && e.newValue && e.newValue !== TAB_ID) {
    socket?.disconnect();
    alert("VoiceHub is active in another tab.");
  }
});

function pushSessionRecentRoom(id) {
  const key = String(id);
  sessionRecentRoomIds = [key, ...sessionRecentRoomIds.filter(x => x !== key)].slice(0, 8);
  try { sessionStorage.setItem("vh_session_recent", JSON.stringify(sessionRecentRoomIds)); } catch (e) {}
}
function findUserRoom(uid) {
  return rooms.find(r => Array.isArray(r.members) && r.members.some(m => m.uid === uid));
}
function jumpToFriendRoom(uid) {
  const room = findUserRoom(uid);
  if (!room) { alert("This user is not inside an active room right now."); return; }
  const isUnlimited = !room.maxUsers || Number(room.maxUsers) === 0;
  const isFull = !isUnlimited && room.members.length >= Number(room.maxUsers);
  const isMine = currentUser.uid && room.ownerUid === currentUser.uid;
  if (room.locked && !isMine) { alert("Room locked."); return; }
  if (isFull) { alert("Group is full."); return; }
  $("socialPanel")?.classList.remove("open");
  joinRoom(room.id);
}

const DOCS = {
  app: ["VoiceHub App", "Install from browser menu (Add to Home Screen)."],
  privacy: ["Privacy Policy", "Recent rooms stay only in your active tab session; no history is stored."],
  contact: ["Contact Us", "Support: support@voicehub.local"],
  about: ["About Us", "Language practice rooms for India & global users."],
  community: ["Community", "Be respectful; use Mod/Block/Kick tools when needed."]
};
function openDocModal(k) {
  const [t, b] = DOCS[k] || DOCS.about;
  $("docModalTitle").textContent = t;
  $("docModalBody").innerHTML = `<p>${b}</p>`;
  $("docModal").classList.add("show");
}
function closeDocModal() { $("docModal").classList.remove("show"); }

async function requestSelfBan7Days() {
  if (!currentUser.uid || !db) { alert("Sign in first."); return; }
  await db.collection("users").doc(currentUser.uid).set({ selfBanUntil: Date.now() + 7 * 24 * 60 * 60 * 1000, selfBanEmail: currentUser.email }, { merge: true });
  alert(`7-day self-ban request recorded for ${currentUser.email}.`);
}

function syncMicUi() {
  const btn = $("micBtn");
  btn?.classList.toggle("active", isMicOn);
  btn?.classList.toggle("muted-black", !isMicOn);
  localStream?.getAudioTracks().forEach(t => { t.enabled = isMicOn; });
}
async function toggleMic() {
  if (!localStream) {
    try {
      localStream = await navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: true, noiseSuppression: true, autoGainControl: magicMicEnabled } });
      startVolumeMeter(localStream);
      Object.values(peerConnections).forEach(pc => localStream.getTracks().forEach(t => pc.addTrack(t, localStream)));
      isMicOn = true;
    } catch (e) {
      isMicOn = false;
    }
    syncMicUi();
    return;
  }
  isMicOn = !isMicOn;
  syncMicUi();
}
function promptMediaPermission(kind) {
  const bar = $("inlinePermBar"), txt = $("inlinePermText"), btn = $("inlinePermAllowBtn");
  txt.textContent = kind === "camera" ? "Allow Camera?" : "Allow Screen Share?";
  bar.style.display = "flex";
  btn.onclick = async () => { hidePermBar(); if (kind === "camera") await toggleCamera(); else await toggleScreenShare(); };
}
function hidePermBar() { $("inlinePermBar").style.display = "none"; }
async function toggleCamera() {
  if (!isCamOn) {
    localVideoStream = await navigator.mediaDevices.getUserMedia({ video: true });
    isCamOn = true; $("camBtn").classList.add("active");
    showVideoInSpotlight(localVideoStream, `${currentUser.name} (Camera)`, true);
    Object.values(peerConnections).forEach(pc => pc.addTrack(localVideoStream.getVideoTracks()[0], localVideoStream));
    await renegotiatePeers();
  } else { stopCamera(); resetSpotlightHint(); }
}
function stopCamera() { localVideoStream?.getTracks().forEach(t => t.stop()); localVideoStream = null; isCamOn = false; $("camBtn")?.classList.remove("active"); }
async function toggleScreenShare() {
  if (!isScreenSharing) {
    screenStream = await navigator.mediaDevices.getDisplayMedia({ video: true, audio: true });
    isScreenSharing = true; $("shareBtn").classList.add("active");
    showVideoInSpotlight(screenStream, `${currentUser.name} (Screen)`, true);
    screenStream.getTracks().forEach(t => { Object.values(peerConnections).forEach(pc => pc.addTrack(t, screenStream)); t.onended = () => stopScreenShare(); });
    await renegotiatePeers();
  } else { stopScreenShare(); resetSpotlightHint(); }
}
function stopScreenShare() { screenStream?.getTracks().forEach(t => t.stop()); screenStream = null; isScreenSharing = false; $("shareBtn")?.classList.remove("active"); }

function openEditGroupModal(id) {
  const r = rooms.find(x => String(x.id) === String(id)); if (!r) return;
  editingRoomId = r.id; $("createModalTitle").textContent = "Edit Group"; $("saveRoomBtn").textContent = "Save Changes";
  $("roomTopic").value = r.topic; $("roomLang").value = r.language; $("roomLevel").value = r.level; $("roomMax").value = String(r.maxUsers || 0);
  $("roomLockedCheck").checked = Boolean(r.locked); $("createModal").classList.add("show");
}

function renderSearchChips() {
  const el = $("searchChips"); if (!el) return;
  el.innerHTML = searchChips.map((c, i) => `<span class="search-chip">${escapeHtml(c)}<button type="button" onclick="removeChip(${i})">×</button></span>`).join("");
}
function addChip(v) {
  const t = (v || "").trim(); if (!t) return;
  if (!searchChips.includes(t)) searchChips.push(t);
  if ($("searchInput")) $("searchInput").value = "";
  searchQuery = "";
  toggleSearchClear();
  renderSearchChips(); buildLanguageUI(); renderRooms();
}
function removeChip(i) { searchChips.splice(i, 1); renderSearchChips(); buildLanguageUI(); renderRooms(); }

function openMemberProfilePopover(e, m) {
  e.stopPropagation();
  const pop = $("userProfilePopover"), isF = myFollowing.some(f => f.uid === m.uid);
  pop.innerHTML = `
    <div class="rip-header"><img src="${escapeHtml(m.img)}" class="rip-avatar" onerror="this.src='https://i.pravatar.cc/120?img=11'"/><div><strong>${escapeHtml(m.name)}</strong><div style="font-size:11px;color:#7dd3fc;">ID: ${escapeHtml((m.uid || "GUEST").slice(0, 10))}</div></div></div>
    <div class="rip-row"><span>Followers:</span><strong>${m.followersCount ?? 0}</strong></div>
    <div class="rip-row"><span>Friends:</span><strong>${m.friendsCount ?? 0}</strong></div>
    <div class="rip-row"><span>Following:</span><strong>${m.followingCount ?? 0}</strong></div>
    <div class="pop-actions-row"><button type="button" class="btn-report-sm" id="popReportBtn">Report</button><button type="button" class="btn-follow-sm" id="popFBtn">${isF ? "Following" : "+ Follow"}</button></div>`;
  pop.style.visibility = "hidden"; pop.classList.add("open");
  const pr = pop.getBoundingClientRect(); pop.style.visibility = "visible";
  const rect = e.currentTarget.getBoundingClientRect();
  let top = rect.bottom + 8, left = Math.max(12, Math.min(window.innerWidth - pr.width - 12, rect.left));
  if (top + pr.height > window.innerHeight - 12) top = Math.max(12, rect.top - pr.height - 10);
  pop.style.top = `${top}px`; pop.style.left = `${left}px`;
  $("popReportBtn").onclick = () => { popClose(); alert(`Reported ${m.name}.`); };
  $("popFBtn").onclick = async () => { await followUser(m); $("popFBtn").textContent = "Following"; };
}
function popClose() { $("userProfilePopover")?.classList.remove("open"); }
function openRoomPopover(e, id) {
  e.stopPropagation();
  const r = rooms.find(x => String(x.id) === String(id)); if (!r) return;
  const pop = $("roomInfoPopover");
  pop.innerHTML = `<div class="rip-header"><img src="${escapeHtml(r.ownerImg)}" class="rip-avatar" onerror="this.src='https://i.pravatar.cc/120?img=11'"/><div><strong>${escapeHtml(r.owner)}</strong><div style="font-size:11px;color:#7dd3fc;">Owner</div></div></div><div class="rip-row"><span>Language:</span><strong>${escapeHtml(r.language)}</strong></div><div class="rip-row"><span>Level:</span><strong>${escapeHtml(r.level)}</strong></div><div class="rip-row"><span>Capacity:</span><strong>${r.maxUsers || "Unlimited"}</strong></div><div class="rip-row"><span>Status:</span><strong>${r.locked ? "Locked" : "Open"}</strong></div>`;
  pop.style.visibility = "hidden"; pop.classList.add("open");
  const pr = pop.getBoundingClientRect(); pop.style.visibility = "visible";
  const rect = e.currentTarget.getBoundingClientRect();
  let top = rect.bottom + 8, left = Math.max(12, Math.min(window.innerWidth - pr.width - 12, rect.right - pr.width));
  if (top + pr.height > window.innerHeight - 12) top = Math.max(12, rect.top - pr.height - 10);
  pop.style.top = `${top}px`; pop.style.left = `${left}px`;
}
function openActiveRoomPopover(e) { if (currentRoomId) openRoomPopover(e, currentRoomId); }

function closeRoomAppSubpanel() { $("appSubpanel").style.display = "none"; $("ytSearchContainer").style.display = "none"; $("appsGridMenu").style.display = "block"; }
function openYoutubeSearch() { $("appsGridMenu").style.display = "none"; $("appSubpanel").style.display = "none"; $("ytSearchContainer").style.display = "flex"; }
function playYoutubeAsStream(v) { myYtVideo = v; $("stopYtBtn").style.display = "flex"; showYoutubeInSpotlight(v, currentUser.name); socket?.emit("yt-stream-update", { roomId: currentRoomId, video: v }); }
function stopMyYoutubeStream() { myYtVideo = null; $("stopYtBtn").style.display = "none"; resetSpotlightHint(); socket?.emit("yt-stream-update", { roomId: currentRoomId, video: null }); }
function showYoutubeInSpotlight(v, name) { $("spotlightArea").innerHTML = `<iframe id="yt-iframe" class="spotlight-yt-frame" src="https://www.youtube-nocookie.com/embed/${encodeURIComponent(v.videoId)}?enablejsapi=1&autoplay=1" allowfullscreen></iframe><div style="font-size:13px;color:#f87171;">${escapeHtml(name)}: ${escapeHtml(v.title || "YouTube")}</div>`; }

function openModerationTab(mode) {
  $("appsGridMenu").style.display = "none"; $("appSubpanel").style.display = "flex";
  const r = rooms.find(x => String(x.id) === String(currentRoomId)), members = r?.members || [];
  $("appSubpanelTitle").textContent = mode === "mod" ? "Mod List" : mode === "block" ? "Block List" : "Kick List";
  if (mode === "mod") {
    $("appSubpanelBody").innerHTML = members.map(m => {
      const cur = (m.uid && r?.roles?.[m.uid]) || (m.uid === r?.ownerUid ? "Owner" : "Guest");
      return `<div class="mod-row"><span>${escapeHtml(m.name)}</span><select onchange="socket?.emit('moderate-room',{roomId:'${r.id}',action:'role',targetUid:'${m.uid || ""}',role:this.value})"><option ${cur === "Owner" ? "selected" : ""}>Owner</option><option ${cur === "Co-Owner" ? "selected" : ""}>Co-Owner</option><option ${cur === "Guest" ? "selected" : ""}>Guest</option></select></div>`;
    }).join("") || `<div class="chat-msg system">No members.</div>`;
  } else if (mode === "block") {
    $("appSubpanelBody").innerHTML = `<div class="chat-msg system">Use Report inside profile card to flag users.</div>`;
  } else {
    $("appSubpanelBody").innerHTML = members.map(m => `<div class="mod-row"><span>${escapeHtml(m.name)}</span><button type="button" onclick="socket?.emit('moderate-room',{roomId:'${r.id}',action:'kick',targetUid:'${m.uid || ""}',targetSocketId:'${m.socketId}'})">Kick</button></div>`).join("") || `<div class="chat-msg system">No members.</div>`;
  }
}
async function toggleMagicMic() { magicMicEnabled = !magicMicEnabled; $("magicMicTile")?.classList.toggle("active", magicMicEnabled); $("magicMicLabel").textContent = magicMicEnabled ? "Krisp ON" : "Krisp Mic"; }
function toggleMagicCamera() { magicCamEnabled = !magicCamEnabled; $("magicCamTile")?.classList.toggle("active", magicCamEnabled); if ($("spotlightLiveVideo")) $("spotlightLiveVideo").style.filter = magicCamEnabled ? "contrast(1.12) saturate(1.2)" : "none"; }
function toggleIpShield() { ipShieldEnabled = !ipShieldEnabled; $("ipShieldTile")?.classList.toggle("active", ipShieldEnabled); }

function isUserOnline(uid) { const t = onlineUsersMap[uid]; return typeof t === "number" && (Date.now() - t) < 120000; }
function getMutualFriends() { return myFollowing.filter(f => myFollowers.includes(f.uid)); }
function updateProfileStats() { $("pdFollowers").textContent = myFollowers.length; $("pdFriends").textContent = getMutualFriends().length; $("pdFollowing").textContent = myFollowing.length; }
function toggleFollowersMode() { showingFollowersMode = !showingFollowersMode; document.querySelector(".btn-followers-pill")?.classList.toggle("active", showingFollowersMode); renderSocialList(); }

function updateSocialUnreadDot() {
  if (!currentUser.uid) { if ($("socialUnreadDot")) $("socialUnreadDot").style.display = "none"; return; }
  const hasUnread = friendsChatMsgs.some(m => m.uid !== currentUser.uid && (!m.toUid || m.toUid === currentUser.uid) && (m.createdAt?.toMillis ? m.createdAt.toMillis() : 0) > lastReadDmAt);
  if ($("socialUnreadDot")) $("socialUnreadDot").style.display = hasUnread ? "block" : "none";
}

function renderSocialList() {
  const el = $("socialListContainer"); if (!el) return;
  const signedOut = $("socialSignedOut"), signedIn = $("socialSignedIn");
  if (!currentUser.uid) {
    if (signedOut) signedOut.style.display = "flex";
    if (signedIn) signedIn.style.display = "none";
    el.innerHTML = "";
    return;
  }
  if (signedOut) signedOut.style.display = "none";
  if (signedIn) signedIn.style.display = "flex";
  const mutual = getMutualFriends();
  let list = showingFollowersMode
    ? allUsersCache.filter(u => myFollowers.includes(u.uid))
    : socialFilter === "friends" ? mutual : socialFilter === "following" ? myFollowing.filter(f => !myFollowers.includes(f.uid)) : myFollowing;
  if (socialSearch) list = list.filter(u => (u.name || "").toLowerCase().includes(socialSearch));
  if (!list.length) {
    const hints = {
      friends: "No friends yet. Friends = two people following each other.",
      following: "No users here yet. Open a room and follow people.",
      followers: "No followers yet. They appear when people follow you."
    };
    el.innerHTML = `<div class="chat-msg system">${showingFollowersMode ? hints.followers : hints[socialFilter] || "No users here yet."}</div>`;
    return;
  }
  el.innerHTML = list.map(f => {
    const uRoom = findUserRoom(f.uid);
    const isFull = uRoom && uRoom.maxUsers > 0 && uRoom.members.length >= uRoom.maxUsers;
    const isLocked = uRoom && uRoom.locked && uRoom.ownerUid !== currentUser.uid;
    const inMyRoom = uRoom && currentRoomId && String(uRoom.id) === String(currentRoomId);
    const online = isUserOnline(f.uid);
    const sub = uRoom ? `In: ${escapeHtml(uRoom.topic)}` : (online ? "Online" : "Offline");
    const hasUnread = friendsChatMsgs.some(m => m.uid === f.uid && (m.createdAt?.toMillis ? m.createdAt.toMillis() : 0) > lastReadDmAt);
    const followBack = showingFollowersMode && !myFollowing.some(x => x.uid === f.uid);
    return `
      <div class="social-item">
        <div class="social-item-left" data-open-dm="${escapeHtml(f.uid)}" data-open-name="${escapeHtml(f.name || "")}">
          <div class="avatar-status-wrap"><img src="${escapeHtml(f.img || 'https://i.pravatar.cc/100?img=11')}" onerror="this.src='https://i.pravatar.cc/100?img=11'"/>${online ? `<span class="online-dot" title="Online now"></span>` : ""}</div>
          <div class="social-item-text"><span class="social-item-name">${escapeHtml(f.name || f.uid)}</span><span class="social-item-sub">${sub}</span></div>
          ${hasUnread ? `<span class="row-unread-dot"></span>` : ""}
        </div>
        <div style="display:flex;align-items:center;gap:6px;">
          ${followBack ? `<button type="button" class="btn-follow-back" data-follow-back="${escapeHtml(f.uid)}">Follow back</button>` : ""}
          ${uRoom && !inMyRoom ? `<button type="button" class="btn-jump-room ${isFull || isLocked ? "blocked" : ""}" title="${isLocked ? "Room locked" : isFull ? "Group full" : `Join ${escapeHtml(uRoom.topic)}`}" data-jump-room="${escapeHtml(f.uid)}">📞</button>` : ""}
          ${inMyRoom ? `<span class="with-you-tag">With you</span>` : ""}
          ${!showingFollowersMode ? `<button type="button" class="btn-heart-break" title="Unfollow" data-unfollow="${escapeHtml(f.uid)}">💔</button>` : ""}
        </div>
      </div>`;
  }).join("");
}

function openFriendDm(uid, name) {
  activeDmPeer = { uid, name }; lastReadDmAt = Date.now(); updateSocialUnreadDot();
  document.querySelectorAll(".social-tab").forEach(t => t.classList.toggle("active", t.dataset.tab === "chat"));
  $("socialPeopleView").style.display = "none"; $("socialChatView").style.display = "flex"; renderSocialChat();
}
function renderRoomFriends() {
  const mutual = getMutualFriends(), strip = $("roomFriendActiveStrip"), list = $("roomFriendsList");
  if (!currentUser.uid) { if (strip) strip.innerHTML = ""; if (list) list.innerHTML = `<div class="chat-msg system">Sign in with Google to see your friends here.</div>`; return; }
  if (!mutual.length) { if (strip) strip.innerHTML = ""; if (list) list.innerHTML = `<div class="chat-msg system">Mutual follow required for friends.</div>`; return; }
  if (strip) strip.innerHTML = mutual.map(f => `<button type="button" class="friend-chip-btn ${roomDmPeer?.uid === f.uid ? "active" : ""}" data-dm-uid="${escapeHtml(f.uid)}" data-dm-name="${escapeHtml(f.name || "")}"><img src="${escapeHtml(f.img)}"/><span>${escapeHtml(f.name)}</span></button>`).join("");
  if (list) list.innerHTML = mutual.map(f => {
    const uRoom = findUserRoom(f.uid);
    const sub = uRoom ? `In: ${escapeHtml(uRoom.topic)}` : (isUserOnline(f.uid) ? "Online" : "Offline");
    return `<div class="social-item"><div class="social-item-left" data-dm-uid="${escapeHtml(f.uid)}" data-dm-name="${escapeHtml(f.name || "")}"><div class="avatar-status-wrap"><img src="${escapeHtml(f.img)}"/>${isUserOnline(f.uid) ? `<span class="online-dot"></span>` : ""}</div><div class="social-item-text"><span class="social-item-name">${escapeHtml(f.name)}</span><span class="social-item-sub">${sub}</span></div></div></div>`;
  }).join("");
}
function selectRoomDm(uid, name) { roomDmPeer = { uid, name }; $("roomDmBanner").style.display = "flex"; $("roomDmPeerName").textContent = `Chat: ${name}`; $("roomDmForm").style.display = "flex"; renderRoomFriends(); renderRoomDm(); }
function clearRoomDm() { roomDmPeer = null; $("roomDmBanner").style.display = "none"; $("roomDmForm").style.display = "none"; $("roomDmMessages").innerHTML = ""; renderRoomFriends(); }
function renderRoomDm() { if (!roomDmPeer || !currentUser.uid) return; const msgs = friendsChatMsgs.filter(m => (m.uid === currentUser.uid && m.toUid === roomDmPeer.uid) || (m.uid === roomDmPeer.uid && m.toUid === currentUser.uid)); $("roomDmMessages").innerHTML = msgs.map(m => `<div class="chat-msg"><strong>${escapeHtml(m.user)}:</strong> ${escapeHtml(m.text)}</div>`).join("") || `<div class="chat-msg system">Say hi to ${escapeHtml(roomDmPeer.name)}!</div>`; }

function renderSocialDmStrip() {
  const strip = $("socialDmAvatarStrip"); if (!strip) return;
  const mutual = getMutualFriends();
  if (!currentUser.uid || !mutual.length) { strip.style.display = "none"; strip.innerHTML = ""; return; }
  strip.style.display = "flex"; const activeId = activeDmPeer?.uid || mutual[0]?.uid;
  strip.innerHTML = mutual.map(f => `<button type="button" class="social-dm-avatar-btn ${activeId === f.uid ? "active" : ""}" title="${escapeHtml(f.name)}" data-dm-uid="${escapeHtml(f.uid)}" data-dm-name="${escapeHtml(f.name || "")}"><img src="${escapeHtml(f.img)}"/>${isUserOnline(f.uid) ? `<span class="online-dot"></span>` : ""}</button>`).join("");
}
function renderSocialChat() {
  renderSocialDmStrip();
  const mutual = getMutualFriends(), form = $("socialChatForm"), bar = $("socialDmPeerBar"), box = $("socialChatContent");
  if (!currentUser.uid) { form.style.display = "none"; bar.style.display = "none"; box.innerHTML = `<div class="chat-msg system">Sign in with Google to chat with your friends.</div>`; return; }
  if (!mutual.length) { form.style.display = "none"; bar.style.display = "none"; box.innerHTML = `<div class="chat-msg system">Mutual follow required for friends.</div>`; return; }
  form.style.display = "flex"; const peer = activeDmPeer || mutual[0]; bar.style.display = "flex";
  bar.innerHTML = `<span>${escapeHtml(peer.name)}</span><button type="button" onclick="activeDmPeer=null;renderSocialChat();">All</button>`;
  const msgs = friendsChatMsgs.filter(m => (m.uid === currentUser.uid && m.toUid === peer.uid) || (m.uid === peer.uid && m.toUid === currentUser.uid));
  box.innerHTML = msgs.map(m => `<div class="chat-msg"><strong>${escapeHtml(m.user)}:</strong> ${escapeHtml(m.text)}</div>`).join("") || `<div class="chat-msg system">Say "Hi!" to ${escapeHtml(peer.name)} 👋</div>`;
}

async function followUser(m) {
  if (!currentUser.uid || !db || !m.uid || m.uid === currentUser.uid || myFollowing.some(f => f.uid === m.uid)) return;
  myFollowing.push({ uid: m.uid, name: m.name, img: m.img });
  try {
    await db.collection("users").doc(currentUser.uid).set({ following: myFollowing }, { merge: true });
    await db.collection("users").doc(m.uid).set({ followers: firebase.firestore.FieldValue.arrayUnion(currentUser.uid) }, { merge: true });
  } catch (err) { console.error("Follow failed:", err.message); }
  updateProfileStats(); renderSocialList(); renderRoomFriends(); renderSocialChat();
}
async function unfollowUser(uid) {
  if (!currentUser.uid || !db) return;
  myFollowing = myFollowing.filter(f => f.uid !== uid);
  try {
    await db.collection("users").doc(currentUser.uid).set({ following: myFollowing }, { merge: true });
    await db.collection("users").doc(uid).set({ followers: firebase.firestore.FieldValue.arrayRemove(currentUser.uid) }, { merge: true });
  } catch (err) { console.error("Unfollow failed:", err.message); }
  updateProfileStats(); renderSocialList(); renderRoomFriends(); renderSocialChat();
}

function getLanguagePopularity(lang) {
  return rooms.reduce((acc, r) => acc + (r.language === lang ? 1 + (r.members?.length || 0) : 0), 0);
}
function syncExpandToggleUi() {
  $("langBarWrapper")?.classList.toggle("collapsed-mode", !isLangExpanded);
  $("filterTabs")?.classList.toggle("collapsed", !isLangExpanded);
  $("expandChevron")?.classList.toggle("rotated", isLangExpanded);
  $("expandLangsBtn")?.classList.toggle("open", isLangExpanded);
  $("expandLangsBtn")?.setAttribute("aria-expanded", String(isLangExpanded));
  if ($("expandLabel")) $("expandLabel").textContent = isLangExpanded ? "Collapse" : "Expand";
}
function buildLanguageUI() {
  const tabs = $("filterTabs"), sel = $("roomLang");
  if (!tabs || !sel) return;
  tabs.innerHTML = ""; sel.innerHTML = "";
  syncExpandToggleUi();

  const hasSearch = searchChips.length > 0 || (searchQuery || "").trim().length > 0;
  const recentCount = sessionRecentRoomIds.filter(id => rooms.some(r => String(r.id) === id)).length;

  const recentTab = document.createElement("button");
  recentTab.type = "button"; recentTab.className = `tab ${selectedLang === "Recent" ? "active" : ""}`;
  recentTab.textContent = `Recent (${recentCount})`;
  recentTab.onclick = () => selectLanguage("Recent");
  tabs.appendChild(recentTab);

  if (hasSearch) {
    const searchTab = document.createElement("button");
    searchTab.type = "button"; searchTab.className = `tab ${selectedLang === "Search" ? "active" : ""}`;
    searchTab.textContent = `Search (${getFilteredRooms().length})`;
    searchTab.onclick = () => selectLanguage("Search");
    tabs.appendChild(searchTab);
  }

  const allTab = document.createElement("button");
  allTab.type = "button"; allTab.className = `tab ${selectedLang === "All" && !hasSearch ? "active" : ""}`;
  allTab.textContent = `All (${rooms.length})`;
  allTab.onclick = () => { searchChips = []; searchQuery = ""; if ($("searchInput")) $("searchInput").value = ""; toggleSearchClear(); renderSearchChips(); selectLanguage("All"); };
  tabs.appendChild(allTab);

  const sortedLangs = [...ALL_LANGUAGES].sort((a, b) => getLanguagePopularity(b) - getLanguagePopularity(a));
  sortedLangs.forEach(l => {
    const count = rooms.filter(r => r.language === l).length;
    const t = document.createElement("button"); t.type = "button"; t.className = `tab ${selectedLang === l ? "active" : ""}`;
    t.textContent = count > 0 ? `${l} (${count})` : l;
    t.onclick = () => selectLanguage(l); tabs.appendChild(t);
    const o = document.createElement("option"); o.value = l; o.textContent = l; sel.appendChild(o);
  });
}
function selectLanguage(l) { selectedLang = l; buildLanguageUI(); renderRooms(); }

function getFilteredRooms() {
  const terms = [...searchChips, (searchQuery || "").trim()].filter(Boolean).map(x => x.toLowerCase());
  return rooms.filter(r => {
    const full = r.maxUsers > 0 && r.members.length >= r.maxUsers;
    if (!showFullRooms && full) return false;
    if (selectedLang === "Recent") return sessionRecentRoomIds.includes(String(r.id));
    const langMatch = selectedLang === "All" || selectedLang === "Search" || r.language === selectedLang;
    if (!terms.length) return langMatch;
    const hay = searchScope === "group"
      ? `${r.topic} ${r.level}`.toLowerCase()
      : searchScope === "users"
        ? r.members.map(m => m.name).join(" ").toLowerCase()
        : `${r.topic} ${r.language} ${r.level} ${r.owner} ${r.members.map(m => m.name).join(" ")}`.toLowerCase();
    return langMatch && terms.every(t => hay.includes(t));
  });
}
function toggleSearchClear() {
  const input = $("searchInput"), clear = $("searchClearBtn");
  if (clear) clear.style.display = input && input.value ? "flex" : "none";
}
function resetAllSearch() {
  searchChips = []; searchQuery = "";
  if ($("searchInput")) $("searchInput").value = "";
  toggleSearchClear();
  renderSearchChips(); selectLanguage("All");
}
function updateSearchResultInfo(shown, total) {
  const info = $("searchResultInfo"); if (!info) return;
  const terms = [...searchChips, (searchQuery || "").trim()].filter(Boolean);
  const hasFilters = terms.length > 0 || (selectedLang !== "All" && selectedLang !== "Search");
  if (!hasFilters) { info.style.display = "none"; info.innerHTML = ""; return; }
  const bits = [`${shown} of ${total} rooms shown`];
  if (terms.length) bits.push(`search: “${escapeHtml(terms.join(", "))}”`);
  if (selectedLang !== "All" && selectedLang !== "Search") bits.push(`filter: ${escapeHtml(selectedLang)}`);
  info.style.display = "flex";
  info.innerHTML = `<span class="sri-text">${bits.join(" · ")}</span><button type="button" id="resetFiltersBtn" class="btn-reset-filters">Reset filters</button>`;
  $("resetFiltersBtn")?.addEventListener("click", resetAllSearch);
}
function renderRooms() {
  const box = $("roomsContainer"); if (!box) return;
  box.innerHTML = "";
  const list = getFilteredRooms().slice().sort((a, b) => {
    const am = currentUser.uid && a.ownerUid === currentUser.uid ? 1 : 0;
    const bm = currentUser.uid && b.ownerUid === currentUser.uid ? 1 : 0;
    if (am !== bm) return bm - am;
    return (b.createdAt || 0) - (a.createdAt || 0);
  });
  updateSearchResultInfo(list.length, rooms.length);
  if (!list.length) {
    const hasFilters = searchChips.length > 0 || !!(searchQuery || "").trim() || (selectedLang !== "All" && selectedLang !== "Search");
    const wrap = document.createElement("div"); wrap.className = "no-rooms-box";
    wrap.innerHTML = `<p>No rooms found${selectedLang !== "All" && selectedLang !== "Search" && selectedLang !== "Recent" ? ` in ${escapeHtml(selectedLang)}` : ""}.</p>`;
    const btn = document.createElement("button"); btn.type = "button";
    if (hasFilters) { btn.className = "btn-glass"; btn.textContent = "Clear search & filters"; btn.onclick = resetAllSearch; }
    else { btn.className = "btn-primary"; btn.textContent = "+ Create a new group"; btn.onclick = () => $("openModalBtn")?.click(); }
    wrap.appendChild(btn); box.appendChild(wrap);
    return;
  }
  list.forEach(r => {
    const full = r.maxUsers > 0 && r.members.length >= r.maxUsers, mine = currentUser.uid && r.ownerUid === currentUser.uid, locked = Boolean(r.locked);
    let av = r.members.map(m => `<div class="member-slot" onclick='openMemberProfilePopover(event,${JSON.stringify(m).replace(/'/g, "&#39;")})'><img src="${escapeHtml(m.img)}" class="avatar-img-circle" onerror="this.src='https://i.pravatar.cc/120?img=11'"/><span class="member-name-mini">${escapeHtml(m.name)}</span><span class="likes-count">♥ ${m.likes || 0}</span></div>`).join("");
    if (!r.maxUsers && !r.members.length) av = `<div class="unlimited-pill">Unlimited spots open</div>`;
    else if (r.maxUsers > 0) for (let i = r.members.length; i < r.maxUsers; i++) av += `<div class="avatar-empty"></div>`;
    const card = document.createElement("div"); card.className = `room-card ${mine ? "my-room" : ""} ${full ? "is-full" : ""} ${locked ? "is-locked" : ""}`;
    const btnText = locked && !mine ? "Room locked" : full ? "This group is full." : "Join and talk now";
    const disabled = (locked && !mine) || full;
    card.innerHTML = `<div><div class="card-header"><div class="card-title-group"><div class="mini-ring"></div><div><span class="card-lang">${escapeHtml(r.language)}</span><span class="card-level">${escapeHtml(r.level)}</span>${mine ? `<span class="card-badge-you">Yours</span>` : ""}</div></div><div>${mine ? `<button type="button" class="card-edit-btn" onclick="openEditGroupModal('${r.id}')">✎</button>` : ""}<button type="button" class="card-gear-btn" onclick="openRoomPopover(event,'${r.id}')">⚙</button></div></div><div class="card-topic">${escapeHtml(r.topic)}</div><div class="avatars-row">${av}</div></div><button type="button" class="btn-join-dashed" ${disabled ? "disabled" : `onclick="joinRoom('${r.id}')"`}>${btnText}</button>`;
    box.appendChild(card);
  });
}

function resetSpotlightHint() { activeSpotlightKey = null; if ($("spotlightArea")) $("spotlightArea").innerHTML = `<p class="spotlight-hint">Click any profile below to view photo, video, or YouTube stream</p>`; }
function showVideoInSpotlight(stream, label, muted = true) { if (!$("spotlightArea")) return; $("spotlightArea").innerHTML = `<video id="spotlightLiveVideo" class="spotlight-video" autoplay playsinline ${muted ? "muted" : ""}></video><div style="font-size:13px;color:#7dd3fc;">${escapeHtml(label)}</div>`; if ($("spotlightLiveVideo")) $("spotlightLiveVideo").srcObject = stream; }
function spotlightMember(m, color, tile) {
  const k = m.socketId || m.uid || m.name; if (activeSpotlightKey === k) { resetSpotlightHint(); return; } activeSpotlightKey = k;
  document.querySelectorAll(".strip-tile").forEach(t => t.classList.remove("selected")); tile?.classList.add("selected");
  const isMe = (socket && m.socketId === socket.id) || (currentUser.uid && m.uid === currentUser.uid);
  if (isMe && myYtVideo) return showYoutubeInSpotlight(myYtVideo, currentUser.name);
  if (!isMe && m.ytVideo) return showYoutubeInSpotlight(m.ytVideo, m.name);
  if (isMe && isScreenSharing && screenStream) return showVideoInSpotlight(screenStream, `${currentUser.name} (Screen)`, true);
  if (isMe && isCamOn && localVideoStream) return showVideoInSpotlight(localVideoStream, `${currentUser.name} (Cam)`, true);
  if (!isMe && remoteVideoStreams[m.socketId]) return showVideoInSpotlight(remoteVideoStreams[m.socketId], m.name, false);
  if ($("spotlightArea")) $("spotlightArea").innerHTML = `<div class="spotlight-card"><img src="${escapeHtml(m.img)}" class="spotlight-avatar" onerror="this.src='https://i.pravatar.cc/120?img=11'"/><div style="font-size:20px;font-weight:700;">${escapeHtml(m.name)}</div></div>`;
}
function renderRoomStage(members) {
  const strip = $("stageMembers"); if (!strip) return;
  strip.innerHTML = "";
  const list = members?.length ? members : [{ socketId: socket?.id || "me", uid: currentUser.uid, name: currentUser.name, initials: currentUser.initials, img: currentUser.img }];
  list.forEach((m, i) => {
    const isMe = (socket && m.socketId === socket.id) || (currentUser.uid && m.uid === currentUser.uid);
    const tile = document.createElement("div"); tile.className = "strip-tile"; if (isMe) tile.id = "my-strip-tile";
    tile.innerHTML = `<img src="${escapeHtml(m.img)}" onerror="this.style.display='none';this.nextElementSibling.style.display='flex';"/><div class="strip-fallback" style="display:none;background:${avatarColors[i % 6]}">${escapeHtml(m.initials)}</div>${(isMe ? myYtVideo : m.ytVideo) ? `<span class="yt-live-badge">YT</span>` : ""}${!isMe ? `<button type="button" class="strip-gear" onclick="event.stopPropagation();openMemberProfilePopover(event,${JSON.stringify(m).replace(/'/g, "&#39;")});">⚙</button>` : ""}<span class="strip-name">${escapeHtml(m.name)}</span><div class="eq-bars" ${isMe ? 'id="my-eq-bars"' : ""}><div class="eq-bar"></div><div class="eq-bar"></div><div class="eq-bar"></div></div>`;
    tile.onclick = () => spotlightMember(m, avatarColors[i % 6], tile); strip.appendChild(tile);
  });
}
function startVolumeMeter(stream) {
  try {
    audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    analyser = audioCtx.createAnalyser();
    audioCtx.createMediaStreamSource(stream).connect(analyser);
    analyser.fftSize = 64;
    const data = new Uint8Array(analyser.frequencyBinCount);
    const tick = () => {
      analyser.getByteFrequencyData(data);
      let sum = 0;
      $("my-eq-bars")?.querySelectorAll(".eq-bar").forEach((b, i) => { const v = data[i * 2 + 1] || 0; sum += v; b.style.width = Math.max(4, Math.min(18, Math.round(v / 12))) + "px"; });
      $("my-strip-tile")?.classList.toggle("speaking", (sum / 3) > 20);
      meterAnim = requestAnimationFrame(tick);
    };
    tick();
  } catch (e) {}
}
async function renegotiatePeers() { for (const [id, pc] of Object.entries(peerConnections)) { const o = await pc.createOffer(); await pc.setLocalDescription(o); socket?.emit("webrtc-offer", { targetId: id, offer: o }); } }
function createPeerConnection(id) {
  const pc = new RTCPeerConnection({ iceServers: [{ urls: "stun:stun.l.google.com:19302" }] });
  localStream?.getTracks().forEach(t => pc.addTrack(t, localStream)); localVideoStream?.getTracks().forEach(t => pc.addTrack(t, localVideoStream)); screenStream?.getTracks().forEach(t => pc.addTrack(t, screenStream));
  pc.onicecandidate = e => e.candidate && socket?.emit("webrtc-ice-candidate", { targetId: id, candidate: e.candidate });
  pc.ontrack = e => {
    if (e.track.kind === "video") { remoteVideoStreams[id] = e.streams[0]; showVideoInSpotlight(e.streams[0], "Live Video", false); }
    else { let a = $(`audio-${id}`) || document.createElement("audio"); a.id = `audio-${id}`; a.autoplay = true; a.srcObject = e.streams[0]; document.body.appendChild(a); }
  };
  peerConnections[id] = pc; return pc;
}

function teardownPeerConnections() {
  Object.keys(peerConnections).forEach(id => {
    try { peerConnections[id].close(); } catch (e) {}
    delete peerConnections[id];
  });
  document.querySelectorAll("audio[id^='audio-']").forEach(el => el.remove());
}

async function joinRoom(id) {
  const r = rooms.find(x => String(x.id) === String(id)); if (!r) return;
  if (String(currentRoomId) === String(id)) return;
  if (r.locked && currentUser.uid !== r.ownerUid) { alert("Room is locked."); return; }
  if (currentRoomId) {
    socket?.emit("leave-room", currentRoomId);
    teardownPeerConnections();
    stopCamera(); stopScreenShare(); stopMyYoutubeStream();
  }
  pushSessionRecentRoom(id);
  currentRoomId = String(id); isMicOn = true; syncMicUi(); clearRoomDm();
  $("socialPanel")?.classList.remove("open");
  $("lobbyView").style.display = "none"; $("roomView").style.display = "flex"; $("lobbyFabs").style.display = "none";
  $("myRoleBadge").textContent = (currentUser.uid && r.ownerUid === currentUser.uid) ? "Owner" : (r.roles?.[currentUser.uid] || "Guest");
  $("activeRoomTitle").textContent = r.topic; $("activeRoomMeta").textContent = `${r.language} • ${r.level}`;
  resetSpotlightHint(); renderRoomStage(r.members); renderRoomFriends();
  socket?.emit("join-room", { roomId: id, user: currentUser });
}
function minimizeToLobby() { if (!currentRoomId) return; $("roomView").style.display = "none"; $("lobbyView").style.display = "block"; $("lobbyFabs").style.display = "flex"; $("minimizedRoomBar").style.display = "flex"; buildLanguageUI(); }
function restoreRoomView() { $("minimizedRoomBar").style.display = "none"; $("lobbyView").style.display = "none"; $("roomView").style.display = "flex"; $("lobbyFabs").style.display = "none"; $("socialPanel")?.classList.remove("open"); }
function leaveRoomCompletely() {
  if (currentRoomId) socket?.emit("leave-room", currentRoomId);
  stopCamera(); stopScreenShare(); stopMyYoutubeStream();
  teardownPeerConnections();
  if (meterAnim) cancelAnimationFrame(meterAnim);
  if (audioCtx) { try { audioCtx.close(); } catch (e) {} audioCtx = null; }
  localStream?.getTracks().forEach(t => t.stop()); localStream = null; currentRoomId = null;
  $("minimizedRoomBar").style.display = "none"; $("roomView").style.display = "none"; $("lobbyView").style.display = "block"; $("lobbyFabs").style.display = "flex";
  buildLanguageUI();
}
function switchRoomSidebar(tab) {
  ["chat", "friends", "apps"].forEach(t => $(`rt${t[0].toUpperCase() + t.slice(1)}Tab`)?.classList.toggle("active", t === tab));
  $("roomChatPane").style.display = tab === "chat" ? "flex" : "none";
  $("roomFriendsPane").style.display = tab === "friends" ? "flex" : "none";
  $("roomAppsPane").style.display = tab === "apps" ? "flex" : "none";
  if (tab === "friends") renderRoomFriends();
}
function openSocialFromMenu() { if (currentRoomId) return; $("profileDropdown").classList.remove("open"); $("socialPanel").classList.add("open"); renderSocialList(); renderSocialChat(); }
function openSettings() { $("profileDropdown").classList.remove("open"); $("settingsModal").classList.add("show"); }
function closeSettings() { showFullRooms = $("showFullToggle").value === "yes"; $("settingsModal").classList.remove("show"); renderRooms(); }
function openPremiumModal() { $("profileDropdown").classList.remove("open"); $("premiumModal").classList.add("show"); }
function closePremiumModal() { $("premiumModal").classList.remove("show"); }
function selectPlan(p) { selectedPlan = p; $("planSupporterBtn").classList.toggle("active", p === "supporter"); $("planPlusBtn").classList.toggle("active", p === "plus"); }
function clearDmTarget() { activeDmPeer = null; $("dmBanner").style.display = "none"; }

async function startRazorpayCheckout() {
  const res = await fetch("/api/razorpay/create-order", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ plan: selectedPlan, uid: currentUser.uid }) });
  const d = await res.json();
  if (!res.ok || !d.configured) { $("paymentStatusBox").textContent = d.message || "Add Razorpay keys in Render Environment."; return; }
  new Razorpay({ key: d.keyId || RAZORPAY_PUBLIC_KEY_ID, amount: d.order.amount, currency: d.order.currency, name: "VoiceHub", order_id: d.order.id }).open();
}
async function startPaypalCheckout() {
  const cfg = await (await fetch("/api/paypal/config")).json().catch(() => ({}));
  if (!cfg.configured && PAYPAL_PUBLIC_CLIENT_ID.includes("REPLACE_")) { $("paymentStatusBox").textContent = "Add PAYPAL_CLIENT_ID in Render Environment."; return; }
  $("paymentStatusBox").textContent = "PayPal checkout ready.";
}

document.addEventListener("DOMContentLoaded", () => {
  buildLanguageUI(); renderRooms();
  $("premiumBtn")?.addEventListener("click", openPremiumModal);
  $("openModalBtn")?.addEventListener("click", () => { editingRoomId = null; $("createModalTitle").textContent = "Create a New Group"; $("saveRoomBtn").textContent = "Create Room"; $("createRoomForm").reset(); $("createModal").classList.add("show"); });
  $("closeModalBtn")?.addEventListener("click", () => $("createModal").classList.remove("show"));
  $("settingsBtn")?.addEventListener("click", e => { e.stopPropagation(); $("searchScopePopover").classList.toggle("open"); });
  document.querySelectorAll('input[name="searchScope"]').forEach(r => r.addEventListener("change", e => { searchScope = e.target.value; renderRooms(); }));
  $("searchInput")?.addEventListener("keydown", e => { if (e.key === "Enter") { e.preventDefault(); addChip(e.target.value); } });
  $("searchInput")?.addEventListener("input", e => { searchQuery = e.target.value.toLowerCase(); toggleSearchClear(); buildLanguageUI(); renderRooms(); });
  $("searchClearBtn")?.addEventListener("click", () => { if ($("searchInput")) $("searchInput").value = ""; searchQuery = ""; toggleSearchClear(); buildLanguageUI(); renderRooms(); $("searchInput")?.focus(); });
  $("searchBtn")?.addEventListener("click", () => { const v = ($("searchInput")?.value || "").trim(); if (v) addChip(v); else resetAllSearch(); });
  document.querySelectorAll(".grid-btn").forEach(b => b.addEventListener("click", () => { document.querySelectorAll(".grid-btn").forEach(x => x.classList.remove("active")); b.classList.add("active"); $("roomsContainer").className = `rooms-grid cols-${b.dataset.cols}`; }));
  $("expandLangsBtn")?.addEventListener("click", () => { isLangExpanded = !isLangExpanded; syncExpandToggleUi(); });
  $("scrollFabBtn")?.addEventListener("click", () => window.scrollTo({ top: document.body.scrollHeight, behavior: "smooth" }));
  $("socialFabBtn")?.addEventListener("click", () => { if (currentRoomId) return; const open = $("socialPanel").classList.toggle("open"); if (open) { lastReadDmAt = Date.now(); updateSocialUnreadDot(); renderSocialList(); renderSocialChat(); } });
  $("closeSocialBtn")?.addEventListener("click", () => $("socialPanel").classList.remove("open"));
  document.querySelectorAll(".social-tab").forEach(t => t.addEventListener("click", () => { document.querySelectorAll(".social-tab").forEach(x => x.classList.remove("active")); t.classList.add("active"); const p = t.dataset.tab === "people"; $("socialPeopleView").style.display = p ? "flex" : "none"; $("socialChatView").style.display = p ? "none" : "flex"; if (!p) { lastReadDmAt = Date.now(); updateSocialUnreadDot(); renderSocialChat(); } }));
  document.querySelectorAll('input[name="socialFilter"]').forEach(r => r.addEventListener("change", e => { showingFollowersMode = false; document.querySelector(".btn-followers-pill")?.classList.remove("active"); socialFilter = e.target.value; renderSocialList(); }));
  $("socialSearchInput")?.addEventListener("input", e => { socialSearch = e.target.value.toLowerCase(); renderSocialList(); });

  $("socialSignInBtn")?.addEventListener("click", () => auth?.signInWithPopup(provider));
  $("socialListContainer")?.addEventListener("click", async e => {
    const openDm = e.target.closest("[data-open-dm]");
    if (openDm) { openFriendDm(openDm.dataset.openDm, openDm.dataset.openName || ""); return; }
    const jump = e.target.closest("[data-jump-room]");
    if (jump) { jumpToFriendRoom(jump.dataset.jumpRoom); return; }
    const fb = e.target.closest("[data-follow-back]");
    if (fb) {
      const uid = fb.dataset.followBack;
      const p = allUsersCache.find(u => u.uid === uid) || myFollowing.find(f => f.uid === uid);
      if (p) await followUser({ uid: p.uid, name: p.name, img: p.img });
      return;
    }
    const unf = e.target.closest("[data-unfollow]");
    if (unf) {
      if (!unf.classList.contains("confirm")) {
        unf.classList.add("confirm"); unf.textContent = "Sure?"; unf.title = "Click again to confirm";
        setTimeout(() => { unf.classList.remove("confirm"); unf.textContent = "💔"; unf.title = "Unfollow"; }, 2600);
        return;
      }
      await unfollowUser(unf.dataset.unfollow);
    }
  });
  ["roomFriendActiveStrip", "roomFriendsList", "socialDmAvatarStrip"].forEach(id => $(id)?.addEventListener("click", e => {
    const el = e.target.closest("[data-dm-uid]");
    if (!el) return;
    if (el.closest("#socialDmAvatarStrip")) openFriendDm(el.dataset.dmUid, el.dataset.dmName || "");
    else selectRoomDm(el.dataset.dmUid, el.dataset.dmName || "");
  }));

  $("createRoomForm")?.addEventListener("submit", e => {
    e.preventDefault();
    const chosenLang = $("roomLang")?.value || "English";
    const topicVal = ($("roomTopic")?.value || "").trim() || `${chosenLang} Voice Room`;
    const payload = { topic: topicVal, language: chosenLang, level: $("roomLevel").value, maxUsers: Number($("roomMax").value || 0), locked: Boolean($("roomLockedCheck")?.checked) };
    if (editingRoomId) {
      rooms = rooms.map(r => r.id === editingRoomId ? { ...r, ...payload } : r);
      socket?.emit("update-room", { id: editingRoomId, actorUid: currentUser.uid, ...payload });
      if (String(currentRoomId) === String(editingRoomId)) { $("activeRoomTitle").textContent = payload.topic; $("activeRoomMeta").textContent = `${payload.language} • ${payload.level}`; }
      renderRooms();
    } else {
      const nr = { id: Date.now(), isPermanent: false, owner: currentUser.name, ownerUid: currentUser.uid, ownerImg: currentUser.img, createdAt: Date.now(), members: [], roles: {}, ...payload };
      if (socket) socket.emit("create-room", nr); else { rooms.unshift(nr); buildLanguageUI(); renderRooms(); }
    }
    $("createModal").classList.remove("show");
  });

  $("chatForm")?.addEventListener("submit", e => { e.preventDefault(); const t = $("chatInput").value.trim(); if (!t || !currentRoomId) return; socket?.emit("chat-message", { roomId: currentRoomId, user: currentUser.name, text: (activeDmPeer ? `[DM→${activeDmPeer.name}] ` : "") + t }); $("chatInput").value = ""; });
  $("roomDmForm")?.addEventListener("submit", async e => { e.preventDefault(); const t = $("roomDmInput").value.trim(); if (!t || !roomDmPeer || !currentUser.uid || !db) return; await db.collection("friendsChat").add({ uid: currentUser.uid, toUid: roomDmPeer.uid, user: currentUser.name, text: t, createdAt: firebase.firestore.FieldValue.serverTimestamp() }); $("roomDmInput").value = ""; });
  $("socialChatForm")?.addEventListener("submit", async e => { e.preventDefault(); const t = $("socialChatInput").value.trim(); if (!t || !currentUser.uid || !db) return; const peer = activeDmPeer || getMutualFriends()[0]; if (!peer) return; await db.collection("friendsChat").add({ uid: currentUser.uid, toUid: peer.uid, user: currentUser.name, text: t, createdAt: firebase.firestore.FieldValue.serverTimestamp() }); $("socialChatInput").value = ""; });
  $("ytSearchForm")?.addEventListener("submit", async e => {
    e.preventDefault();
    const q = ($("ytSearchInput")?.value || "").trim(); if (!q) return;
    const list = $("ytResultsList");
    if (list) list.innerHTML = `<div class="chat-msg system">Searching YouTube...</div>`;
    const vids = await (await fetch(`/api/yt-search?q=${encodeURIComponent(q)}`)).json().catch(() => []);
    ytSearchResults = Array.isArray(vids) ? vids : [];
    if (!list) return;
    list.innerHTML = ytSearchResults.length
      ? ytSearchResults.map((v, i) => `<button type="button" class="yt-item" data-yt-idx="${i}"><img src="${escapeHtml(v.thumbnail)}" alt=""/><div><div class="yt-item-title">${escapeHtml(v.title)}</div></div></button>`).join("")
      : `<div class="chat-msg system">No videos found.</div>`;
  });
  $("ytResultsList")?.addEventListener("click", e => {
    const btn = e.target.closest("[data-yt-idx]");
    if (!btn) return;
    const v = ytSearchResults[Number(btn.dataset.ytIdx)];
    if (v) playYoutubeAsStream(v);
  });

  $("loginBtn")?.addEventListener("click", () => auth?.signInWithPopup(provider));
  $("userPill")?.addEventListener("click", e => { e.stopPropagation(); $("profileDropdown").classList.toggle("open"); });
  document.addEventListener("click", e => {
    if (!$("profileDropdown")?.contains(e.target) && !$("userPill")?.contains(e.target)) $("profileDropdown")?.classList.remove("open");
    if (!e.target.closest("#settingsBtn") && !e.target.closest("#searchScopePopover")) $("searchScopePopover")?.classList.remove("open");
    if (!e.target.closest(".card-gear-btn")) $("roomInfoPopover")?.classList.remove("open");
    if (!e.target.closest(".member-slot") && !e.target.closest(".strip-gear")) $("userProfilePopover")?.classList.remove("open");
  });
  $("openLogoutConfirmBtn")?.addEventListener("click", () => { $("profileDropdown").classList.remove("open"); $("logoutModal").classList.add("show"); });
  $("cancelLogoutBtn")?.addEventListener("click", () => $("logoutModal").classList.remove("show"));
  $("confirmLogoutBtn")?.addEventListener("click", () => { $("logoutModal").classList.remove("show"); auth?.signOut(); });

  auth?.onAuthStateChanged(async u => {
    if (u) {
      currentUser = { uid: u.uid, name: u.displayName || "User", email: u.email || "", initials: (u.displayName || "U").slice(0, 2).toUpperCase(), img: u.photoURL || "https://i.pravatar.cc/120?img=11" };
      $("loginBtn").style.display = "none"; $("userPill").style.display = "flex"; $("userAvatarImg").src = currentUser.img; $("userNameText").textContent = currentUser.name;
      $("pdAvatar").src = currentUser.img; $("pdUserId").textContent = u.uid.slice(0, 12).toUpperCase(); $("pdName").textContent = "Name: " + currentUser.name; $("pdEmail").textContent = "Email: " + currentUser.email;
      await db.collection("users").doc(u.uid).set({ uid: u.uid, name: currentUser.name, email: currentUser.email, img: currentUser.img, lastSeen: firebase.firestore.FieldValue.serverTimestamp() }, { merge: true });
      const d = (await db.collection("users").doc(u.uid).get()).data() || {};
      myFollowing = d.following || []; myFollowers = d.followers || []; updateProfileStats(); renderSocialList(); renderRoomFriends(); renderSocialChat();
      unsubscribeFriendsChat?.(); unsubscribeFriendsChat = db.collection("friendsChat").orderBy("createdAt", "asc").limitToLast(80).onSnapshot(s => { friendsChatMsgs = s.docs.map(x => x.data()); updateSocialUnreadDot(); renderSocialChat(); renderRoomDm(); renderSocialList(); });
      unsubscribeUsersPresence?.(); unsubscribeUsersPresence = db.collection("users").limit(100).onSnapshot(s => { allUsersCache = []; onlineUsersMap = {}; s.forEach(x => { const v = x.data(); allUsersCache.push({ uid: x.id, name: v.name || "User", img: v.img || "https://i.pravatar.cc/100?img=11" }); if (v.lastSeen?.toMillis) onlineUsersMap[x.id] = v.lastSeen.toMillis(); }); renderSocialList(); renderRoomFriends(); renderSocialDmStrip(); });
    } else {
      currentUser = { uid: null, name: "Guest", email: "", initials: "GU", img: "https://i.pravatar.cc/120?img=11" };
      $("loginBtn").style.display = "inline-block"; $("userPill").style.display = "none";
    }
    renderRooms();
  });

  if (socket) setConnStatus(socket.connected ? "online" : "connecting");
  socket?.on("connect", () => setConnStatus("online"));
  socket?.on("disconnect", () => setConnStatus("offline"));
  socket?.on("room-join-denied", ({ reason }) => alert(reason));
  socket?.on("kicked-from-room", () => { alert("You were kicked from the room."); leaveRoomCompletely(); });
  socket?.on("room-moderated", ({ targetUid, role }) => { if (targetUid === currentUser.uid) $("myRoleBadge").textContent = role; });
  socket?.on("user-joined", async id => { const pc = createPeerConnection(id); const o = await pc.createOffer(); await pc.setLocalDescription(o); socket.emit("webrtc-offer", { targetId: id, offer: o }); });
  socket?.on("webrtc-offer", async ({ senderId, offer }) => { const pc = peerConnections[senderId] || createPeerConnection(senderId); await pc.setRemoteDescription(new RTCSessionDescription(offer)); const a = await pc.createAnswer(); await pc.setLocalDescription(a); socket.emit("webrtc-answer", { targetId: senderId, answer: a }); });
  socket?.on("webrtc-answer", async ({ senderId, answer }) => { await peerConnections[senderId]?.setRemoteDescription(new RTCSessionDescription(answer)); });
  socket?.on("webrtc-ice-candidate", async ({ senderId, candidate }) => { if (candidate) await peerConnections[senderId]?.addIceCandidate(new RTCIceCandidate(candidate)); });
  socket?.on("user-left", id => { peerConnections[id]?.close(); delete peerConnections[id]; $(`audio-${id}`)?.remove(); });
  socket?.on("chat-message", ({ user, text }) => { const box = $("chatMessages"); if (!box) return; const d = document.createElement("div"); d.className = "chat-msg"; d.innerHTML = `<strong>${escapeHtml(user)}:</strong> ${escapeHtml(text)}`; box.appendChild(d); box.scrollTop = box.scrollHeight; });
  socket?.on("rooms-updated", sr => { if (sr?.length) { rooms = sr; buildLanguageUI(); renderRooms(); renderSocialList(); if (currentRoomId) { const a = rooms.find(x => String(x.id) === String(currentRoomId)); if (a) renderRoomStage(a.members); } } });
});
```[cite: 31, 33]

### Upload / Replace Checklist
* **`server.js`** (root) — மாற்றி commit செய்யவும்[cite: 29, 33].
* **`public/index.html`** — மாற்றி commit செய்யவும்[cite: 28, 33].
* **`public/style.css`** — மாற்றி commit செய்யவும்[cite: 30, 33].
* **`public/script.js`** — மாற்றி commit செய்யவும்[cite: 31, 33].
* **`package.json`** — மாற்றத் தேவையில்லை (`express`, `socket.io`, `yt-search` அப்படியே இருக்கும்)[cite: 32, 33].

Render deploy முடிந்ததும் **`Ctrl + Shift + R`** அழுத்தி, **Online** pill, Search chips + `✕`, Expand/Collapse row, மற்றும் Social panel ஆகியவை சரியாக வருகிறதா எனச் சொல்லுங்கள்.
