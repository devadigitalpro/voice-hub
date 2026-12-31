const socket = io();

const state = {
  rooms: [],
  pinnedRoomIds: new Set(),
  activeRoomId: null,
  micEnabled: true,
  ytOpen: false,
  socialTab: "all",
  unreadCount: 0,
  selectedPeer: null,
  users: [
    { id: "u1", name: "Arun", online: true, friend: true, following: true, follower: true },
    { id: "u2", name: "Divya", online: true, friend: false, following: true, follower: false },
    { id: "u3", name: "Karthik", online: false, friend: false, following: false, follower: true }
  ],
  messages: []
};

const roomsGrid = document.getElementById("roomsGrid");
const roomCountLabel = document.getElementById("roomCountLabel");
const roomSearchInput = document.getElementById("roomSearchInput");
const capFilterSelect = document.getElementById("capFilterSelect");
const socialPanel = document.getElementById("socialPanel");
const socialBadge = document.getElementById("socialBadge");
const socialUsersList = document.getElementById("socialUsersList");
const selectedPeerStrip = document.getElementById("selectedPeerStrip");
const dmMessages = document.getElementById("dmMessages");
const activeRoomDock = document.getElementById("activeRoomDock");

function escapeHtml(str) {
  return String(str).replace(/[&<>"']/g, (m) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  }[m]));
}

function formatTime(ts = Date.now()) {
  return new Date(ts).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
}

function renderRooms() {
  const q = roomSearchInput.value.trim().toLowerCase();
  const cap = capFilterSelect.value;

  const filtered = state.rooms
    .filter((r) => {
      const matchesQ = !q || r.title.toLowerCase().includes(q);
      const isUnlimited = r.capacityMode === "unlimited";
      const matchesCap = cap === "all" || (cap === "unlimited" && isUnlimited) || (cap === "limited" && !isUnlimited);
      return matchesQ && matchesCap;
    })
    .sort((a, b) => {
      const aPin = state.pinnedRoomIds.has(a.id) ? 1 : 0;
      const bPin = state.pinnedRoomIds.has(b.id) ? 1 : 0;
      return bPin - aPin;
    });

  roomCountLabel.textContent = `${filtered.length} room${filtered.length === 1 ? "" : "s"}`;

  roomsGrid.innerHTML = filtered.map((room) => {
    const pinned = state.pinnedRoomIds.has(room.id);
    const capText = room.capacityMode === "unlimited" ? "Unlimited" : `${room.participants}/${room.maxUsers}`;
    return `
      <article class="room-card ${pinned ? "pinned" : ""}">
        <div class="room-card-top">
          <h3 class="room-title">${pinned ? "Pinned · " : ""}${escapeHtml(room.title)}</h3>
          <span class="muted">${capText}</span>
        </div>
        <div class="room-meta-row">
          <div class="audio-meters">
            <span class="meter-item" title="Mic level">🎙️ ${room.micActive ? "Live" : "Muted"}</span>
            <span class="meter-item" title="Speaker output">🔊 ${room.speakerLevel}%</span>
          </div>
          <div style="display:flex;gap:6px;">
            <button type="button" class="btn-secondary" onclick="togglePinRoom('${room.id}')">${pinned ? "Unpin" : "Pin"}</button>
            <button type="button" class="btn-primary" onclick="joinRoom('${room.id}')">Join</button>
          </div>
        </div>
      </article>
    `;
  }).join("");
}

window.togglePinRoom = (roomId) => {
  if (state.pinnedRoomIds.has(roomId)) state.pinnedRoomIds.delete(roomId);
  else state.pinnedRoomIds.add(roomId);
  renderRooms();
};

window.joinRoom = (roomId) => {
  const room = state.rooms.find((r) => r.id === roomId);
  if (!room) return;
  state.activeRoomId = roomId;
  activeRoomDock.classList.remove("hidden");
  document.getElementById("activeRoomTitle").textContent = room.title;
  document.getElementById("activeRoomStatus").textContent = "WebRTC & Chat Ready";
  socket.emit("room:join", { roomId });
};

function renderSocial() {
  const users = state.users.filter((u) => {
    if (state.socialTab === "friends") return u.friend;
    if (state.socialTab === "follow") return u.following || u.follower;
    return true;
  });

  socialUsersList.innerHTML = users.map((u) => `
    <div class="user-row" onclick="selectPeer('${u.id}')">
      <div style="display:flex;align-items:center;gap:8px;">
        <span class="avatar-dot ${u.online ? "online" : ""}">${u.name[0]}</span>
        <span>${escapeHtml(u.name)}</span>
      </div>
      <span class="muted">${u.online ? "Online" : "Offline"}</span>
    </div>
  `).join("");

  if (state.selectedPeer) {
    selectedPeerStrip.classList.remove("hidden");
    selectedPeerStrip.innerHTML = `
      <span class="avatar-dot ${state.selectedPeer.online ? "online" : ""}">${state.selectedPeer.name[0]}</span>
      <strong>${escapeHtml(state.selectedPeer.name)}</strong>
      <span class="muted">Selected</span>
    `;
  } else {
    selectedPeerStrip.classList.add("hidden");
  }

  socialBadge.textContent = String(state.unreadCount);
  socialBadge.classList.toggle("hidden", state.unreadCount === 0);

  dmMessages.innerHTML = state.messages.map((m) => `
    <div class="dm-item">
      <strong>${escapeHtml(m.sender)}:</strong> ${escapeHtml(m.text)}
      <span class="dm-time">${formatTime(m.ts)}</span>
    </div>
  `).join("");
  dmMessages.scrollTop = dmMessages.scrollHeight;
}

window.selectPeer = (id) => {
  state.selectedPeer = state.users.find((u) => u.id === id) || null;
  renderSocial();
};

// Density toggle (3x / 2x / 1x)
document.querySelectorAll(".density-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".density-btn").forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    roomsGrid.className = `rooms-grid scale-${btn.dataset.scale}`;
  });
});

// Social tabs & minimize
document.querySelectorAll(".tab-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".tab-btn").forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    state.socialTab = btn.dataset.tab;
    renderSocial();
  });
});

document.getElementById("toggleSocialMinBtn").addEventListener("click", () => {
  socialPanel.classList.toggle("minimized");
  state.unreadCount = 0;
  renderSocial();
});

// Create Room (NO auto-join; pins created room at top)
const createRoomDialog = document.getElementById("createRoomDialog");
document.getElementById("openCreateRoomBtn").addEventListener("click", () => createRoomDialog.showModal());
document.getElementById("cancelRoomBtn").addEventListener("click", () => createRoomDialog.close());

const roomCapMode = document.getElementById("roomCapMode");
const roomLimitWrap = document.getElementById("roomLimitWrap");
roomCapMode.addEventListener("change", () => {
  roomLimitWrap.classList.toggle("hidden", roomCapMode.value !== "limited");
});

document.getElementById("createRoomForm").addEventListener("submit", (e) => {
  e.preventDefault();
  const title = document.getElementById("roomTitleInput").value.trim();
  if (!title) return;
  const capacityMode = roomCapMode.value;
  const maxUsers = Number(document.getElementById("roomLimitInput").value) || 10;
  socket.emit("room:create", { title, capacityMode, maxUsers });
  createRoomDialog.close();
  e.target.reset();
  roomLimitWrap.classList.add("hidden");
});

// Create Group
const createGroupDialog = document.getElementById("createGroupDialog");
document.getElementById("openCreateGroupBtn").addEventListener("click", () => createGroupDialog.showModal());
document.getElementById("cancelGroupBtn").addEventListener("click", () => createGroupDialog.close());
document.getElementById("createGroupForm").addEventListener("submit", (e) => {
  e.preventDefault();
  createGroupDialog.close();
  e.target.reset();
});

// Social DM
document.getElementById("dmForm").addEventListener("submit", (e) => {
  e.preventDefault();
  const input = document.getElementById("dmInput");
  const text = input.value.trim();
  if (!text) return;
  const payload = {
    sender: "You",
    to: state.selectedPeer?.name || "General",
    text,
    ts: Date.now()
  };
  socket.emit("social:dm", payload);
  input.value = "";
});

// Dock controls (reordered call-cut & stream-cut)
document.getElementById("toggleMicBtn").addEventListener("click", (e) => {
  state.micEnabled = !state.micEnabled;
  e.target.textContent = `Mic: ${state.micEnabled ? "On" : "Muted"}`;
});

document.getElementById("toggleYtBtn").addEventListener("click", () => {
  state.ytOpen = !state.ytOpen;
  document.getElementById("ytEmbedWrap").classList.toggle("hidden", !state.ytOpen);
});

document.getElementById("loadYtBtn").addEventListener("click", () => {
  const url = document.getElementById("ytUrlInput").value.trim();
  const match = url.match(/(?:v=|youtu\.be\/)([A-Za-z0-9_-]{6,})/);
  if (!match) return;
  document.getElementById("ytFrame").src = `https://www.youtube.com/embed/${match[1]}`;
});

document.getElementById("cutStreamBtn").addEventListener("click", () => {
  document.getElementById("ytFrame").src = "";
  document.getElementById("ytEmbedWrap").classList.add("hidden");
  state.ytOpen = false;
});

document.getElementById("leaveCallBtn").addEventListener("click", () => {
  if (state.activeRoomId) socket.emit("room:leave", { roomId: state.activeRoomId });
  state.activeRoomId = null;
  activeRoomDock.classList.add("hidden");
});

roomSearchInput.addEventListener("input", renderRooms);
capFilterSelect.addEventListener("change", renderRooms);

// Socket listeners
socket.on("rooms:sync", (rooms) => {
  state.rooms = rooms;
  renderRooms();
});

socket.on("room:created", (room) => {
  state.pinnedRoomIds.add(room.id); // Pin newly created room at top without auto-joining
  renderRooms();
});

socket.on("social:dm", (msg) => {
  state.messages.push(msg);
  if (socialPanel.classList.contains("minimized")) state.unreadCount += 1;
  renderSocial();
});

renderRooms();
renderSocial();
