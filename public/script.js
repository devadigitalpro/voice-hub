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

// Fallback rooms matching server.js exactly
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
  { id: 1, isPermanent: true, isDummy: false, owner: "VoiceHub Admin", language: "Tamil", level: "Any Level", topic: "Live Tamil Voice Practice", maxUsers: 8, members: [] },
  { id: 2, isPermanent: true, isDummy: false, owner: "VoiceHub Admin", language: "English", level: "Any Level", topic: "Live English Voice Practice", maxUsers: 8, members: [] }
];

let selectedLang = "All";
let searchQuery = "";
let showFullRooms = true;
let notifEnabled = true;

// ===== Safe Firebase Init =====
const auth = (typeof firebase !== "undefined" && firebase.auth) ? firebase.auth() : null;
const db = (typeof firebase !== "undefined" && firebase.firestore) ? firebase.firestore() : null;
const provider = (typeof firebase !== "undefined" && firebase.auth) ? new firebase.auth.GoogleAuthProvider() : null;

let currentUser = { uid: null, name: "Guest", email: "", initials: "GU", img: "https://i.pravatar.cc/120?img=11" };
let myFollowing = [];
let myFollowers = [];
let socialFilter = "all";
let socialSearch = "";
let friendsChatMsgs = [];
let unsubscribeFriendsChat = null;

// Safe DOM getters
const $ = (id) => document.getElementById(id);

function setScrollArrow(isUp) {
  const btn = $("scrollFabBtn");
  const tip = $("scrollTooltip");
  if (!btn) return;
  btn.innerHTML = isUp
    ? `<svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><polyline points="18 15 12 9 6 15"/></svg>`
    : `<svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><polyline points="6 9 12 15 18 9"/></svg>`;
  if (tip) tip.textContent = isUp ? "Scroll To Top" : "Scroll To Bottom";
}
window.addEventListener("scroll", () => setScrollArrow((window.innerHeight + window.scrollY) >= (document.body.offsetHeight - 120)));
if ($("scrollFabBtn")) {
  setScrollArrow(false);
  $("scrollFabBtn").addEventListener("click", () => {
    const nearBottom = (window.innerHeight + window.scrollY) >= (document.body.offsetHeight - 120);
    window.scrollTo({ top: nearBottom ? 0 : document.body.scrollHeight, behavior: "smooth" });
  });
}

if ($("loginBtn") && auth && provider) $("loginBtn").addEventListener("click", () => auth.signInWithPopup(provider).catch(err => alert("Login error: " + err.message)));
if ($("userPill") && $("profileDropdown")) $("userPill").addEventListener("click", (e) => { e.stopPropagation(); $("profileDropdown").classList.toggle("open"); });
document.addEventListener("click", (e) => {
  if ($("profileDropdown") && !$("profileDropdown").contains(e.target) && $("userPill") && !$("userPill").contains(e.target)) $("profileDropdown").classList.remove("open");
});

if ($("copyIdBtn")) $("copyIdBtn").addEventListener("click", () => {
  if (!currentUser.uid) return;
  navigator.clipboard.writeText(currentUser.uid.slice(0, 12).toUpperCase());
  $("copyIdBtn").textContent = "Copied!"; setTimeout(() => ($("copyIdBtn").textContent = "Copy ID"), 1500);
});

if ($("openLogoutConfirmBtn")) $("openLogoutConfirmBtn").addEventListener("click", () => { $("profileDropdown")?.classList.remove("open"); $("logoutModal")?.classList.add("show"); });
if ($("cancelLogoutBtn")) $("cancelLogoutBtn").addEventListener("click", () => $("logoutModal")?.classList.remove("show"));
if ($("confirmLogoutBtn")) $("confirmLogoutBtn").addEventListener("click", () => { $("logoutModal")?.classList.remove("show"); if (auth) auth.signOut(); });

function openSocialFromMenu() { $("profileDropdown")?.classList.remove("open"); $("socialPanel")?.classList.add("open"); }
if ($("socialFabBtn")) $("socialFabBtn").addEventListener("click", () => $("socialPanel")?.classList.toggle("open"));
if ($("closeSocialBtn")) $("closeSocialBtn").addEventListener("click", () => $("socialPanel")?.classList.remove("open"));

document.querySelectorAll(".social-tab").forEach(tab => {
  tab.addEventListener("click", () => {
    document.querySelectorAll(".social-tab").forEach(t => t.classList.remove("active"));
    tab.classList.add("active");
    const isPeople = tab.dataset.tab === "people";
    if ($("socialPeopleView")) $("socialPeopleView").style.display = isPeople ? "flex" : "none";
    if ($("socialChatView")) $("socialChatView").style.display = isPeople ? "none" : "flex";
    if (!isPeople) renderSocialChat();
  });
});

document.querySelectorAll('input[name="socialFilter"]').forEach(r => r.addEventListener("change", (e) => { socialFilter = e.target.value; renderSocialList(); }));
if ($("socialSearchInput")) $("socialSearchInput").addEventListener("input", (e) => { socialSearch = e.target.value.toLowerCase(); renderSocialList(); });

function getMutualFriends() { return myFollowing.filter(f => myFollowers.includes(f.uid)); }
function updateProfileStats() {
  if ($("pdFollowers")) $("pdFollowers").textContent = myFollowers.length;
  if ($("pdFriends")) $("pdFriends").textContent = getMutualFriends().length;
  if ($("pdFollowing")) $("pdFollowing").textContent = myFollowing.length;
}

function startFriendsChatListener() {
  if (!db) return;
  if (unsubscribeFriendsChat) unsubscribeFriendsChat();
  unsubscribeFriendsChat = db.collection("friendsChat").orderBy("createdAt", "asc").limitToLast(50).onSnapshot((snap) => {
    friendsChatMsgs = snap.docs.map(d => d.data());
    renderSocialChat();
  }, (err) => console.error("Friends chat error:", err));
}

if (auth) {
  auth.onAuthStateChanged(async (user) => {
    if (user) {
      currentUser = {
        uid: user.uid, name: user.displayName || "User", email: user.email || "",
        initials: (user.displayName || "U").slice(0, 2).toUpperCase(),
        img: user.photoURL || "https://i.pravatar.cc/120?img=11"
      };
      if ($("loginBtn")) $("loginBtn").style.display = "none";
      if ($("userPill")) $("userPill").style.display = "flex";
      if ($("userAvatarImg")) $("userAvatarImg").src = currentUser.img;
      if ($("userNameText")) $("userNameText").textContent = currentUser.name;
      if ($("pdAvatar")) $("pdAvatar").src = currentUser.img;
      if ($("pdUserId")) $("pdUserId").textContent = currentUser.uid.slice(0, 12).toUpperCase();
      if ($("pdName")) $("pdName").textContent = "Name: " + currentUser.name;
      if ($("pdEmail")) $("pdEmail").textContent = "Email: " + currentUser.email;
      if (db) {
        try {
          await db.collection("users").doc(user.uid).set({ uid: user.uid, name: currentUser.name, initials: currentUser.initials, img: currentUser.img, lastSeen: firebase.firestore.FieldValue.serverTimestamp() }, { merge: true });
          const doc = await db.collection("users").doc(user.uid).get();
          const data = doc.exists ? doc.data() : {};
          myFollowing = Array.isArray(data.following) ? data.following : (Array.isArray(data.friends) ? data.friends : []);
          myFollowers = Array.isArray(data.followers) ? data.followers : [];
          updateProfileStats(); renderSocialList(); renderRoomFriends(); renderSocialChat();
          startFriendsChatListener();
        } catch (err) { console.error("Firestore error:", err); }
      }
    } else {
      if (unsubscribeFriendsChat) { unsubscribeFriendsChat(); unsubscribeFriendsChat = null; }
      currentUser = { uid: null, name: "Guest", email: "", initials: "GU", img: "https://i.pravatar.cc/120?img=11" };
      myFollowing = []; myFollowers = []; friendsChatMsgs = [];
      if ($("loginBtn")) $("loginBtn").style.display = "inline-block";
      if ($("userPill")) $("userPill").style.display = "none";
      $("profileDropdown")?.classList.remove("open");
      updateProfileStats(); renderSocialList(); renderRoomFriends(); renderSocialChat();
    }
  });
}

function renderSocialList() {
  const el = $("socialListContainer"); if (!el) return;
  if (!currentUser.uid) { el.innerHTML = `<div class="empty-hint-box">Please Sign in with Google to view your Following &amp; Friends list.</div>`; return; }
  const mutual = getMutualFriends();
  let list = socialFilter === "friends" ? mutual : socialFilter === "following" ? myFollowing.filter(f => !myFollowers.includes(f.uid)) : myFollowing;
  if (socialSearch) list = list.filter(u => (u.name || "").toLowerCase().includes(socialSearch));
  if (list.length === 0) {
    el.innerHTML = socialFilter === "friends"
      ? `<div class="empty-hint-box">You have no one in your friend list.<strong>To be friend with someone, both of you must be following each other.</strong></div>`
      : `<div class="empty-hint-box">No users found here yet.</div>`;
    return;
  }
  el.innerHTML = list.map(f => `<div class="social-item"><div class="social-item-left"><img src="${f.img}" onerror="this.src='https://i.pravatar.cc/100?img=11'" /><span>${f.name}</span></div><button class="btn-unfollow" onclick="unfollowUser('${f.uid}')">Unfollow</button></div>`).join("");
}

function renderRoomFriends() {
  const el = $("roomFriendsList"); if (!el) return;
  const mutual = getMutualFriends();
  if (!currentUser.uid || mutual.length === 0) { el.innerHTML = `<div class="empty-hint-box">You have no friends yet.<strong>Mutual following is required.</strong></div>`; return; }
  el.innerHTML = mutual.map(f => `<div class="social-item"><div class="social-item-left"><img src="${f.img}" onerror="this.src='https://i.pravatar.cc/100?img=11'" /><span>${f.name}</span></div><button class="btn-unfollow" onclick="unfollowUser('${f.uid}')">Unfollow</button></div>`).join("");
}

function renderSocialChat() {
  const content = $("socialChatContent"), form = $("socialChatForm"); if (!content || !form) return;
  if (!currentUser.uid || getMutualFriends().length === 0) {
    form.style.display = "none";
    content.innerHTML = `<div class="empty-hint-box">You have no one in your friend list.<strong>To be friend with someone, both of you must be following each other.</strong></div>`;
    return;
  }
  form.style.display = "flex";
  content.innerHTML = friendsChatMsgs.length === 0
    ? `<div class="chat-msg system">Start chatting with your mutual friends!</div>`
    : friendsChatMsgs.map(m => `<div class="chat-msg"><strong>${m.user}:</strong> ${m.text}</div>`).join("");
  content.scrollTop = content.scrollHeight;
}

async function followUser(member) {
  if (!currentUser.uid || !db || member.uid === currentUser.uid || myFollowing.some(f => f.uid === member.uid)) return;
  myFollowing.push({ uid: member.uid, name: member.name || member.initials, img: member.img });
  await db.collection("users").doc(currentUser.uid).set({ following: myFollowing }, { merge: true });
  await db.collection("users").doc(member.uid).set({ followers: firebase.firestore.FieldValue.arrayUnion(currentUser.uid) }, { merge: true });
  updateProfileStats(); renderSocialList(); renderRoomFriends(); renderSocialChat();
}

async function unfollowUser(uid) {
  if (!db || !currentUser.uid) return;
  myFollowing = myFollowing.filter(f => f.uid !== uid);
  await db.collection("users").doc(currentUser.uid).set({ following: myFollowing }, { merge: true });
  await db.collection("users").doc(uid).set({ followers: firebase.firestore.FieldValue.arrayRemove(currentUser.uid) }, { merge: true });
  updateProfileStats(); renderSocialList(); renderRoomFriends(); renderSocialChat();
}

if ($("socialChatForm")) {
  $("socialChatForm").addEventListener("submit", async (e) => {
    e.preventDefault();
    const input = $("socialChatInput"); const text = input?.value.trim(); if (!text || !currentUser.uid) return;
    input.value = "";
    if (db) await db.collection("friendsChat").add({ uid: currentUser.uid, user: currentUser.name, text, createdAt: firebase.firestore.FieldValue.serverTimestamp() });
  });
}

// ===== Socket.io & Real Audio / Video =====
const socket = (typeof io !== "undefined") ? io() : null;
let currentRoomId = null, localStream = null, localVideoStream = null, screenStream = null;
let isCamOn = false, isScreenSharing = false;
let audioCtx = null, analyser = null, meterAnim = null;
const peerConnections = {}, remoteVideoStreams = {};

function buildLanguageUI() {
  const tabs = $("filterTabs"), sel = $("roomLang"); if (!tabs || !sel) return;
  tabs.innerHTML = ""; sel.innerHTML = "";
  const allTab = document.createElement("button");
  allTab.className = `tab ${selectedLang === "All" ? "active" : ""}`;
  allTab.textContent = `All (${rooms.length})`; allTab.onclick = () => selectLanguage("All");
  tabs.appendChild(allTab);

  ALL_LANGUAGES.forEach(lang => {
    const count = rooms.filter(r => r.language === lang).length;
    const tab = document.createElement("button");
    tab.className = `tab ${selectedLang === lang ? "active" : ""}`;
    tab.textContent = count > 0 ? `${lang} (${count})` : lang;
    tab.onclick = () => selectLanguage(lang);
    tabs.appendChild(tab);
    const opt = document.createElement("option"); opt.value = lang; opt.textContent = lang; sel.appendChild(opt);
  });
}

function selectLanguage(lang) { selectedLang = lang; buildLanguageUI(); renderRooms(); }

function openRoomInfoModal(id) {
  const r = rooms.find(x => x.id == id); if (!r) return;
  if ($("infoModalTitle")) $("infoModalTitle").textContent = r.topic;
  if ($("infoModalBody")) $("infoModalBody").innerHTML = `<p><strong>Language:</strong> ${r.language} (${r.level})</p><p><strong>Room Owner:</strong> ${r.owner || "VoiceHub Admin"}</p><p><strong>Members:</strong> ${r.members.length} / ${r.maxUsers}</p>`;
  $("roomInfoModal")?.classList.add("show");
}

function renderRooms() {
  const container = $("roomsContainer"); if (!container) return;
  container.innerHTML = "";
  const filtered = rooms.filter(room => {
    const isFull = room.isDummy || room.members.length >= room.maxUsers;
    if (!showFullRooms && isFull) return false;
    return (selectedLang === "All" || room.language === selectedLang) &&
      (room.topic.toLowerCase().includes(searchQuery) || room.language.toLowerCase().includes(searchQuery) || room.level.toLowerCase().includes(searchQuery));
  });

  if (filtered.length === 0) {
    container.innerHTML = `<p style="color:#94a3b8; grid-column:1/-1; text-align:center; padding:30px;">No rooms found. Create a new group!</p>`;
    return;
  }

  filtered.forEach(room => {
    const isFull = room.isDummy || room.members.length >= room.maxUsers;
    let avatarsHTML = "";
    room.members.forEach((m, idx) => {
      const color = avatarColors[idx % avatarColors.length];
      avatarsHTML += `<div class="member-slot"><img src="${m.img}" alt="${m.initials}" class="avatar-img-circle" onerror="this.style.display='none'; this.nextElementSibling.style.display='flex';" /><div class="avatar-fallback-circle" style="display:none; background:${color};">${m.initials}</div><span class="likes-count">♥ ${m.likes || 0}</span></div>`;
    });
    for (let i = 0; i < Math.max(0, room.maxUsers - room.members.length); i++) avatarsHTML += `<div class="avatar-empty"></div>`;

    const card = document.createElement("div"); card.className = "room-card";
    card.innerHTML = `
      <div>
        <div class="card-header">
          <div class="card-title-group"><div class="mini-ring"></div><div><span class="card-lang">${room.language}</span><span class="card-level">${room.level}</span></div></div>
          <button class="card-gear-btn" title="Room Info" onclick="openRoomInfoModal(${room.id})">⚙</button>
        </div>
        <div class="card-topic">${room.topic}</div>
        <div class="avatars-row">${avatarsHTML}</div>
      </div>
      <button class="btn-join-dashed" ${isFull ? "disabled" : `onclick="joinRoom(${room.id})"`}>${isFull ? "This group is full." : "Join and talk now"}</button>`;
    container.appendChild(card);
  });
}

function showVideoInSpotlight(stream, label, muted = true) {
  const area = $("spotlightArea"); if (!area) return;
  area.innerHTML = `<video class="spotlight-video" id="spotlightLiveVideo" autoplay playsinline ${muted ? "muted" : ""}></video><div style="font-size:13px; color:#7dd3fc; font-weight:600; margin-top:4px;">${label}</div>`;
  if ($("spotlightLiveVideo")) $("spotlightLiveVideo").srcObject = stream;
}

function spotlightMember(member, color, tileEl) {
  document.querySelectorAll(".strip-tile").forEach(t => t.classList.remove("selected"));
  if (tileEl) tileEl.classList.add("selected");
  const isMe = (socket && member.socketId === socket.id) || (currentUser.uid && member.uid === currentUser.uid);
  if (isMe && isScreenSharing && screenStream) return showVideoInSpotlight(screenStream, `${currentUser.name} (Screen Share)`, true);
  if (isMe && isCamOn && localVideoStream) return showVideoInSpotlight(localVideoStream, `${currentUser.name} (Camera)`, true);
  if (!isMe && member.socketId && remoteVideoStreams[member.socketId]) return showVideoInSpotlight(remoteVideoStreams[member.socketId], `${member.name} (Live Video)`, false);

  const isFollowing = myFollowing.some(f => f.uid === member.uid);
  const friendBtn = (!isMe && member.uid) ? `<button class="btn-add-friend ${isFollowing ? 'added' : ''}" id="spotFriendBtn">${isFollowing ? 'Following' : '+ Follow'}</button>` : "";
  if ($("spotlightArea")) {
    $("spotlightArea").innerHTML = `<div class="spotlight-card"><img src="${member.img}" class="spotlight-avatar" onerror="this.style.display='none'; this.nextElementSibling.style.display='flex';" /><div class="spotlight-fallback" style="display:none; background:${color};">${member.initials}</div><div class="spotlight-name">${member.name || member.initials}</div>${friendBtn}</div>`;
    if ($("spotFriendBtn") && !isFollowing) $("spotFriendBtn").onclick = async () => { await followUser(member); $("spotFriendBtn").textContent = "Following"; $("spotFriendBtn").classList.add("added"); };
  }
}

function renderRoomStage(membersList) {
  const strip = $("stageMembers"); if (!strip) return;
  strip.innerHTML = "";
  const list = (membersList && membersList.length > 0) ? membersList : [{ socketId: socket?.id || "me", uid: currentUser.uid, name: currentUser.name, initials: currentUser.initials, img: currentUser.img }];
  list.forEach((m, idx) => {
    const color = avatarColors[idx % avatarColors.length];
    const isMe = (socket && m.socketId === socket.id) || (currentUser.uid && m.uid === currentUser.uid);
    const tile = document.createElement("div"); tile.className = "strip-tile";
    tile.innerHTML = `<img src="${m.img}" onerror="this.style.display='none'; this.nextElementSibling.style.display='flex';" /><div class="strip-fallback" style="display:none; background:${color};">${m.initials}</div><span class="strip-name">${m.name || m.initials}</span><div class="eq-bars" ${isMe ? 'id="my-eq-bars"' : ""}><div class="eq-bar"></div><div class="eq-bar"></div><div class="eq-bar"></div></div>`;
    tile.onclick = () => spotlightMember(m, color, tile);
    strip.appendChild(tile);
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
      $("my-eq-bars")?.querySelectorAll(".eq-bar").forEach((b, i) => b.style.height = Math.max(4, Math.min(16, Math.round((data[i * 3 + 1] || 0) / 14))) + "px");
      meterAnim = requestAnimationFrame(tick);
    };
    tick();
  } catch (e) {}
}

async function toggleCamera() {
  if (!isCamOn) {
    try {
      localVideoStream = await navigator.mediaDevices.getUserMedia({ video: true });
      isCamOn = true; $("camBtn")?.classList.add("active");
      showVideoInSpotlight(localVideoStream, `${currentUser.name} (Camera)`, true);
      Object.values(peerConnections).forEach(pc => pc.addTrack(localVideoStream.getVideoTracks()[0], localVideoStream));
      await renegotiatePeers();
    } catch (e) { alert("Camera error: " + e.message); }
  } else stopCamera();
}
function stopCamera() {
  localVideoStream?.getTracks().forEach(t => t.stop()); localVideoStream = null; isCamOn = false; $("camBtn")?.classList.remove("active");
}
async function toggleScreenShare() {
  if (!isScreenSharing) {
    try {
      screenStream = await navigator.mediaDevices.getDisplayMedia({ video: true, audio: true });
      isScreenSharing = true; $("shareBtn")?.classList.add("active");
      showVideoInSpotlight(screenStream, `${currentUser.name} (Screen Share)`, true);
      screenStream.getTracks().forEach(t => { Object.values(peerConnections).forEach(pc => pc.addTrack(t, screenStream)); t.onended = () => stopScreenShare(); });
      await renegotiatePeers();
    } catch (e) {}
  } else stopScreenShare();
}
function stopScreenShare() {
  screenStream?.getTracks().forEach(t => t.stop()); screenStream = null; isScreenSharing = false; $("shareBtn")?.classList.remove("active");
}

async function renegotiatePeers() {
  if (!socket) return;
  for (const [targetId, pc] of Object.entries(peerConnections)) {
    const offer = await pc.createOffer(); await pc.setLocalDescription(offer);
    socket.emit("webrtc-offer", { targetId, offer });
  }
}

function createPeerConnection(targetId) {
  const pc = new RTCPeerConnection({
    iceServers: [
      { urls: "stun:stun.l.google.com:19302" },
      { urls: "stun:stun1.l.google.com:19302" },
      { urls: "stun:stun.cloudflare.com:3478" }
    ]
  });
  localStream?.getTracks().forEach(t => pc.addTrack(t, localStream));
  localVideoStream?.getTracks().forEach(t => pc.addTrack(t, localVideoStream));
  screenStream?.getTracks().forEach(t => pc.addTrack(t, screenStream));
  pc.onicecandidate = (e) => { if (e.candidate && socket) socket.emit("webrtc-ice-candidate", { targetId, candidate: e.candidate }); };
  pc.ontrack = (e) => {
    if (e.track.kind === "video") {
      remoteVideoStreams[targetId] = e.streams[0];
      showVideoInSpotlight(e.streams[0], "Live Video / Screen", false);
    } else {
      let a = $(`audio-${targetId}`);
      if (!a) { a = document.createElement("audio"); a.id = `audio-${targetId}`; a.autoplay = true; document.body.appendChild(a); }
      a.srcObject = e.streams[0];
    }
  };
  peerConnections[targetId] = pc;
  return pc;
}

if (socket) {
  socket.on("user-joined", async (targetId) => {
    if (!currentRoomId) return;
    const pc = createPeerConnection(targetId);
    const offer = await pc.createOffer(); await pc.setLocalDescription(offer);
    socket.emit("webrtc-offer", { targetId, offer });
  });
  socket.on("webrtc-offer", async ({ senderId, offer }) => {
    const pc = peerConnections[senderId] || createPeerConnection(senderId);
    await pc.setRemoteDescription(new RTCSessionDescription(offer));
    const answer = await pc.createAnswer(); await pc.setLocalDescription(answer);
    socket.emit("webrtc-answer", { targetId: senderId, answer });
  });
  socket.on("webrtc-answer", async ({ senderId, answer }) => {
    if (peerConnections[senderId]) await peerConnections[senderId].setRemoteDescription(new RTCSessionDescription(answer));
  });
  socket.on("webrtc-ice-candidate", async ({ senderId, candidate }) => {
    if (peerConnections[senderId] && candidate) await peerConnections[senderId].addIceCandidate(new RTCIceCandidate(candidate));
  });
  socket.on("user-left", (id) => {
    peerConnections[id]?.close(); delete peerConnections[id]; delete remoteVideoStreams[id]; $(`audio-${id}`)?.remove();
  });
  socket.on("chat-message", ({ user, text }) => {
    const box = $("chatMessages"); if (!box) return;
    const msg = document.createElement("div"); msg.className = "chat-msg"; msg.innerHTML = `<strong>${user}:</strong> ${text}`;
    box.appendChild(msg); box.scrollTop = box.scrollHeight;
  });
  socket.on("rooms-updated", (serverRooms) => {
    if (Array.isArray(serverRooms) && serverRooms.length > 0) {
      rooms = serverRooms; buildLanguageUI(); renderRooms();
      if (currentRoomId) {
        const active = rooms.find(r => r.id == currentRoomId);
        if (active) renderRoomStage(active.members);
      }
    }
  });
}

async function joinRoom(id) {
  const room = rooms.find(r => r.id == id);
  if (!room || room.isDummy) return;
  if (currentRoomId == id) { restoreRoomView(); return; }
  currentRoomId = id;
  if ($("minimizedRoomBar")) $("minimizedRoomBar").style.display = "none";
  if ($("lobbyView")) $("lobbyView").style.display = "none";
  if ($("roomView")) $("roomView").style.display = "flex";
  if ($("lobbyFabs")) $("lobbyFabs").style.display = "none";
  $("socialPanel")?.classList.remove("open");

  if ($("activeRoomTitle")) $("activeRoomTitle").textContent = room.topic;
  if ($("activeRoomMeta")) $("activeRoomMeta").textContent = `${room.language} • ${room.level}`;
  if ($("chatMessages")) $("chatMessages").innerHTML = `<div class="chat-msg system">Welcome to ${room.topic}! Click any profile below to view photo or video.</div>`;
  if ($("spotlightArea")) $("spotlightArea").innerHTML = `<p class="spotlight-hint">Click any profile below to view photo or live video</p>`;

  renderRoomStage(room.members); renderRoomFriends();
  try {
    localStream = await navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: true, noiseSuppression: true, autoGainControl: true } });
    $("micBtn")?.classList.add("active");
    startVolumeMeter(localStream);
  } catch (e) { $("micBtn")?.classList.remove("active"); }

  if (socket) socket.emit("join-room", { roomId: id, user: currentUser });
}

function minimizeToLobby() {
  if (!currentRoomId) return;
  const r = rooms.find(x => x.id == currentRoomId);
  if ($("roomView")) $("roomView").style.display = "none";
  if ($("lobbyView")) $("lobbyView").style.display = "block";
  if ($("lobbyFabs")) $("lobbyFabs").style.display = "flex";
  if ($("minimizedRoomBar")) $("minimizedRoomBar").style.display = "flex";
  if ($("minimizedRoomText")) $("minimizedRoomText").textContent = `In Room: ${r ? r.topic : "Active Room"}`;
}
function restoreRoomView() {
  if (!currentRoomId) return;
  if ($("minimizedRoomBar")) $("minimizedRoomBar").style.display = "none";
  if ($("lobbyView")) $("lobbyView").style.display = "none";
  if ($("roomView")) $("roomView").style.display = "flex";
  if ($("lobbyFabs")) $("lobbyFabs").style.display = "none";
}
function leaveRoomCompletely() {
  if (currentRoomId && socket) socket.emit("leave-room", currentRoomId);
  stopCamera(); stopScreenShare();
  if ($("minimizedRoomBar")) $("minimizedRoomBar").style.display = "none";
  if ($("roomView")) $("roomView").style.display = "none";
  if ($("lobbyView")) $("lobbyView").style.display = "block";
  if ($("lobbyFabs")) $("lobbyFabs").style.display = "flex";
  currentRoomId = null;
  if (meterAnim) cancelAnimationFrame(meterAnim);
  if (audioCtx) { audioCtx.close(); audioCtx = null; }
  localStream?.getTracks().forEach(t => t.stop()); localStream = null;
  Object.keys(peerConnections).forEach(id => { peerConnections[id].close(); delete peerConnections[id]; });
  document.querySelectorAll("audio").forEach(el => el.remove());
}

function switchRoomSidebar(tab) {
  const isChat = tab === "chat";
  $("rtChatTab")?.classList.toggle("active", isChat);
  $("rtFriendsTab")?.classList.toggle("active", !isChat);
  if ($("roomChatPane")) $("roomChatPane").style.display = isChat ? "flex" : "none";
  if ($("roomFriendsPane")) $("roomFriendsPane").style.display = isChat ? "none" : "flex";
  if (!isChat) renderRoomFriends();
}

function toggleMic() {
  const active = $("micBtn")?.classList.toggle("active");
  localStream?.getAudioTracks().forEach(t => t.enabled = active);
  if ($("micIcon")) $("micIcon").style.opacity = active ? "1" : "0.4";
}
function toggleEmojiPicker() { const ep = $("emojiPicker"); if (ep) ep.style.display = ep.style.display === "none" ? "flex" : "none"; }
function insertEmoji(em) { const i = $("chatInput"); if (i) { i.value += em; i.focus(); } if ($("emojiPicker")) $("emojiPicker").style.display = "none"; }
function insertAiPrompt() {
  const p = ["What is one skill you want to master this year?", "Describe your favorite movie in 3 sentences.", "Quick game: Two truths and a lie!"];
  if ($("chatInput")) { $("chatInput").value = p[Math.floor(Math.random() * p.length)]; $("chatInput").focus(); }
}
function sendQuickNote(text) {
  const box = $("chatMessages"); if (!box) return;
  const m = document.createElement("div"); m.className = "chat-msg system"; m.textContent = text;
  box.appendChild(m); box.scrollTop = box.scrollHeight;
}
function toggleNotif() { notifEnabled = !notifEnabled; if ($("notifBtn")) $("notifBtn").style.opacity = notifEnabled ? "1" : "0.4"; }
if ($("photoInput")) $("photoInput").addEventListener("change", (e) => { if (e.target.files[0]) sendQuickNote(`Selected photo: ${e.target.files[0].name}`); });

if ($("chatForm")) $("chatForm").addEventListener("submit", (e) => {
  e.preventDefault();
  const i = $("chatInput"), t = i?.value.trim();
  if (!t || !currentRoomId || !socket) return;
  socket.emit("chat-message", { roomId: currentRoomId, user: currentUser.name, text: t });
  i.value = "";
});

if ($("expandLangsBtn") && $("filterTabs")) {
  $("expandLangsBtn").addEventListener("click", () => {
    const c = $("filterTabs").classList.toggle("collapsed");
    $("expandLangsBtn").textContent = c ? "▾ Expand" : "▴ Collapse";
  });
}
if ($("searchInput")) $("searchInput").addEventListener("input", (e) => { searchQuery = e.target.value.toLowerCase(); renderRooms(); });
document.querySelectorAll(".grid-btn").forEach(b => b.addEventListener("click", () => {
  document.querySelectorAll(".grid-btn").forEach(x => x.classList.remove("active")); b.classList.add("active");
  if ($("roomsContainer")) $("roomsContainer").className = `rooms-grid cols-${b.dataset.cols}`;
}));

if ($("openModalBtn")) $("openModalBtn").addEventListener("click", () => $("createModal")?.classList.add("show"));
if ($("closeModalBtn")) $("closeModalBtn").addEventListener("click", () => $("createModal")?.classList.remove("show"));
if ($("settingsBtn")) $("settingsBtn").addEventListener("click", openSettings);
function openSettings() { $("profileDropdown")?.classList.remove("open"); $("settingsModal")?.classList.add("show"); }
function closeSettings() { showFullRooms = ($("showFullToggle")?.value || "yes") === "yes"; $("settingsModal")?.classList.remove("show"); renderRooms(); }

if ($("createRoomForm")) $("createRoomForm").addEventListener("submit", (e) => {
  e.preventDefault();
  const newRoom = {
    id: Date.now(), isPermanent: false, isDummy: false, owner: currentUser.name || "Guest",
    language: $("roomLang")?.value || "English", level: $("roomLevel")?.value || "Any Level",
    topic: $("roomTopic")?.value.trim() || "New Room", maxUsers: Number($("roomMax")?.value || 6),
    members: []
  };
  if (socket) socket.emit("create-room", newRoom);
  else { rooms.unshift(newRoom); buildLanguageUI(); renderRooms(); }
  $("createRoomForm").reset(); $("createModal")?.classList.remove("show");
});

// Immediately render Languages & Rooms on load
buildLanguageUI();
renderRooms();
