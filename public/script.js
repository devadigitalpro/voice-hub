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

// 10 Permanent Default Active Rooms with Owner Info
let rooms = [
  { id: 1, isPermanent: true, owner: "VoiceHub Admin", language: "Tamil", level: "Any Level", topic: "Chill Tamil Chat & Movies", maxUsers: 8, members: [] },
  { id: 2, isPermanent: true, owner: "VoiceHub Admin", language: "English", level: "Any Level", topic: "Daily English Speaking Practice", maxUsers: 8, members: [] },
  { id: 3, isPermanent: true, owner: "VoiceHub Admin", language: "English", level: "Beginner", topic: "Beginners Friendly English", maxUsers: 6, members: [] },
  { id: 4, isPermanent: true, owner: "VoiceHub Admin", language: "Hindi", level: "Any Level", topic: "Hindi Casual Conversations", maxUsers: 6, members: [] },
  { id: 5, isPermanent: true, owner: "VoiceHub Admin", language: "Malayalam", level: "Any Level", topic: "Malayalam Hangout Room", maxUsers: 6, members: [] },
  { id: 6, isPermanent: true, owner: "VoiceHub Admin", language: "Telugu", level: "Any Level", topic: "Telugu Coffee & Talk", maxUsers: 6, members: [] },
  { id: 7, isPermanent: true, owner: "VoiceHub Admin", language: "Kannada", level: "Any Level", topic: "Kannada Tech & Casual Talk", maxUsers: 6, members: [] },
  { id: 8, isPermanent: true, owner: "VoiceHub Admin", language: "Japanese", level: "Beginner", topic: "Anime & Japanese Practice", maxUsers: 6, members: [] },
  { id: 9, isPermanent: true, owner: "VoiceHub Admin", language: "Korean", level: "Any Level", topic: "K-Drama & Korean Speaking", maxUsers: 6, members: [] },
  { id: 10, isPermanent: true, owner: "VoiceHub Admin", language: "French", level: "Intermediate", topic: "French Conversation Club", maxUsers: 6, members: [] }
];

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
let unsubscribeFriendsChat = null;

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
const scrollTooltip = document.getElementById("scrollTooltip");
const logoutModal = document.getElementById("logoutModal");

function setScrollArrow(isUp) {
  if (!scrollFabBtn) return;
  scrollFabBtn.innerHTML = isUp
    ? `<svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><polyline points="18 15 12 9 6 15"/></svg>`
    : `<svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><polyline points="6 9 12 15 18 9"/></svg>`;
  if (scrollTooltip) scrollTooltip.textContent = isUp ? "Scroll To Top" : "Scroll To Bottom";
}
window.addEventListener("scroll", () => setScrollArrow((window.innerHeight + window.scrollY) >= (document.body.offsetHeight - 120)));
if (scrollFabBtn) {
  setScrollArrow(false);
  scrollFabBtn.addEventListener("click", () => {
    const nearBottom = (window.innerHeight + window.scrollY) >= (document.body.offsetHeight - 120);
    window.scrollTo({ top: nearBottom ? 0 : document.body.scrollHeight, behavior: "smooth" });
  });
}

if (loginBtn && auth && provider) loginBtn.addEventListener("click", () => auth.signInWithPopup(provider).catch(err => alert("Login error: " + err.message)));
if (userPill && profileDropdown) userPill.addEventListener("click", (e) => { e.stopPropagation(); profileDropdown.classList.toggle("open"); });
document.addEventListener("click", (e) => {
  if (profileDropdown && !profileDropdown.contains(e.target) && userPill && !userPill.contains(e.target)) profileDropdown.classList.remove("open");
});

const copyIdBtn = document.getElementById("copyIdBtn");
if (copyIdBtn) copyIdBtn.addEventListener("click", () => {
  if (!currentUser.uid) return;
  navigator.clipboard.writeText(currentUser.uid.slice(0, 12).toUpperCase());
  copyIdBtn.textContent = "Copied!"; setTimeout(() => (copyIdBtn.textContent = "Copy ID"), 1500);
});

const openLogoutConfirmBtn = document.getElementById("openLogoutConfirmBtn");
if (openLogoutConfirmBtn) openLogoutConfirmBtn.addEventListener("click", () => { profileDropdown.classList.remove("open"); logoutModal.classList.add("show"); });
document.getElementById("cancelLogoutBtn").addEventListener("click", () => logoutModal.classList.remove("show"));
document.getElementById("confirmLogoutBtn").addEventListener("click", () => { logoutModal.classList.remove("show"); if (auth) auth.signOut(); });

function openSocialFromMenu() { if (profileDropdown) profileDropdown.classList.remove("open"); if (socialPanel) socialPanel.classList.add("open"); }
if (socialFabBtn) socialFabBtn.addEventListener("click", () => socialPanel.classList.toggle("open"));
if (closeSocialBtn) closeSocialBtn.addEventListener("click", () => socialPanel.classList.remove("open"));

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

document.querySelectorAll('input[name="socialFilter"]').forEach(r => r.addEventListener("change", (e) => { socialFilter = e.target.value; renderSocialList(); }));
if (socialSearchInput) socialSearchInput.addEventListener("input", (e) => { socialSearch = e.target.value.toLowerCase(); renderSocialList(); });

function getMutualFriends() { return myFollowing.filter(f => myFollowers.includes(f.uid)); }
function updateProfileStats() {
  document.getElementById("pdFollowers").textContent = myFollowers.length;
  document.getElementById("pdFriends").textContent = getMutualFriends().length;
  document.getElementById("pdFollowing").textContent = myFollowing.length;
}

// ===== Real-time Firestore Friends Chat Listener =====
function startFriendsChatListener() {
  if (!db) return;
  if (unsubscribeFriendsChat) unsubscribeFriendsChat();
  unsubscribeFriendsChat = db.collection("friendsChat")
    .orderBy("createdAt", "asc")
    .limitToLast(50)
    .onSnapshot((snapshot) => {
      friendsChatMsgs = snapshot.docs.map(doc => doc.data());
      renderSocialChat();
    }, (err) => {
      console.error("Friends chat sync error:", err);
    });
}

if (auth) {
  auth.onAuthStateChanged(async (user) => {
    if (user) {
      currentUser = {
        uid: user.uid, name: user.displayName || "User", email: user.email || "",
        initials: (user.displayName || "U").slice(0, 2).toUpperCase(),
        img: user.photoURL || "https://i.pravatar.cc/120?img=11"
      };
      loginBtn.style.display = "none"; userPill.style.display = "flex";
      userAvatarImg.src = currentUser.img; userNameText.textContent = currentUser.name;
      document.getElementById("pdAvatar").src = currentUser.img;
      document.getElementById("pdUserId").textContent = currentUser.uid.slice(0, 12).toUpperCase();
      document.getElementById("pdName").textContent = "Name: " + currentUser.name;
      document.getElementById("pdEmail").textContent = "Email: " + currentUser.email;
      if (db) {
        try {
          await db.collection("users").doc(user.uid).set({ uid: user.uid, name: currentUser.name, initials: currentUser.initials, img: currentUser.img, lastSeen: firebase.firestore.FieldValue.serverTimestamp() }, { merge: true });
          await loadSocialData();
          startFriendsChatListener();
        } catch (err) { console.error("Firestore error:", err); }
      }
    } else {
      if (unsubscribeFriendsChat) { unsubscribeFriendsChat(); unsubscribeFriendsChat = null; }
      currentUser = { uid: null, name: "Guest", email: "", initials: "GU", img: "https://i.pravatar.cc/120?img=11" };
      myFollowing = []; myFollowers = []; friendsChatMsgs = [];
      loginBtn.style.display = "inline-block"; userPill.style.display = "none";
      profileDropdown.classList.remove("open");
      updateProfileStats(); renderSocialList(); renderRoomFriends(); renderSocialChat();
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
    updateProfileStats(); renderSocialList(); renderRoomFriends(); renderSocialChat();
  } catch (err) { console.error("Load social error:", err); }
}

function renderSocialList() {
  if (!socialListContainer) return;
  if (!currentUser.uid) { socialListContainer.innerHTML = `<div class="empty-hint-box">Please Sign in with Google to view your Following &amp; Friends list.</div>`; return; }
  const mutual = getMutualFriends();
  let list = socialFilter === "friends" ? mutual : socialFilter === "following" ? myFollowing.filter(f => !myFollowers.includes(f.uid)) : myFollowing;
  if (socialSearch) list = list.filter(u => (u.name || "").toLowerCase().includes(socialSearch));
  if (list.length === 0) {
    socialListContainer.innerHTML = socialFilter === "friends"
      ? `<div class="empty-hint-box">You have no one in your friend list.<strong>To be friend with someone, both of you must be following each other.</strong></div>`
      : `<div class="empty-hint-box">No users found here yet.</div>`;
    return;
  }
  socialListContainer.innerHTML = list.map(f => `
    <div class="social-item">
      <div class="social-item-left"><img src="${f.img}" onerror="this.src='https://i.pravatar.cc/100?img=11'" /><span>${f.name}</span></div>
      <button class="btn-unfollow" onclick="unfollowUser('${f.uid}')">Unfollow</button>
    </div>`).join("");
}

function renderRoomFriends() {
  const el = document.getElementById("roomFriendsList");
  if (!el) return;
  const mutual = getMutualFriends();
  if (!currentUser.uid || mutual.length === 0) {
    el.innerHTML = `<div class="empty-hint-box">You have no friends yet.<strong>Mutual following is required to appear here.</strong></div>`;
    return;
  }
  el.innerHTML = mutual.map(f => `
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
  socialChatContent.scrollTop = socialChatContent.scrollHeight;
}

async function followUser(member) {
  if (!currentUser.uid) { alert("Please Sign in with Google to follow users!"); return; }
  if (!db || member.uid === currentUser.uid || myFollowing.some(f => f.uid === member.uid)) return;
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

if (socialChatForm) {
  socialChatForm.addEventListener("submit", async (e) => {
    e.preventDefault();
    const input = document.getElementById("socialChatInput");
    const text = input.value.trim();
    if (!text || !currentUser.uid) return;
    input.value = "";
    if (db) {
      try {
        await db.collection("friendsChat").add({
          uid: currentUser.uid,
          user: currentUser.name,
          text,
          createdAt: firebase.firestore.FieldValue.serverTimestamp()
        });
      } catch (err) {
        alert("Message send error: " + err.message);
      }
    } else {
      friendsChatMsgs.push({ user: currentUser.name, text });
      renderSocialChat();
    }
  });
}

// ===== Socket.io & Real Audio / Camera / Screen Share (with Tab Audio) =====
const socket = (typeof io !== "undefined") ? io() : null;
let currentRoomId = null;
let localStream = null;
let localVideoStream = null;
let screenStream = null;
let isCamOn = false;
let isScreenSharing = false;
let audioCtx = null, analyser = null, meterAnim = null;
const peerConnections = {};
const remoteVideoStreams = {};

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
  if (!filterTabs || !roomLangSelect) return;
  filterTabs.innerHTML = ""; roomLangSelect.innerHTML = "";
  const allTab = document.createElement("button");
  allTab.className = `tab ${selectedLang === "All" ? "active" : ""}`;
  allTab.textContent = `All (${rooms.length})`; allTab.onclick = () => selectLanguage("All");
  filterTabs.appendChild(allTab);

  ALL_LANGUAGES.forEach(lang => {
    const count = rooms.filter(r => r.language === lang).length;
    const tab = document.createElement("button");
    tab.className = `tab ${selectedLang === lang ? "active" : ""}`;
    tab.textContent = count > 0 ? `${lang} (${count})` : lang;
    tab.onclick = () => selectLanguage(lang);
    filterTabs.appendChild(tab);
    const opt = document.createElement("option"); opt.value = lang; opt.textContent = lang;
    roomLangSelect.appendChild(opt);
  });
}

function selectLanguage(lang) { selectedLang = lang; buildLanguageUI(); renderRooms(); }

function openRoomInfoModal(id) {
  const r = rooms.find(x => x.id == id);
  if (!r) return;
  document.getElementById("infoModalTitle").textContent = r.topic;
  document.getElementById("infoModalBody").innerHTML = `
    <p><strong>Language:</strong> ${r.language} (${r.level})</p>
    <p><strong>Room Owner / Creator:</strong> ${r.owner || "VoiceHub Admin"}</p>
    <p><strong>Members Inside:</strong> ${r.members.length} / ${r.maxUsers}</p>`;
  document.getElementById("roomInfoModal").classList.add("show");
}

function renderRooms() {
  if (!roomsContainer) return;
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
          <button class="card-gear-btn" title="Room Owner & Info" onclick="openRoomInfoModal(${room.id})">
            <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9c.26.604.852.997 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/></svg>
          </button>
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

function showVideoInSpotlight(stream, label, muted = true) {
  const area = document.getElementById("spotlightArea");
  if (!area) return;
  area.innerHTML = `<video class="spotlight-video" id="spotlightLiveVideo" autoplay playsinline ${muted ? "muted" : ""}></video><div style="font-size:13px; color:#7dd3fc; font-weight:600; margin-top:4px;">${label}</div>`;
  const vid = document.getElementById("spotlightLiveVideo");
  if (vid) vid.srcObject = stream;
}

function spotlightMember(member, color, tileEl) {
  document.querySelectorAll(".strip-tile").forEach(t => t.classList.remove("selected"));
  if (tileEl) tileEl.classList.add("selected");

  const isMe = (socket && member.socketId && member.socketId === socket.id) || (currentUser.uid && member.uid === currentUser.uid);

  if (isMe && isScreenSharing && screenStream) { showVideoInSpotlight(screenStream, `${currentUser.name} (Screen Share)`, true); return; }
  if (isMe && isCamOn && localVideoStream) { showVideoInSpotlight(localVideoStream, `${currentUser.name} (Camera)`, true); return; }
  if (!isMe && member.socketId && remoteVideoStreams[member.socketId]) { showVideoInSpotlight(remoteVideoStreams[member.socketId], `${member.name || member.initials} (Live Video)`, false); return; }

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
  if (btn && !isFollowing) btn.onclick = async () => { await followUser(member); btn.textContent = "Following"; btn.classList.add("added"); };
}

function renderRoomStage(membersList) {
  const strip = document.getElementById("stageMembers");
  if (!strip) return;
  strip.innerHTML = "";
  const list = (membersList && membersList.length > 0) ? membersList : [
    { socketId: socket ? socket.id : "me", uid: currentUser.uid, name: currentUser.name, initials: currentUser.initials, img: currentUser.img }
  ];

  list.forEach((m, idx) => {
    const color = avatarColors[idx % avatarColors.length];
    const isMe = (socket && m.socketId && m.socketId === socket.id) || (currentUser.uid && m.uid === currentUser.uid);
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
  });
}

function startVolumeMeter(stream) {
  audioCtx = new (window.AudioContext || window.webkitAudioContext)();
  analyser = audioCtx.createAnalyser();
  const source = audioCtx.createMediaStreamSource(stream);
  source.connect(analyser); analyser.fftSize = 64;
  const dataArray = new Uint8Array(analyser.frequencyBinCount);
  function updateMeter() {
    analyser.getByteFrequencyData(dataArray);
    const eq = document.getElementById("my-eq-bars");
    if (eq) eq.querySelectorAll(".eq-bar").forEach((b, i) => { b.style.height = Math.max(4, Math.min(16, Math.round((dataArray[i * 3 + 1] || 0) / 14))) + "px"; });
    meterAnim = requestAnimationFrame(updateMeter);
  }
  updateMeter();
}

async function toggleCamera() {
  const btn = document.getElementById("camBtn");
  if (!isCamOn) {
    try {
      localVideoStream = await navigator.mediaDevices.getUserMedia({ video: true });
      const videoTrack = localVideoStream.getVideoTracks()[0];
      isCamOn = true; btn.classList.add("active");
      showVideoInSpotlight(localVideoStream, `${currentUser.name} (Camera)`, true);
      Object.values(peerConnections).forEach(pc => pc.addTrack(videoTrack, localVideoStream));
      await renegotiatePeers();
    } catch (err) { alert("Camera permission denied: " + err.message); }
  } else { stopCamera(); }
}

function stopCamera() {
  if (localVideoStream) { localVideoStream.getTracks().forEach(t => t.stop()); localVideoStream = null; }
  isCamOn = false; const btn = document.getElementById("camBtn"); if (btn) btn.classList.remove("active");
  if (isScreenSharing && screenStream) showVideoInSpotlight(screenStream, `${currentUser.name} (Screen Share)`, true);
  else document.getElementById("spotlightArea").innerHTML = `<p class="spotlight-hint">Click any profile below to view photo or live video</p>`;
}

async function toggleScreenShare() {
  const btn = document.getElementById("shareBtn");
  if (!isScreenSharing) {
    try {
      screenStream = await navigator.mediaDevices.getDisplayMedia({ video: true, audio: true });
      isScreenSharing = true; btn.classList.add("active");
      showVideoInSpotlight(screenStream, `${currentUser.name} (Screen Share)`, true);
      screenStream.getTracks().forEach(track => {
        Object.values(peerConnections).forEach(pc => pc.addTrack(track, screenStream));
        track.onended = () => stopScreenShare();
      });
      await renegotiatePeers();
    } catch (err) { console.log("Screen share cancelled:", err); }
  } else { stopScreenShare(); }
}

function stopScreenShare() {
  if (screenStream) { screenStream.getTracks().forEach(t => t.stop()); screenStream = null; }
  isScreenSharing = false; const btn = document.getElementById("shareBtn"); if (btn) btn.classList.remove("active");
  if (isCamOn && localVideoStream) showVideoInSpotlight(localVideoStream, `${currentUser.name} (Camera)`, true);
  else document.getElementById("spotlightArea").innerHTML = `<p class="spotlight-hint">Click any profile below to view photo or live video</p>`;
}

async function renegotiatePeers() {
  if (!socket) return;
  for (const [targetId, pc] of Object.entries(peerConnections)) {
    const offer = await pc.createOffer();
    await pc.setLocalDescription(offer);
    socket.emit("webrtc-offer", { targetId, offer });
  }
}

function createPeerConnection(targetId) {
  // No-login public STUN servers (Google + Cloudflare)
  const pc = new RTCPeerConnection({
    iceServers: [
      { urls: "stun:stun.l.google.com:19302" },
      { urls: "stun:stun1.l.google.com:19302" },
      { urls: "stun:stun2.l.google.com:19302" },
      { urls: "stun:stun.cloudflare.com:3478" }
    ]
  });
  if (localStream) localStream.getTracks().forEach(track => pc.addTrack(track, localStream));
  if (localVideoStream) localVideoStream.getTracks().forEach(track => pc.addTrack(track, localVideoStream));
  if (screenStream) screenStream.getTracks().forEach(track => pc.addTrack(track, screenStream));

  pc.onicecandidate = (e) => { if (e.candidate && socket) socket.emit("webrtc-ice-candidate", { targetId, candidate: e.candidate }); };
  pc.ontrack = (e) => {
    if (e.track.kind === "video") {
      remoteVideoStreams[targetId] = e.streams[0];
      showVideoInSpotlight(e.streams[0], "Live Video / Screen", false);
    } else {
      let audioEl = document.getElementById(`audio-${targetId}`);
      if (!audioEl) { audioEl = document.createElement("audio"); audioEl.id = `audio-${targetId}`; audioEl.autoplay = true; document.body.appendChild(audioEl); }
      audioEl.srcObject = e.streams[0];
    }
  };
  peerConnections[targetId] = pc;
  return pc;
}

if (socket) {
  socket.on("user-joined", async (targetId) => {
    if (!currentRoomId) return;
    const pc = createPeerConnection(targetId);
    const offer = await pc.createOffer();
    await pc.setLocalDescription(offer);
    socket.emit("webrtc-offer", { targetId, offer });
  });
  socket.on("webrtc-offer", async ({ senderId, offer }) => {
    const pc = peerConnections[senderId] || createPeerConnection(senderId);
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
    delete remoteVideoStreams[userId];
    const audioEl = document.getElementById(`audio-${userId}`);
    if (audioEl) audioEl.remove();
  });
  socket.on("chat-message", ({ user, text }) => {
    const msg = document.createElement("div"); msg.className = "chat-msg"; msg.innerHTML = `<strong>${user}:</strong> ${text}`;
    const box = document.getElementById("chatMessages"); if (box) { box.appendChild(msg); box.scrollTop = box.scrollHeight; }
  });
  socket.on("rooms-updated", (serverRooms) => {
    if (Array.isArray(serverRooms) && serverRooms.length > 0) {
      rooms = serverRooms; buildLanguageUI(); renderRooms();
      if (currentRoomId) {
        const activeRoom = rooms.find(r => r.id == currentRoomId);
        if (activeRoom) renderRoomStage(activeRoom.members);
      }
    }
  });
}

async function joinRoom(id) {
  if (currentRoomId == id) { restoreRoomView(); return; }
  const room = rooms.find(r => r.id == id);
  if (!room) return;
  currentRoomId = id;
  document.getElementById("minimizedRoomBar").style.display = "none";
  lobbyView.style.display = "none"; roomView.style.display = "flex";
  if (lobbyFabs) lobbyFabs.style.display = "none";
  if (socialPanel) socialPanel.classList.remove("open");

  document.getElementById("activeRoomTitle").textContent = room.topic;
  document.getElementById("activeRoomMeta").textContent = `${room.language} • ${room.level}`;
  document.getElementById("chatMessages").innerHTML = `<div class="chat-msg system">Welcome to ${room.topic}! Click any profile below to enlarge photo or watch live video.</div>`;
  document.getElementById("spotlightArea").innerHTML = `<p class="spotlight-hint">Click any profile below to view photo or live video</p>`;

  renderRoomStage(room.members); renderRoomFriends();
  try {
    localStream = await navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: true, noiseSuppression: true, autoGainControl: true } });
    document.getElementById("micBtn").classList.add("active");
    startVolumeMeter(localStream);
  } catch (err) { document.getElementById("micBtn").classList.remove("active"); }
  if (socket) socket.emit("join-room", { roomId: id, user: currentUser });
}

function minimizeToLobby() {
  if (!currentRoomId) return;
  const r = rooms.find(x => x.id == currentRoomId);
  roomView.style.display = "none"; lobbyView.style.display = "block";
  if (lobbyFabs) lobbyFabs.style.display = "flex";
  const bar = document.getElementById("minimizedRoomBar");
  bar.style.display = "flex";
  document.getElementById("minimizedRoomText").textContent = `In Room: ${r ? r.topic : "Active Room"}`;
}

function restoreRoomView() {
  if (!currentRoomId) return;
  document.getElementById("minimizedRoomBar").style.display = "none";
  lobbyView.style.display = "none"; roomView.style.display = "flex";
  if (lobbyFabs) lobbyFabs.style.display = "none";
}

function leaveRoomCompletely() {
  if (currentRoomId && socket) socket.emit("leave-room", currentRoomId);
  stopCamera(); stopScreenShare();
  document.getElementById("minimizedRoomBar").style.display = "none";
  roomView.style.display = "none"; lobbyView.style.display = "block";
  if (lobbyFabs) lobbyFabs.style.display = "flex";
  currentRoomId = null;
  if (meterAnim) cancelAnimationFrame(meterAnim);
  if (audioCtx) { audioCtx.close(); audioCtx = null; }
  if (localStream) { localStream.getTracks().forEach(t => t.stop()); localStream = null; }
  Object.keys(peerConnections).forEach(id => { peerConnections[id].close(); delete peerConnections[id]; });
  document.querySelectorAll("audio").forEach(el => el.remove());
}

function switchRoomSidebar(tab) {
  const isChat = tab === "chat";
  document.getElementById("rtChatTab").classList.toggle("active", isChat);
  document.getElementById("rtFriendsTab").classList.toggle("active", !isChat);
  document.getElementById("roomChatPane").style.display = isChat ? "flex" : "none";
  document.getElementById("roomFriendsPane").style.display = isChat ? "none" : "flex";
  if (!isChat) renderRoomFriends();
}

function toggleMic() {
  const btn = document.getElementById("micBtn");
  const isActive = btn.classList.toggle("active");
  if (localStream) localStream.getAudioTracks().forEach(t => t.enabled = isActive);
  document.getElementById("micIcon").style.opacity = isActive ? "1" : "0.4";
}

function toggleEmojiPicker() { const ep = document.getElementById("emojiPicker"); if (ep) ep.style.display = ep.style.display === "none" ? "flex" : "none"; }
function insertEmoji(emoji) { const i = document.getElementById("chatInput"); if (i) { i.value += emoji; i.focus(); } document.getElementById("emojiPicker").style.display = "none"; }
function insertAiPrompt() {
  const p = ["What is one skill you want to master this year?", "Describe your favorite movie in 3 sentences.", "Quick game: Two truths and a lie!"];
  const i = document.getElementById("chatInput"); if (i) { i.value = p[Math.floor(Math.random() * p.length)]; i.focus(); }
}
function sendQuickNote(text) {
  const m = document.createElement("div"); m.className = "chat-msg system"; m.textContent = text;
  const b = document.getElementById("chatMessages"); if (b) { b.appendChild(m); b.scrollTop = b.scrollHeight; }
}
function toggleNotif() { notifEnabled = !notifEnabled; document.getElementById("notifBtn").style.opacity = notifEnabled ? "1" : "0.4"; }
document.getElementById("photoInput").addEventListener("change", (e) => { if (e.target.files[0]) sendQuickNote(`Selected photo: ${e.target.files[0].name}`); });

document.getElementById("chatForm").addEventListener("submit", (e) => {
  e.preventDefault();
  const i = document.getElementById("chatInput"); const t = i.value.trim();
  if (!t || !currentRoomId || !socket) return;
  socket.emit("chat-message", { roomId: currentRoomId, user: currentUser.name, text: t }); i.value = "";
});

expandLangsBtn.addEventListener("click", () => {
  const c = filterTabs.classList.toggle("collapsed"); expandLangsBtn.textContent = c ? "▾ Expand" : "▴ Collapse";
});
searchInput.addEventListener("input", (e) => { searchQuery = e.target.value.toLowerCase(); renderRooms(); });
gridBtns.forEach(b => b.addEventListener("click", () => {
  gridBtns.forEach(x => x.classList.remove("active")); b.classList.add("active");
  roomsContainer.className = `rooms-grid cols-${b.dataset.cols}`;
}));

document.getElementById("openModalBtn").addEventListener("click", () => createModal.classList.add("show"));
document.getElementById("closeModalBtn").addEventListener("click", () => createModal.classList.remove("show"));
document.getElementById("settingsBtn").addEventListener("click", openSettings);
function openSettings() { if (profileDropdown) profileDropdown.classList.remove("open"); settingsModal.classList.add("show"); }
function closeSettings() { showFullRooms = document.getElementById("showFullToggle").value === "yes"; settingsModal.classList.remove("show"); renderRooms(); }

document.getElementById("createRoomForm").addEventListener("submit", (e) => {
  e.preventDefault();
  const newRoom = {
    id: Date.now(), isPermanent: false, owner: currentUser.name || "Guest",
    language: roomLangSelect.value, level: document.getElementById("roomLevel").value,
    topic: document.getElementById("roomTopic").value.trim(), maxUsers: Number(document.getElementById("roomMax").value),
    members: []
  };
  if (socket) socket.emit("create-room", newRoom);
  else { rooms.unshift(newRoom); buildLanguageUI(); renderRooms(); }
  document.getElementById("createRoomForm").reset(); createModal.classList.remove("show");
});

buildLanguageUI();
renderRooms();
