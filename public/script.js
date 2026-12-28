const ALL_LANGUAGES = [
  "Tamil", "English", "Hindi", "Malayalam", "Telugu", "Kannada", "Bengali",
  "Urdu", "Marathi", "Gujarati", "Punjabi", "Sinhala", "Nepali",
  "Arabic", "Indonesian", "Vietnamese", "French", "Spanish", "German",
  "Italian", "Portuguese", "Russian", "Japanese", "Korean", "Mandarin",
  "Cantonese", "Thai", "Turkish", "Persian", "Uzbek", "Kazakh",
  "Amharic", "Swahili", "Polish", "Dutch", "Greek", "Swedish",
  "Norwegian", "Danish", "Finnish", "Czech", "Romanian", "Hungarian",
  "Ukrainian", "Hebrew", "Tagalog", "Malay", "Burmese"
];

const avatarColors = ["#e11d48", "#0d9488", "#9333ea", "#d97706", "#2563eb", "#059669"];
let rooms = [];
let selectedLang = "All";
let searchQuery = "";
let showFullRooms = true;

// ===== Safe Firebase Auth & Firestore Init =====
const auth = (typeof firebase !== "undefined" && firebase.auth) ? firebase.auth() : null;
const db = (typeof firebase !== "undefined" && firebase.firestore) ? firebase.firestore() : null;
const provider = (typeof firebase !== "undefined" && firebase.auth) ? new firebase.auth.GoogleAuthProvider() : null;

let currentUser = { uid: null, name: "Guest", initials: "GU", img: "https://i.pravatar.cc/120?img=11" };
let myFriends = [];

const loginBtn = document.getElementById("loginBtn");
const userPill = document.getElementById("userPill");
const userAvatarImg = document.getElementById("userAvatarImg");
const userNameText = document.getElementById("userNameText");
const friendsToggleBtn = document.getElementById("friendsToggleBtn");
const friendsDrawer = document.getElementById("friendsDrawer");
const friendsListContainer = document.getElementById("friendsListContainer");
const signOutBtn = document.getElementById("signOutBtn");

if (loginBtn && auth && provider) {
  loginBtn.addEventListener("click", () => {
    auth.signInWithPopup(provider).catch(err => alert("Login error: " + err.message));
  });
}

// Clicking profile pill now opens the Friends & Account drawer instead of signing out directly
if (userPill && friendsDrawer) {
  userPill.addEventListener("click", () => {
    friendsDrawer.classList.toggle("open");
  });
}

if (friendsToggleBtn && friendsDrawer) {
  friendsToggleBtn.addEventListener("click", () => friendsDrawer.classList.toggle("open"));
}

const closeFriendsBtn = document.getElementById("closeFriendsBtn");
if (closeFriendsBtn && friendsDrawer) {
  closeFriendsBtn.addEventListener("click", () => friendsDrawer.classList.remove("open"));
}

if (signOutBtn && auth) {
  signOutBtn.addEventListener("click", () => {
    if (confirm("Do you want to sign out?")) auth.signOut();
  });
}

if (auth) {
  auth.onAuthStateChanged(async (user) => {
    if (user) {
      currentUser = {
        uid: user.uid,
        name: user.displayName || "User",
        initials: (user.displayName || "U").slice(0, 2).toUpperCase(),
        img: user.photoURL || "https://i.pravatar.cc/120?img=11"
      };
      if (loginBtn) loginBtn.style.display = "none";
      if (userPill) userPill.style.display = "flex";
      if (friendsToggleBtn) friendsToggleBtn.style.display = "inline-block";
      if (userAvatarImg) userAvatarImg.src = currentUser.img;
      if (userNameText) userNameText.textContent = currentUser.name + " ▾";

      if (db) {
        try {
          await db.collection("users").doc(user.uid).set({
            uid: user.uid,
            name: currentUser.name,
            initials: currentUser.initials,
            img: currentUser.img,
            lastSeen: firebase.firestore.FieldValue.serverTimestamp()
          }, { merge: true });
          await loadFriends();
        } catch (err) {
          console.error("Firestore error:", err);
          alert("Firestore save error: " + err.message);
        }
      }
    } else {
      currentUser = { uid: null, name: "Guest", initials: "GU", img: "https://i.pravatar.cc/120?img=11" };
      myFriends = [];
      if (loginBtn) loginBtn.style.display = "inline-block";
      if (userPill) userPill.style.display = "none";
      if (friendsToggleBtn) friendsToggleBtn.style.display = "none";
      if (friendsDrawer) friendsDrawer.classList.remove("open");
      renderFriendsList();
    }
  });
}

async function loadFriends() {
  if (!db || !currentUser.uid) return;
  try {
    const doc = await db.collection("users").doc(currentUser.uid).get();
    myFriends = (doc.exists && Array.isArray(doc.data().friends)) ? doc.data().friends : [];
    renderFriendsList();
  } catch (err) {
    console.error("Load friends error:", err);
  }
}

function renderFriendsList() {
  if (!friendsListContainer) return;
  if (myFriends.length === 0) {
    friendsListContainer.innerHTML = `<p class="empty-hint">No friends added yet. Join a room and click "+ Add Friend" on a profile!</p>`;
    return;
  }
  friendsListContainer.innerHTML = myFriends.map(f => `
    <div class="friend-item">
      <div class="friend-info">
        <img src="${f.img}" onerror="this.src='https://i.pravatar.cc/100?img=11'" />
        <span>${f.name}</span>
      </div>
      <button class="btn-remove-friend" onclick="removeFriend('${f.uid}')">Remove</button>
    </div>
  `).join("");
}

async function addFriend(member) {
  if (!currentUser.uid) { alert("Please Sign in with Google to add friends!"); return; }
  if (!db) { alert("Firestore not loaded yet."); return; }
  if (member.uid === currentUser.uid) return;
  if (myFriends.some(f => f.uid === member.uid)) return;

  myFriends.push({ uid: member.uid, name: member.name || member.initials, img: member.img });
  await db.collection("users").doc(currentUser.uid).set({ friends: myFriends }, { merge: true });
  renderFriendsList();
}

async function removeFriend(uid) {
  if (!db || !currentUser.uid) return;
  myFriends = myFriends.filter(f => f.uid !== uid);
  await db.collection("users").doc(currentUser.uid).set({ friends: myFriends }, { merge: true });
  renderFriendsList();
}

// ===== Socket.io & WebRTC =====
const socket = io();
let currentRoomId = null;
let localStream = null;
let audioCtx = null;
let analyser = null;
let meterAnim = null;
const peerConnections = {};

const lobbyView = document.getElementById("lobbyView");
const roomView = document.getElementById("roomView");
const filterTabs = document.getElementById("filterTabs");
const expandLangsBtn = document.getElementById("expandLangsBtn");
const roomLangSelect = document.getElementById("roomLang");
const roomsContainer = document.getElementById("roomsContainer");
const searchInput = document.getElementById("searchInput");
const gridBtns = document.querySelectorAll(".grid-btn");
const createModal = document.getElementById("createModal");
const settingsModal = document.getElementById("settingsModal");

function buildLanguageUI() {
  filterTabs.innerHTML = "";
  roomLangSelect.innerHTML = "";
  const allTab = document.createElement("button");
  allTab.className = `tab ${selectedLang === "All" ? "active" : ""}`;
  allTab.textContent = `All (${rooms.length})`;
  allTab.onclick = () => selectLanguage("All");
  filterTabs.appendChild(allTab);

  ALL_LANGUAGES.forEach(lang => {
    const count = rooms.filter(r => r.language === lang).length;
    const tab = document.createElement("button");
    tab.className = `tab ${selectedLang === lang ? "active" : ""}`;
    tab.textContent = count > 0 ? `${lang} (${count})` : lang;
    tab.onclick = () => selectLanguage(lang);
    filterTabs.appendChild(tab);

    const opt = document.createElement("option");
    opt.value = lang; opt.textContent = lang;
    roomLangSelect.appendChild(opt);
  });
}

function selectLanguage(lang) { selectedLang = lang; buildLanguageUI(); renderRooms(); }

function renderRooms() {
  roomsContainer.innerHTML = "";
  const filtered = rooms.filter(room => {
    const isFull = room.members.length >= room.maxUsers;
    if (!showFullRooms && isFull) return false;
    const matchLang = selectedLang === "All" || room.language === selectedLang;
    const matchSearch = room.topic.toLowerCase().includes(searchQuery) || room.language.toLowerCase().includes(searchQuery) || room.level.toLowerCase().includes(searchQuery);
    return matchLang && matchSearch;
  });

  if (filtered.length === 0) {
    roomsContainer.innerHTML = `<p style="color:#94a3b8; grid-column:1/-1; text-align:center; padding:30px;">No active rooms right now. Create a new group!</p>`;
    return;
  }

  filtered.forEach(room => {
    const isFull = room.members.length >= room.maxUsers;
    let avatarsHTML = "";
    room.members.forEach((m, idx) => {
      const color = avatarColors[idx % avatarColors.length];
      avatarsHTML += `
        <div class="member-slot">
          <img src="${m.img}" alt="${m.initials}" class="avatar-img-circle" onerror="this.style.display='none'; this.nextElementSibling.style.display='flex';" />
          <div class="avatar-fallback-circle" style="display:none; background:${color};">${m.initials}</div>
          <span class="likes-count">♥ ${m.likes || 0}</span>
        </div>`;
    });
    const emptySlots = Math.max(0, room.maxUsers - room.members.length);
    for (let i = 0; i < emptySlots; i++) avatarsHTML += `<div class="avatar-empty"></div>`;

    const card = document.createElement("div");
    card.className = "room-card";
    card.innerHTML = `
      <div>
        <div class="card-header">
          <div class="card-title-group">
            <div class="mini-ring"></div>
            <div><span class="card-lang">${room.language}</span><span class="card-level">${room.level}</span></div>
          </div>
        </div>
        <div class="card-topic">${room.topic}</div>
        <div class="avatars-row">${avatarsHTML}</div>
      </div>
      <button class="btn-join-dashed" ${isFull ? "disabled" : `onclick="joinRoom(${room.id})"`}>
        ${isFull ? "⊘ This group is full." : "✆ Join and talk now!"}
      </button>`;
    roomsContainer.appendChild(card);
  });
}

function spotlightMember(member, color, tileEl) {
  document.querySelectorAll(".strip-tile").forEach(t => t.classList.remove("selected"));
  if (tileEl) tileEl.classList.add("selected");

  const isMe = currentUser.uid && member.uid === currentUser.uid;
  const isFriend = myFriends.some(f => f.uid === member.uid);
  const friendBtnHTML = (!isMe && member.uid)
    ? `<button class="btn-add-friend ${isFriend ? 'added' : ''}" id="spotFriendBtn">${isFriend ? '✓ Friends' : '+ Add Friend'}</button>`
    : "";

  const area = document.getElementById("spotlightArea");
  area.innerHTML = `
    <div class="spotlight-card">
      <img src="${member.img}" class="spotlight-avatar" onerror="this.style.display='none'; this.nextElementSibling.style.display='flex';" />
      <div class="spotlight-fallback" style="display:none; background:${color};">${member.initials}</div>
      <div class="spotlight-name">${member.name || member.initials}</div>
      ${friendBtnHTML}
    </div>`;

  const btn = document.getElementById("spotFriendBtn");
  if (btn && !isFriend) {
    btn.onclick = async () => {
      await addFriend(member);
      btn.textContent = "✓ Friends";
      btn.classList.add("added");
    };
  }
}

function renderRoomStage(room) {
  const strip = document.getElementById("stageMembers");
  strip.innerHTML = "";
  room.members.forEach((m, idx) => {
    const color = avatarColors[idx % avatarColors.length];
    const isMe = m.socketId === socket.id;
    const tile = document.createElement("div");
    tile.className = "strip-tile";
    tile.innerHTML = `
      <img src="${m.img}" onerror="this.style.display='none'; this.nextElementSibling.style.display='flex';" />
      <div class="strip-fallback" style="display:none; background:${color};">${m.initials}</div>
      <span class="strip-name">${m.initials}</span>
      <div class="vol-bar-bg"><div class="vol-bar-fill" ${isMe ? 'id="my-vol-bar"' : ""}></div></div>`;
    tile.onclick = () => spotlightMember(m, color, tile);
    strip.appendChild(tile);
    if (idx === 0) spotlightMember(m, color, tile);
  });
}

function startVolumeMeter(stream) {
  audioCtx = new (window.AudioContext || window.webkitAudioContext)();
  analyser = audioCtx.createAnalyser();
  const source = audioCtx.createMediaStreamSource(stream);
  source.connect(analyser);
  analyser.fftSize = 256;
  const dataArray = new Uint8Array(analyser.frequencyBinCount);

  function updateMeter() {
    analyser.getByteFrequencyData(dataArray);
    let sum = 0;
    for (let i = 0; i < dataArray.length; i++) sum += dataArray[i];
    const pct = Math.min(100, Math.round((sum / dataArray.length) * 2.2));
    const bar = document.getElementById("my-vol-bar");
    if (bar) bar.style.width = pct + "%";
    meterAnim = requestAnimationFrame(updateMeter);
  }
  updateMeter();
}

function createPeerConnection(targetId) {
  const pc = new RTCPeerConnection({ iceServers: [{ urls: "stun:stun.l.google.com:19302" }] });
  if (localStream) localStream.getTracks().forEach(track => pc.addTrack(track, localStream));
  pc.onicecandidate = (e) => { if (e.candidate) socket.emit("webrtc-ice-candidate", { targetId, candidate: e.candidate }); };
  pc.ontrack = (e) => {
    let audioEl = document.getElementById(`audio-${targetId}`);
    if (!audioEl) { audioEl = document.createElement("audio"); audioEl.id = `audio-${targetId}`; audioEl.autoplay = true; document.body.appendChild(audioEl); }
    audioEl.srcObject = e.streams[0];
  };
  peerConnections[targetId] = pc;
  return pc;
}

socket.on("user-joined", async (targetId) => {
  if (!currentRoomId) return;
  const pc = createPeerConnection(targetId);
  const offer = await pc.createOffer();
  await pc.setLocalDescription(offer);
  socket.emit("webrtc-offer", { targetId, offer });
});
socket.on("webrtc-offer", async ({ senderId, offer }) => {
  const pc = createPeerConnection(senderId);
  await pc.setRemoteDescription(new RTCSessionDescription(offer));
  const answer = await pc.createAnswer();
  await pc.setLocalDescription(answer);
  socket.emit("webrtc-answer", { targetId: senderId, answer });
});
socket.on("webrtc-answer", async ({ senderId, answer }) => {
  if (peerConnections[senderId]) await peerConnections[senderId].setRemoteDescription(new RTCSessionDescription(answer));
});
socket.on("webrtc-ice-candidate", async ({ senderId, candidate }) => {
  if (peerConnections[senderId] && candidate) await peerConnections[senderId].addIceCandidate(new RTCIceCandidate(candidate));
});
socket.on("user-left", (userId) => {
  if (peerConnections[userId]) { peerConnections[userId].close(); delete peerConnections[userId]; }
  const audioEl = document.getElementById(`audio-${userId}`);
  if (audioEl) audioEl.remove();
});

async function joinRoom(id) {
  const room = rooms.find(r => r.id == id);
  if (!room) return;

  currentRoomId = id;
  lobbyView.style.display = "none";
  roomView.style.display = "flex";
  document.getElementById("activeRoomTitle").textContent = room.topic;
  document.getElementById("activeRoomMeta").textContent = `${room.language} • ${room.level}`;
  document.getElementById("chatMessages").innerHTML = `<div class="chat-msg system">Welcome to ${room.topic}! Click any profile to spotlight or add friend.</div>`;

  try {
    localStream = await navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: true, noiseSuppression: true, autoGainControl: true } });
    document.getElementById("micBtn").classList.add("active");
    document.getElementById("micBtn").textContent = "🎤";
    startVolumeMeter(localStream);
  } catch (err) {
    document.getElementById("micBtn").classList.remove("active");
    document.getElementById("micBtn").textContent = "🔇";
  }

  socket.emit("join-room", { roomId: id, user: currentUser });
}

function backToLobby() {
  if (currentRoomId) socket.emit("leave-room", currentRoomId);
  roomView.style.display = "none";
  lobbyView.style.display = "block";
  currentRoomId = null;
  if (meterAnim) cancelAnimationFrame(meterAnim);
  if (audioCtx) { audioCtx.close(); audioCtx = null; }
  if (localStream) { localStream.getTracks().forEach(t => t.stop()); localStream = null; }
  Object.keys(peerConnections).forEach(id => { peerConnections[id].close(); delete peerConnections[id]; });
  document.querySelectorAll("audio").forEach(el => el.remove());
}

function toggleCtrl(id, onText, offText) {
  const btn = document.getElementById(id);
  const isActive = btn.classList.toggle("active");
  btn.textContent = isActive ? onText : offText;
  if (id === "micBtn" && localStream) localStream.getAudioTracks().forEach(t => t.enabled = isActive);
}

document.getElementById("chatForm").addEventListener("submit", (e) => {
  e.preventDefault();
  const input = document.getElementById("chatInput");
  const text = input.value.trim();
  if (!text || !currentRoomId) return;
  socket.emit("chat-message", { roomId: currentRoomId, user: currentUser.name, text });
  input.value = "";
});

socket.on("chat-message", ({ user, text }) => {
  const msg = document.createElement("div");
  msg.className = "chat-msg";
  msg.innerHTML = `<strong>${user}:</strong> ${text}`;
  const box = document.getElementById("chatMessages");
  box.appendChild(msg);
  box.scrollTop = box.scrollHeight;
});

expandLangsBtn.addEventListener("click", () => {
  const isCollapsed = filterTabs.classList.toggle("collapsed");
  expandLangsBtn.textContent = isCollapsed ? "▾ Expand" : "▴ Collapse";
});
searchInput.addEventListener("input", (e) => { searchQuery = e.target.value.toLowerCase(); renderRooms(); });
gridBtns.forEach(btn => btn.addEventListener("click", () => {
  gridBtns.forEach(b => b.classList.remove("active"));
  btn.classList.add("active");
  roomsContainer.className = `rooms-grid cols-${btn.dataset.cols}`;
}));

document.getElementById("openModalBtn").addEventListener("click", () => createModal.classList.add("show"));
document.getElementById("closeModalBtn").addEventListener("click", () => createModal.classList.remove("show"));
document.getElementById("settingsBtn").addEventListener("click", () => settingsModal.classList.add("show"));
function closeSettings() { showFullRooms = document.getElementById("showFullToggle").value === "yes"; settingsModal.classList.remove("show"); renderRooms(); }

document.getElementById("createRoomForm").addEventListener("submit", (e) => {
  e.preventDefault();
  const newRoom = {
    id: Date.now(), language: roomLangSelect.value, level: document.getElementById("roomLevel").value,
    topic: document.getElementById("roomTopic").value.trim(), maxUsers: Number(document.getElementById("roomMax").value),
    members: []
  };
  socket.emit("create-room", newRoom);
  document.getElementById("createRoomForm").reset();
  createModal.classList.remove("show");
});

socket.on("rooms-updated", (serverRooms) => {
  rooms = serverRooms;
  buildLanguageUI();
  renderRooms();
  if (currentRoomId) {
    const activeRoom = rooms.find(r => r.id == currentRoomId);
    if (activeRoom) renderRoomStage(activeRoom);
  }
});
