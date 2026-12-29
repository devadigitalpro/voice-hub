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
const $ = (id) => document.getElementById(id);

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
  el.innerHTML = searchChips.map((c, i) => `<span class="search-chip">${c}<button type="button" onclick="removeChip(${i})">×</button></span>`).join("");
}
function addChip(v) {
  const t = (v || "").trim(); if (!t) return;
  if (!searchChips.includes(t)) searchChips.push(t);
  if ($("searchInput")) $("searchInput").value = "";
  searchQuery = "";
  renderSearchChips(); buildLanguageUI(); renderRooms();
}
function removeChip(i) { searchChips.splice(i, 1); renderSearchChips(); buildLanguageUI(); renderRooms(); }

function openMemberProfilePopover(e, m) {
  e.stopPropagation();
  const pop = $("userProfilePopover"), isF = myFollowing.some(f => f.uid === m.uid);
  pop.innerHTML = `
    <div class="rip-header"><img src="${m.img}" class="rip-avatar"/><div><strong>${m.name}</strong><div style="font-size:11px;color:#7dd3fc;">ID: ${(m.uid || "GUEST").slice(0, 10)}</div></div></div>
    <div class="rip-row"><span>Followers:</span><strong>${m.followersCount ?? 0}</strong></div>
    <div class="rip-row"><span>Friends:</span><strong>${m.friendsCount ?? 0}</strong></div>
    <div class="rip-row"><span>Following:</span><strong>${m.followingCount ?? 0}</strong></div>
    <div class="pop-actions-row"><button type="button" class="btn-report-sm" onclick="popClose();alert('Reported ${m.name}.');">Report</button><button type="button" class="btn-follow-sm" id="popFBtn">${isF ? "Following" : "+ Follow"}</button></div>`;
  const rect = e.currentTarget.getBoundingClientRect();
  pop.style.top = `${Math.min(window.innerHeight - 190, rect.bottom + 8)}px`;
  pop.style.left = `${Math.max(12, Math.min(window.innerWidth - 285, rect.left))}px`;
  pop.classList.add("open");
  $("popFBtn").onclick = async () => { await followUser(m); $("popFBtn").textContent = "Following"; };
}
function popClose() { $("userProfilePopover")?.classList.remove("open"); }
function openRoomPopover(e, id) {
  e.stopPropagation();
  const r = rooms.find(x => String(x.id) === String(id)); if (!r) return;
  const pop = $("roomInfoPopover");
  pop.innerHTML = `<div class="rip-header"><img src="${r.ownerImg}" class="rip-avatar"/><div><strong>${r.owner}</strong><div style="font-size:11px;color:#7dd3fc;">Owner</div></div></div><div class="rip-row"><span>Language:</span><strong>${r.language}</strong></div><div class="rip-row"><span>Level:</span><strong>${r.level}</strong></div><div class="rip-row"><span>Capacity:</span><strong>${r.maxUsers || "Unlimited"}</strong></div><div class="rip-row"><span>Status:</span><strong>${r.locked ? "Locked" : "Open"}</strong></div>`;
  const rect = e.currentTarget.getBoundingClientRect();
  pop.style.top = `${Math.min(window.innerHeight - 180, rect.bottom + 8)}px`;
  pop.style.left = `${Math.max(12, rect.right - 280)}px`;
  pop.classList.add("open");
}
function openActiveRoomPopover(e) { if (currentRoomId) openRoomPopover(e, currentRoomId); }

function closeRoomAppSubpanel() { $("appSubpanel").style.display = "none"; $("ytSearchContainer").style.display = "none"; $("appsGridMenu").style.display = "block"; }
function openYoutubeSearch() { $("appsGridMenu").style.display = "none"; $("appSubpanel").style.display = "none"; $("ytSearchContainer").style.display = "flex"; }
function playYoutubeAsStream(v) { myYtVideo = v; $("stopYtBtn").style.display = "flex"; showYoutubeInSpotlight(v, currentUser.name); socket?.emit("yt-stream-update", { roomId: currentRoomId, video: v }); }
function stopMyYoutubeStream() { myYtVideo = null; $("stopYtBtn").style.display = "none"; resetSpotlightHint(); socket?.emit("yt-stream-update", { roomId: currentRoomId, video: null }); }
function showYoutubeInSpotlight(v, name) { $("spotlightArea").innerHTML = `<iframe id="yt-iframe" class="spotlight-yt-frame" src="https://www.youtube-nocookie.com/embed/${v.videoId}?enablejsapi=1&autoplay=1" allowfullscreen></iframe><div style="font-size:13px;color:#f87171;">${name}: ${v.title || "YouTube"}</div>`; }

function openModerationTab(mode) {
  $("appsGridMenu").style.display = "none"; $("appSubpanel").style.display = "flex";
  const r = rooms.find(x => String(x.id) === String(currentRoomId)), members = r?.members || [];
  $("appSubpanelTitle").textContent = mode === "mod" ? "Mod List" : mode === "block" ? "Block List" : "Kick List";
  if (mode === "mod") {
    $("appSubpanelBody").innerHTML = members.map(m => {
      const cur = (m.uid && r?.roles?.[m.uid]) || (m.uid === r?.ownerUid ? "Owner" : "Guest");
      return `<div class="mod-row"><span>${m.name}</span><select onchange="socket?.emit('moderate-room',{roomId:'${r.id}',action:'role',targetUid:'${m.uid || ""}',role:this.value})"><option ${cur === "Owner" ? "selected" : ""}>Owner</option><option ${cur === "Co-Owner" ? "selected" : ""}>Co-Owner</option><option ${cur === "Guest" ? "selected" : ""}>Guest</option></select></div>`;
    }).join("") || `<div class="chat-msg system">No members.</div>`;
  } else if (mode === "block") {
    $("appSubpanelBody").innerHTML = `<div class="chat-msg system">Use Report inside profile card to flag users.</div>`;
  } else {
    $("appSubpanelBody").innerHTML = members.map(m => `<div class="mod-row"><span>${m.name}</span><button type="button" onclick="socket?.emit('moderate-room',{roomId:'${r.id}',action:'kick',targetUid:'${m.uid || ""}',targetSocketId:'${m.socketId}'})">Kick</button></div>`).join("") || `<div class="chat-msg system">No members.</div>`;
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
  if (!currentUser.uid) { el.innerHTML = `<div class="chat-msg system">Please Sign in with Google to view your Following &amp; Friends list.</div>`; return; }
  const mutual = getMutualFriends();
  let list = showingFollowersMode
    ? allUsersCache.filter(u => myFollowers.includes(u.uid))
    : socialFilter === "friends" ? mutual : socialFilter === "following" ? myFollowing.filter(f => !myFollowers.includes(f.uid)) : myFollowing;
  if (socialSearch) list = list.filter(u => (u.name || "").toLowerCase().includes(socialSearch));
  el.innerHTML = list.map(f => {
    const uRoom = findUserRoom(f.uid);
    const isFull = uRoom && uRoom.maxUsers > 0 && uRoom.members.length >= uRoom.maxUsers;
    const isLocked = uRoom && uRoom.locked && uRoom.ownerUid !== currentUser.uid;
    const hasUnread = friendsChatMsgs.some(m => m.uid === f.uid && (m.createdAt?.toMillis ? m.createdAt.toMillis() : 0) > lastReadDmAt);
    return `
      <div class="social-item">
        <div class="social-item-left" onclick="openFriendDm('${f.uid}','${f.name}')">
          <div class="avatar-status-wrap"><img src="${f.img || 'https://i.pravatar.cc/100?img=11'}" />${isUserOnline(f.uid) ? `<span class="online-dot"></span>` : ""}</div>
          <span>${f.name || f.uid}</span>
          ${hasUnread ? `<span class="row-unread-dot"></span>` : ""}
        </div>
        <div style="display:flex;align-items:center;gap:6px;">
          ${uRoom ? `<button type="button" class="btn-jump-room ${isFull || isLocked ? "blocked" : ""}" title="${isLocked ? "Room locked" : isFull ? "Group full" : `Join ${uRoom.topic}`}" onclick="jumpToFriendRoom('${f.uid}')">📞</button>` : ""}
          ${!showingFollowersMode ? `<button type="button" class="btn-heart-break" title="Unfollow" onclick="unfollowUser('${f.uid}')">💔</button>` : ""}
        </div>
      </div>`;
  }).join("") || `<div class="chat-msg system">No users here.</div>`;
}

function openFriendDm(uid, name) {
  activeDmPeer = { uid, name }; lastReadDmAt = Date.now(); updateSocialUnreadDot();
  document.querySelectorAll(".social-tab").forEach(t => t.classList.toggle("active", t.dataset.tab === "chat"));
  $("socialPeopleView").style.display = "none"; $("socialChatView").style.display = "flex"; renderSocialChat();
}
function renderRoomFriends() {
  const mutual = getMutualFriends(), strip = $("roomFriendActiveStrip"), list = $("roomFriendsList");
  if (!mutual.length) { if (strip) strip.innerHTML = ""; if (list) list.innerHTML = `<div class="chat-msg system">Mutual follow required for friends.</div>`; return; }
  if (strip) strip.innerHTML = mutual.map(f => `<button type="button" class="friend-chip-btn ${roomDmPeer?.uid === f.uid ? "active" : ""}" onclick="selectRoomDm('${f.uid}','${f.name}')"><img src="${f.img}"/><span>${f.name}</span></button>`).join("");
  if (list) list.innerHTML = mutual.map(f => `<div class="social-item"><div class="social-item-left" onclick="selectRoomDm('${f.uid}','${f.name}')"><div class="avatar-status-wrap"><img src="${f.img}"/>${isUserOnline(f.uid) ? `<span class="online-dot"></span>` : ""}</div><span>${f.name}</span></div></div>`).join("");
}
function selectRoomDm(uid, name) { roomDmPeer = { uid, name }; $("roomDmBanner").style.display = "flex"; $("roomDmPeerName").textContent = `Chat: ${name}`; $("roomDmForm").style.display = "flex"; renderRoomFriends(); renderRoomDm(); }
function clearRoomDm() { roomDmPeer = null; $("roomDmBanner").style.display = "none"; $("roomDmForm").style.display = "none"; $("roomDmMessages").innerHTML = ""; renderRoomFriends(); }
function renderRoomDm() { if (!roomDmPeer || !currentUser.uid) return; const msgs = friendsChatMsgs.filter(m => (m.uid === currentUser.uid && m.toUid === roomDmPeer.uid) || (m.uid === roomDmPeer.uid && m.toUid === currentUser.uid)); $("roomDmMessages").innerHTML = msgs.map(m => `<div class="chat-msg"><strong>${m.user}:</strong> ${m.text}</div>`).join("") || `<div class="chat-msg system">Say hi to ${roomDmPeer.name}!</div>`; }

function renderSocialDmStrip() {
  const strip = $("socialDmAvatarStrip"); if (!strip) return;
  const mutual = getMutualFriends();
  if (!currentUser.uid || !mutual.length) { strip.style.display = "none"; strip.innerHTML = ""; return; }
  strip.style.display = "flex"; const activeId = activeDmPeer?.uid || mutual[0]?.uid;
  strip.innerHTML = mutual.map(f => `<button type="button" class="social-dm-avatar-btn ${activeId === f.uid ? "active" : ""}" title="${f.name}" onclick="openFriendDm('${f.uid}','${f.name}')"><img src="${f.img}"/>${isUserOnline(f.uid) ? `<span class="online-dot"></span>` : ""}</button>`).join("");
}
function renderSocialChat() {
  renderSocialDmStrip();
  const mutual = getMutualFriends(), form = $("socialChatForm"), bar = $("socialDmPeerBar"), box = $("socialChatContent");
  if (!currentUser.uid || !mutual.length) { form.style.display = "none"; bar.style.display = "none"; box.innerHTML = `<div class="chat-msg system">Mutual follow required.</div>`; return; }
  form.style.display = "flex"; const peer = activeDmPeer || mutual[0]; bar.style.display = "flex";
  bar.innerHTML = `<span>${peer.name}</span><button type="button" onclick="activeDmPeer=null;renderSocialChat();">All</button>`;
  const msgs = friendsChatMsgs.filter(m => (m.uid === currentUser.uid && m.toUid === peer.uid) || (m.uid === peer.uid && m.toUid === currentUser.uid));
  box.innerHTML = msgs.map(m => `<div class="chat-msg"><strong>${m.user}:</strong> ${m.text}</div>`).join("") || `<div class="chat-msg system">Say hi to ${peer.name}!</div>`;
}

async function followUser(m) {
  if (!currentUser.uid || !db || !m.uid || m.uid === currentUser.uid || myFollowing.some(f => f.uid === m.uid)) return;
  myFollowing.push({ uid: m.uid, name: m.name, img: m.img });
  await db.collection("users").doc(currentUser.uid).set({ following: myFollowing }, { merge: true });
  await db.collection("users").doc(m.uid).set({ followers: firebase.firestore.FieldValue.arrayUnion(currentUser.uid) }, { merge: true });
  updateProfileStats(); renderSocialList(); renderRoomFriends(); renderSocialChat();
}
async function unfollowUser(uid) {
  if (!currentUser.uid || !db) return;
  myFollowing = myFollowing.filter(f => f.uid !== uid);
  await db.collection("users").doc(currentUser.uid).set({ following: myFollowing }, { merge: true });
  await db.collection("users").doc(uid).set({ followers: firebase.firestore.FieldValue.arrayRemove(currentUser.uid) }, { merge: true });
  updateProfileStats(); renderSocialList(); renderRoomFriends(); renderSocialChat();
}

function getLanguagePopularity(lang) {
  return rooms.reduce((acc, r) => acc + (r.language === lang ? 1 + (r.members?.length || 0) : 0), 0);
}
function syncExpandToggleUi() {
  $("langBarWrapper")?.classList.toggle("collapsed-mode", !isLangExpanded);
  $("filterTabs")?.classList.toggle("collapsed", !isLangExpanded);
  $("expandChevron")?.classList.toggle("rotated", isLangExpanded);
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
  allTab.onclick = () => { searchChips = []; searchQuery = ""; if ($("searchInput")) $("searchInput").value = ""; renderSearchChips(); selectLanguage("All"); };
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
        : `${r.topic} ${r.language} ${r.level} ${r.owner}`.toLowerCase();
    return langMatch && terms.every(t => hay.includes(t));
  });
}
function renderRooms() {
  const box = $("roomsContainer"); if (!box) return;
  box.innerHTML = "";
  const list = getFilteredRooms().sort((a, b) => (currentUser.uid && a.ownerUid === currentUser.uid ? -1 : 1));
  list.forEach(r => {
    const full = r.maxUsers > 0 && r.members.length >= r.maxUsers, mine = currentUser.uid && r.ownerUid === currentUser.uid, locked = Boolean(r.locked);
    let av = r.members.map(m => `<div class="member-slot" onclick='openMemberProfilePopover(event,${JSON.stringify(m).replace(/'/g, "&#39;")})'><img src="${m.img}" class="avatar-img-circle"/><span class="member-name-mini">${m.name}</span><span class="likes-count">♥ ${m.likes || 0}</span></div>`).join("");
    if (!r.maxUsers && !r.members.length) av = `<div class="unlimited-pill">Unlimited spots open</div>`;
    else if (r.maxUsers > 0) for (let i = r.members.length; i < r.maxUsers; i++) av += `<div class="avatar-empty"></div>`;
    const card = document.createElement("div"); card.className = `room-card ${mine ? "my-room" : ""} ${full ? "is-full" : ""} ${locked ? "is-locked" : ""}`;
    const btnText = locked && !mine ? "Room locked" : full ? "This group is full." : "Join and talk now";
    const disabled = (locked && !mine) || full;
    card.innerHTML = `<div><div class="card-header"><div class="card-title-group"><div class="mini-ring"></div><div><span class="card-lang">${r.language}</span><span class="card-level">${r.level}</span>${mine ? `<span class="card-badge-you">Yours</span>` : ""}</div></div><div>${mine ? `<button type="button" class="card-edit-btn" onclick="openEditGroupModal('${r.id}')">✎</button>` : ""}<button type="button" class="card-gear-btn" onclick="openRoomPopover(event,'${r.id}')">⚙</button></div></div><div class="card-topic">${r.topic}</div><div class="avatars-row">${av}</div></div><button type="button" class="btn-join-dashed" ${disabled ? "disabled" : `onclick="joinRoom('${r.id}')"`}>${btnText}</button>`;
    box.appendChild(card);
  });
}

function resetSpotlightHint() { activeSpotlightKey = null; if ($("spotlightArea")) $("spotlightArea").innerHTML = `<p class="spotlight-hint">Click any profile below to view photo, video, or YouTube stream</p>`; }
function showVideoInSpotlight(stream, label, muted = true) { if (!$("spotlightArea")) return; $("spotlightArea").innerHTML = `<video id="spotlightLiveVideo" class="spotlight-video" autoplay playsinline ${muted ? "muted" : ""}></video><div style="font-size:13px;color:#7dd3fc;">${label}</div>`; if ($("spotlightLiveVideo")) $("spotlightLiveVideo").srcObject = stream; }
function spotlightMember(m, color, tile) {
  const k = m.socketId || m.uid || m.name; if (activeSpotlightKey === k) { resetSpotlightHint(); return; } activeSpotlightKey = k;
  document.querySelectorAll(".strip-tile").forEach(t => t.classList.remove("selected")); tile?.classList.add("selected");
  const isMe = (socket && m.socketId === socket.id) || (currentUser.uid && m.uid === currentUser.uid);
  if (isMe && myYtVideo) return showYoutubeInSpotlight(myYtVideo, currentUser.name);
  if (!isMe && m.ytVideo) return showYoutubeInSpotlight(m.ytVideo, m.name);
  if (isMe && isScreenSharing && screenStream) return showVideoInSpotlight(screenStream, `${currentUser.name} (Screen)`, true);
  if (isMe && isCamOn && localVideoStream) return showVideoInSpotlight(localVideoStream, `${currentUser.name} (Cam)`, true);
  if (!isMe && remoteVideoStreams[m.socketId]) return showVideoInSpotlight(remoteVideoStreams[m.socketId], m.name, false);
  if ($("spotlightArea")) $("spotlightArea").innerHTML = `<div class="spotlight-card"><img src="${m.img}" class="spotlight-avatar"/><div style="font-size:20px;font-weight:700;">${m.name}</div></div>`;
}
function renderRoomStage(members) {
  const strip = $("stageMembers"); if (!strip) return;
  strip.innerHTML = "";
  const list = members?.length ? members : [{ socketId: socket?.id || "me", uid: currentUser.uid, name: currentUser.name, initials: currentUser.initials, img: currentUser.img }];
  list.forEach((m, i) => {
    const isMe = (socket && m.socketId === socket.id) || (currentUser.uid && m.uid === currentUser.uid);
    const tile = document.createElement("div"); tile.className = "strip-tile"; if (isMe) tile.id = "my-strip-tile";
    tile.innerHTML = `<img src="${m.img}"/><div class="strip-fallback" style="display:none;background:${avatarColors[i % 6]}">${m.initials}</div>${(isMe ? myYtVideo : m.ytVideo) ? `<span class="yt-live-badge">YT</span>` : ""}${!isMe ? `<button type="button" class="strip-gear" onclick="event.stopPropagation();openMemberProfilePopover(event,${JSON.stringify(m).replace(/'/g, "&#39;")});">⚙</button>` : ""}<span class="strip-name">${m.name}</span><div class="eq-bars" ${isMe ? 'id="my-eq-bars"' : ""}><div class="eq-bar"></div><div class="eq-bar"></div><div class="eq-bar"></div></div>`;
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

async function joinRoom(id) {
  const r = rooms.find(x => String(x.id) === String(id)); if (!r) return;
  if (r.locked && currentUser.uid !== r.ownerUid) { alert("Room is locked."); return; }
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
function openSocialFromMenu() { if (currentRoomId) return; $("profileDropdown").classList.remove("open"); $("socialPanel").classList.add("open"); }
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
  $("searchInput")?.addEventListener("input", e => { searchQuery = e.target.value.toLowerCase(); buildLanguageUI(); renderRooms(); });
  $("searchBtn")?.addEventListener("click", () => { const v = ($("searchInput")?.value || "").trim(); if (v) addChip(v); else { buildLanguageUI(); renderRooms(); } });
  document.querySelectorAll(".grid-btn").forEach(b => b.addEventListener("click", () => { document.querySelectorAll(".grid-btn").forEach(x => x.classList.remove("active")); b.classList.add("active"); $("roomsContainer").className = `rooms-grid cols-${b.dataset.cols}`; }));
  $("expandLangsBtn")?.addEventListener("click", () => { isLangExpanded = !isLangExpanded; syncExpandToggleUi(); });
  $("scrollFabBtn")?.addEventListener("click", () => window.scrollTo({ top: document.body.scrollHeight, behavior: "smooth" }));
  $("socialFabBtn")?.addEventListener("click", () => { if (currentRoomId) return; const open = $("socialPanel").classList.toggle("open"); if (open) { lastReadDmAt = Date.now(); updateSocialUnreadDot(); } });
  $("closeSocialBtn")?.addEventListener("click", () => $("socialPanel").classList.remove("open"));
  document.querySelectorAll(".social-tab").forEach(t => t.addEventListener("click", () => { document.querySelectorAll(".social-tab").forEach(x => x.classList.remove("active")); t.classList.add("active"); const p = t.dataset.tab === "people"; $("socialPeopleView").style.display = p ? "flex" : "none"; $("socialChatView").style.display = p ? "none" : "flex"; if (!p) { lastReadDmAt = Date.now(); updateSocialUnreadDot(); renderSocialChat(); } }));
  document.querySelectorAll('input[name="socialFilter"]').forEach(r => r.addEventListener("change", e => { showingFollowersMode = false; document.querySelector(".btn-followers-pill")?.classList.remove("active"); socialFilter = e.target.value; renderSocialList(); }));
  $("socialSearchInput")?.addEventListener("input", e => { socialSearch = e.target.value.toLowerCase(); renderSocialList(); });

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
  $("ytSearchForm")?.addEventListener("submit", async e => { e.preventDefault(); const q = $("ytSearchInput").value.trim(); const vids = await (await fetch(`/api/yt-search?q=${encodeURIComponent(q)}`)).json().catch(() => []); $("ytResultsList").innerHTML = vids.map(v => `<button type="button" class="yt-item" onclick='playYoutubeAsStream(${JSON.stringify(v).replace(/'/g, "&#39;")})'><img src="${v.thumbnail}"/><div><div class="yt-item-title">${v.title}</div></div></button>`).join(""); });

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

  socket?.on("connect", () => { $("conn-status").textContent = "Online"; $("conn-status").style.color = "#10b981"; });
  socket?.on("disconnect", () => { $("conn-status").textContent = "Reconnecting..."; $("conn-status").style.color = "#ef4444"; });
  socket?.on("room-join-denied", ({ reason }) => alert(reason));
  socket?.on("kicked-from-room", () => { alert("You were kicked from the room."); leaveRoomCompletely(); });
  socket?.on("room-moderated", ({ targetUid, role }) => { if (targetUid === currentUser.uid) $("myRoleBadge").textContent = role; });
  socket?.on("user-joined", async id => { const pc = createPeerConnection(id); const o = await pc.createOffer(); await pc.setLocalDescription(o); socket.emit("webrtc-offer", { targetId: id, offer: o }); });
  socket?.on("webrtc-offer", async ({ senderId, offer }) => { const pc = peerConnections[senderId] || createPeerConnection(senderId); await pc.setRemoteDescription(new RTCSessionDescription(offer)); const a = await pc.createAnswer(); await pc.setLocalDescription(a); socket.emit("webrtc-answer", { targetId: senderId, answer: a }); });
  socket?.on("webrtc-answer", async ({ senderId, answer }) => { await peerConnections[senderId]?.setRemoteDescription(new RTCSessionDescription(answer)); });
  socket?.on("webrtc-ice-candidate", async ({ senderId, candidate }) => { if (candidate) await peerConnections[senderId]?.addIceCandidate(new RTCIceCandidate(candidate)); });
  socket?.on("user-left", id => { peerConnections[id]?.close(); delete peerConnections[id]; $(`audio-${id}`)?.remove(); });
  socket?.on("chat-message", ({ user, text }) => { const box = $("chatMessages"); box.innerHTML += `<div class="chat-msg"><strong>${user}:</strong> ${text}</div>`; box.scrollTop = box.scrollHeight; });
  socket?.on("rooms-updated", sr => { if (sr?.length) { rooms = sr; buildLanguageUI(); renderRooms(); renderSocialList(); if (currentRoomId) { const a = rooms.find(x => String(x.id) === String(currentRoomId)); if (a) renderRoomStage(a.members); } } });
});
