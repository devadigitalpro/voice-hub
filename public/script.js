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
let notifEnabled = true;

// ===== Safe Firebase Auth & Firestore Init =====
const auth = (typeof firebase !== "undefined" && firebase.auth) ? firebase.auth() : null;
const db = (typeof firebase !== "undefined" && firebase.firestore) ? firebase.firestore() : null;
const provider = (typeof firebase !== "undefined" && firebase.auth) ? new firebase.auth.GoogleAuthProvider() : null;

let currentUser = { uid: null, name: "Guest", email: "", initials: "GU", img: "https://i.pravatar.cc/120?img=11" };
let myFollowing = [];
let myFollowers = [];
let socialFilter = "all";
let socialSearch = "";
let friendsChatMsgs = [];

const loginBtn = document.getElementById("loginBtn");
const userPill = document.getElementById("userPill");
const userAvatarImg = document.getElementById("userAvatarImg");
const userNameText = document.getElementById("userNameText");
const profileDropdown = document.getElementById("profileDropdown");

const lobbyFabs = document.getElementById("lobbyFabs");
const socialFabBtn = document.getElementById("socialFabBtn");
const socialPanel = document.getElementById("socialPanel");
const closeSocialBtn = document.getElementById("closeSocialBtn");
const socialListContainer = document.getElementById("socialListContainer");
const socialSearchInput = document.getElementById("socialSearchInput");
const socialChatContent = document.getElementById("socialChatContent");
const socialChatForm = document.getElementById("socialChatForm");

const scrollFabBtn = document.getElementById("scrollFabBtn");
const scrollFabIcon = document.getElementById("scrollFabIcon");
const scrollTooltip = document.getElementById("scrollTooltip");
const logoutModal = document.getElementById("logoutModal");

// ===== Scroll To Top / Bottom FAB =====
function updateScrollFab() {
  const nearBottom = (window.innerHeight + window.scrollY) >= (document.body.offsetHeight - 120);
  if (nearBottom) {
    scrollFabIcon.innerHTML = `<polyline points="18 15 12 9 6 15"/>`;
    scrollTooltip.textContent = "Scroll To Top";
  } else {
    scrollFabIcon.innerHTML = `<polyline points="6 9 12 15 18 9"/>`;
    scrollTooltip.textContent = "Scroll To Bottom";
  }
}
window.addEventListener("scroll", updateScrollFab);
scrollFabBtn.addEventListener("click", () => {
  const nearBottom = (window.innerHeight + window.scrollY) >= (document.body.offsetHeight - 120);
  window.scrollTo({ top: nearBottom ? 0 : document.body.scrollHeight, behavior: "smooth" });
});

// ===== Auth & Profile Dropdown =====
if (loginBtn && auth && provider) {
  loginBtn.addEventListener("click", () => {
    auth.signInWithPopup(provider).catch(err => alert("Login error: " + err.message));
  });
}

if (userPill && profileDropdown) {
  userPill.addEventListener("click", (e) => {
    e.stopPropagation();
    profileDropdown.classList.toggle("open");
  });
}

document.addEventListener("click", (e) => {
  if (profileDropdown && !profileDropdown.contains(e.target) && !userPill.contains(e.target)) {
    profileDropdown.classList.remove("open");
  }
});

document.getElementById("copyIdBtn").addEventListener("click", () => {
  if (!currentUser.uid) return;
  navigator.clipboard.writeText(currentUser.uid.slice(0, 12).toUpperCase());
  const btn = document.getElementById("copyIdBtn");
  btn.textContent = "Copied!";
  setTimeout(() => (btn.textContent = "Copy ID"), 1500);
});

// ===== Logout Confirmation Modal =====
document.getElementById("openLogoutConfirmBtn").addEventListener("click", () => {
  profileDropdown.classList.remove("open");
  logoutModal.classList.add("show");
});
document.getElementById("cancelLogoutBtn").addEventListener("click", () => logoutModal.classList.remove("show"));
document.getElementById("confirmLogoutBtn").addEventListener("click", () => {
  logoutModal.classList.remove("show");
  if (auth) auth.signOut();
});

// ===== Social Panel Controls =====
function openSocialFromMenu() {
  profileDropdown.classList.remove("open");
  socialPanel.classList.add("open");
}
socialFabBtn.addEventListener("click", () => socialPanel.classList.toggle("open"));
closeSocialBtn.addEventListener("click", () => socialPanel.classList.remove("open"));

document.querySelectorAll(".social-tab").forEach(tab => {
  tab.addEventListener("click", () => {
    document.querySelectorAll(".social-tab").forEach(t => t.classList.remove("active"));
    tab.classList.add("active");
    const isPeople = tab.dataset.tab === "people";
    document.getElementById("socialPeopleView").style.display = isPeople ? "flex" : "none";
    document.getElementById("socialChatView").style.display = isPeople ? "none" : "flex";
    if (!isPeople) renderSocialChat();
  });
});

document.querySelectorAll('input[name="socialFilter"]').forEach(radio => {
  radio.addEventListener("change", (e) => { socialFilter = e.target.value; renderSocialList(); });
});
socialSearchInput.addEventListener("input", (e) => { socialSearch = e.target.value.toLowerCase(); renderSocialList(); });

function getMutualFriends() { return myFollowing.filter(f => myFollowers.includes(f.uid)); }
function updateProfileStats() {
  const mutual = getMutualFriends();
  document.getElementById("pdFollowers").textContent = myFollowers.length;
  document.getElementById("pdFriends").textContent = mutual.length;
  document.getElementById("pdFollowing").textContent = myFollowing.length;
}

if (auth) {
  auth.onAuthStateChanged(async (user) => {
    if (user) {
      currentUser = {
        uid: user.uid,
        name: user.displayName || "User",
        email: user.email || "",
        initials: (user.displayName || "U").slice(0, 2).toUpperCase(),
        img: user.photoURL || "https://i.pravatar.cc/120?img=11"
      };
      loginBtn.style.display = "none";
      userPill.style.display = "flex";
      userAvatarImg.src = currentUser.img;
      userNameText.textContent = currentUser.name;

      document.getElementById("pdAvatar").src = currentUser.img;
      document.getElementById("pdUserId").textContent = currentUser.uid.slice(0, 12).toUpperCase();
      document.getElementById("pdName").textContent = "Name: " + currentUser.name;
      document.getElementById("pdEmail").textContent = "Email: " + currentUser.email;

      if (db) {
        try {
          await db.collection("users").doc(user.uid).set({
            uid: user.uid, name: currentUser.name, initials: currentUser.initials, img: currentUser.img,
            lastSeen: firebase.firestore.FieldValue.serverTimestamp()
          }, { merge: true });
          await loadSocialData();
        } catch (err) { console.error("Firestore error:", err); }
      }
    } else {
      currentUser = { uid: null, name: "Guest", email: "", initials: "GU", img: "https://i.pravatar.cc/120?img=11" };
      myFollowing = []; myFollowers = [];
      loginBtn.style.display = "inline-block";
      userPill.style.display = "none";
      profileDropdown.classList.remove("open");
      updateProfileStats(); renderSocialList(); renderSocialChat();
    }
  });
}

async function loadSocialData() {
  if (!db || !currentUser.uid) return;
  try {
    const doc = await db.collection("users").doc(currentUser.uid).get();
    const data = doc.exists ? doc.data() : {};
    myFollowing = Array.isArray(data.following) ? data.following : (Array.isArray(data.friends) ? data.friends : []);
    myFollowers = Array.isArray(data.followers) ? data.followers : [];
    updateProfileStats(); renderSocialList(); renderSocialChat();
  } catch (err) { console.error("Load social error:", err); }
}

function renderSocialList() {
  if (!currentUser.uid) {
    socialListContainer.innerHTML = `<div class="empty-hint-box">Please Sign in with Google to view your Following &amp; Friends list.</div>`;
    return;
  }
  const mutual = getMutualFriends();
  let list = [];
  if (socialFilter === "all") list = myFollowing;
  else if (socialFilter === "friends") list = mutual;
  else if (socialFilter === "following") list = myFollowing.filter(f => !myFollowers.includes(f.uid));
  if (socialSearch) list = list.filter(u => (u.name || "").toLowerCase().includes(socialSearch));

  if (list.length === 0) {
    socialListContainer.innerHTML = socialFilter === "friends"
      ? `<div class="empty-hint-box">You have no one in your friend list.<strong>To be friend with someone, both of you must be following each other.</strong></div>`
      : `<div class="empty-hint-box">No users found here yet. Join a room and click "+ Follow" on a profile!</div>`;
    return;
  }
  socialListContainer.innerHTML = list.map(f => `
    <div class="social-item">
      <div class="social-item-left"><img src="${f.img}" onerror="this.src='https://i.pravatar.cc/100?img=11'" /><span>${f.name}</span></div>
      <button class="btn-unfollow" onclick="unfollowUser('${f.uid}')">Unfollow</button>
    </div>`).join("");
}

function renderSocialChat() {
  const mutual = getMutualFriends();
  if (!currentUser.uid || mutual.length === 0) {
    socialChatForm.style.display = "none";
    socialChatContent.innerHTML = `<div class="empty-hint-box">You have no one in your friend list.<strong>To be friend with someone, both of you must be following each other.</strong></div>`;
    return;
  }
  socialChatForm.style.display = "flex";
  socialChatContent.innerHTML = friendsChatMsgs.length === 0
    ? `<div class="chat-msg system">Start chatting with your mutual friends!</div>`
    : friendsChatMsgs.map(m => `<div class="chat-msg"><strong>${m.user}:</strong> ${m.text}</div>`).join("");
}

async function followUser(member) {
  if (!currentUser.uid) { alert("Please Sign in with Google to follow users!"); return; }
  if (!db || member.uid === currentUser.uid || myFollowing.some(f => f.uid === member.uid)) return;
  myFollowing.push({ uid: member.uid, name: member.name || member.initials, img: member.img });
  await db.collection("users").doc(currentUser.uid).set({ following: myFollowing }, { merge: true });
  await db.collection("users").doc(member.uid).set({ followers: firebase.firestore.FieldValue.arrayUnion(currentUser.uid) }, { merge: true });
  updateProfileStats(); renderSocialList(); renderSocialChat();
}

async function unfollowUser(uid) {
  if (!db || !currentUser.uid) return;
  myFollowing = myFollowing.filter(f => f.uid !== uid);
  await db.collection("users").doc(currentUser.uid).set({ following: myFollowing }, { merge: true });
  await db.collection("users").doc(uid).set({ followers: firebase.firestore.FieldValue.arrayRemove(currentUser.uid) }, { merge: true });
  updateProfileStats(); renderSocialList(); renderSocialChat();
}

socialChatForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const input = document.getElementById("socialChatInput");
  const text = input.value.trim();
  if (!text) return;
  friendsChatMsgs.push({ user: currentUser.name, text });
  renderSocialChat();
  input.value = "";
});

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
        ${isFull ? "This group is full." : "Join and talk now"}
      </button>`;
    roomsContainer.appendChild(card);
  });
}

function spotlightMember(member, color, tileEl) {
  document.querySelectorAll(".strip-tile").forEach(t => t.classList.remove("selected"));
  if (tileEl) tileEl.classList.add("selected");

  const isMe = (member.socketId && member.socketId === socket.id) || (currentUser.uid && member.uid === currentUser.uid);
  const isFollowing = myFollowing.some(f => f.uid === member.uid);
  const friendBtnHTML = (!isMe && member.uid)
    ? `<button class="btn-add-friend ${isFollowing ? 'added' : ''}" id="spotFriendBtn">${isFollowing ? 'Following' : '+ Follow'}</button>`
    : "";

  document.getElementById("spotlightArea").innerHTML = `
    <div class="spotlight-card">
      <img src="${member.img}" class="spotlight-avatar" onerror="this.style.display='none'; this.nextElementSibling.style.display='flex';" />
      <div class="spotlight-fallback" style="display:none; background:${color};">${member.initials}</div>
      <div class="spotlight-name">${member.name || member.initials}</div>
      ${friendBtnHTML}
    </div>`;

  const btn = document.getElementById("spotFriendBtn");
  if (btn && !isFollowing) {
    btn.onclick = async () => { await followUser(member); btn.textContent = "Following"; btn.classList.add("added"); };
  }
}

function renderRoomStage(membersList) {
  const strip = document.getElementById("stageMembers");
  strip.innerHTML = "";
  const list = (membersList && membersList.length > 0) ? membersList : [
    { socketId: socket.id, uid: currentUser.uid, name: currentUser.name, initials: currentUser.initials, img: currentUser.img }
  ];

  list.forEach((m, idx) => {
    const color = avatarColors[idx % avatarColors.length];
    const isMe = (m.socketId && m.socketId === socket.id) || (currentUser.uid && m.uid === currentUser.uid);
    const tile = document.createElement("div");
    tile.className = "strip-tile";
    tile.innerHTML = `
      <img src="${m.img}" onerror="this.style.display='none'; this.nextElementSibling.style.display='flex';" />
      <div class="strip-fallback" style="display:none; background:${color};">${m.initials}</div>
      <span class="strip-name">${m.name || m.initials}</span>
      <div class="eq-bars" ${isMe ? 'id="my-eq-bars"' : ""}>
        <div class="eq-bar"></div><div class="eq-bar"></div><div class="eq-bar"></div>
      </div>`;
    tile.onclick = () => spotlightMember(m, color, tile);
    strip.appendChild(tile);
    if (idx === 0) spotlightMember(m, color, tile);
  });
}

// Upgraded Multi-Bar Animated Equalizer
function startVolumeMeter(stream) {
  audioCtx = new (window.AudioContext || window.webkitAudioContext)();
  analyser = audioCtx.createAnalyser();
  const source = audioCtx.createMediaStreamSource(stream);
  source.connect(analyser);
  analyser.fftSize = 64;
  const dataArray = new Uint8Array(analyser.frequencyBinCount);

  function updateMeter() {
    analyser.getByteFrequencyData(dataArray);
    const eq = document.getElementById("my-eq-bars");
    if (eq) {
      const bars = eq.querySelectorAll(".eq-bar");
      bars.forEach((bar, i) => {
        const val = dataArray[i * 3 + 1] || 0;
        const h = Math.max(4, Math.min(16, Math.round(val / 14)));
        bar.style.height = h + "px";
      });
    }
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
  // Hide Scroll & Social Floating Buttons while inside a room
  if (lobbyFabs) lobbyFabs.style.display = "none";
  if (socialPanel) socialPanel.classList.remove("open");

  document.getElementById("activeRoomTitle").textContent = room.topic;
  document.getElementById("activeRoomMeta").textContent = `${room.language} • ${room.level}`;
  document.getElementById("chatMessages").innerHTML = `<div class="chat-msg system">Welcome to ${room.topic}! Click any profile below to spotlight or follow.</div>`;

  // Immediately render your own profile so bottom strip is NEVER blank
  renderRoomStage(room.members);

  try {
    localStream = await navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: true, noiseSuppression: true, autoGainControl: true } });
    document.getElementById("micBtn").classList.add("active");
    startVolumeMeter(localStream);
  } catch (err) {
    document.getElementById("micBtn").classList.remove("active");
  }

  socket.emit("join-room", { roomId: id, user: currentUser });
}

function backToLobby() {
  if (currentRoomId) socket.emit("leave-room", currentRoomId);
  roomView.style.display = "none";
  lobbyView.style.display = "block";
  // Show Scroll & Social Floating Buttons again in lobby
  if (lobbyFabs) lobbyFabs.style.display = "flex";
  currentRoomId = null;
  if (meterAnim) cancelAnimationFrame(meterAnim);
  if (audioCtx) { audioCtx.close(); audioCtx = null; }
  if (localStream) { localStream.getTracks().forEach(t => t.stop()); localStream = null; }
  Object.keys(peerConnections).forEach(id => { peerConnections[id].close(); delete peerConnections[id]; });
  document.querySelectorAll("audio").forEach(el => el.remove());
}

function toggleMic() {
  const btn = document.getElementById("micBtn");
  const isActive = btn.classList.toggle("active");
  if (localStream) localStream.getAudioTracks().forEach(t => t.enabled = isActive);
  document.getElementById("micIcon").style.opacity = isActive ? "1" : "0.4";
}

function toggleBtnActive(id) { document.getElementById(id).classList.toggle("active"); }
function toggleFullscreen() {
  if (!document.fullscreenElement) document.documentElement.requestFullscreen().catch(() => {});
  else document.exitFullscreen();
}

// Rich Chat Toolbar Functions
function toggleEmojiPicker() {
  const ep = document.getElementById("emojiPicker");
  ep.style.display = ep.style.display === "none" ? "flex" : "none";
}
function insertEmoji(emoji) {
  const input = document.getElementById("chatInput");
  input.value += emoji;
  input.focus();
  document.getElementById("emojiPicker").style.display = "none";
}
function insertAiPrompt() {
  const prompts = [
    "Let's discuss: What is one skill you want to master this year?",
    "Speaking topic: Describe your favorite movie in 3 sentences.",
    "Quick game: Two truths and a lie!"
  ];
  const input = document.getElementById("chatInput");
  input.value = prompts[Math.floor(Math.random() * prompts.length)];
  input.focus();
}
function sendQuickNote(text) {
  const msg = document.createElement("div");
  msg.className = "chat-msg system";
  msg.textContent = text;
  const box = document.getElementById("chatMessages");
  box.appendChild(msg);
  box.scrollTop = box.scrollHeight;
}
function toggleNotif() {
  notifEnabled = !notifEnabled;
  document.getElementById("notifBtn").style.opacity = notifEnabled ? "1" : "0.4";
}
document.getElementById("photoInput").addEventListener("change", (e) => {
  const file = e.target.files[0];
  if (file) sendQuickNote(`Selected photo: ${file.name}`);
});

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
document.getElementById("settingsBtn").addEventListener("click", openSettings);
function openSettings() { profileDropdown.classList.remove("open"); settingsModal.classList.add("show"); }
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
    if (activeRoom) renderRoomStage(activeRoom.members);
  }
});
