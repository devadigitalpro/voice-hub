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
const ALL_SCOPES = ["language", "level", "topic", "users", "group"];
const avatarColors = ["#e11d48","#0d9488","#9333ea","#d97706","#2563eb","#059669"];

// Brand Logo SVG & Professional Studio Mic SVGs
const VH_LOGO_SVG = `<svg viewBox="0 0 36 36" width="24" height="24" aria-hidden="true"><defs><linearGradient id="vhC" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#38bdf8"/><stop offset="100%" stop-color="#0a84ff"/></linearGradient></defs><path d="M18 3C9.7 3 3 9.2 3 16.9c0 3.7 1.6 7.1 4.2 9.5-.4 2.2-1.4 4.1-2.5 5.4-.3.4 0 1 .5.9 2.7-.4 5.2-1.5 7.1-2.7 1.8.5 3.7.8 5.7.8 8.3 0 15-6.2 15-13.9C33 9.2 26.3 3 18 3z" fill="url(#vhC)"/><rect x="11.5" y="13.5" width="3" height="7" rx="1.5" fill="#070d18"/><rect x="16.5" y="10" width="3" height="14" rx="1.5" fill="#070d18"/><rect x="21.5" y="13.5" width="3" height="7" rx="1.5" fill="#070d18"/></svg>`;
const SVG_STUDIO_MIC = `<svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor"><path d="M12 14a3 3 0 0 0 3-3V6a3 3 0 0 0-6 0v5a3 3 0 0 0 3 3zm-1.2-8.2h2.4v.9h-2.4zm0 1.8h2.4v.9h-2.4zm0 1.8h2.4v.9h-2.4z"/><path d="M19 11a1 1 0 1 0-2 0 5 5 0 0 1-10 0 1 1 0 1 0-2 0 7 7 0 0 0 6 6.92V20H8a1 1 0 1 0 0 2h8a1 1 0 1 0 0-2h-3v-2.08A7 7 0 0 0 19 11z"/></svg>`;
const SVG_STUDIO_MIC_OFF = `<svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor"><path d="M12 14a3 3 0 0 0 3-3V6a3 3 0 0 0-6 0v5a3 3 0 0 0 3 3z" opacity=".45"/><path d="M19 11a1 1 0 1 0-2 0 5 5 0 0 1-10 0 1 1 0 1 0-2 0 7 7 0 0 0 6 6.92V20H8a1 1 0 1 0 0 2h8a1 1 0 1 0 0-2h-3v-2.08A7 7 0 0 0 19 11z" opacity=".45"/><line x1="3" y1="3" x2="21" y2="21" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/></svg>`;
const SVG_GEAR = `<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9c.26.604.852.997 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/></svg>`;
const SVG_EDIT = `<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 20h9"/><path d="M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4Z"/></svg>`;
const SVG_PHONE = `<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>`;
const SVG_UNFOLLOW = `<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M16 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="8.5" cy="7" r="4"/><line x1="18" y1="8" x2="23" y2="13"/><line x1="23" y1="8" x2="18" y2="13"/></svg>`;

let rooms = [
  { id: 1, isPermanent: true, locked: false, owner: "VoiceHub Admin", ownerUid: "admin", ownerImg: "https://i.pravatar.cc/120?img=12", createdAt: Date.now(), language: "Tamil", level: "Any Level", topic: "Live Tamil Voice Practice", maxUsers: 0, micPerm: "all", camPerm: "all", members: [], kickedUids: [], roles: {} },
  { id: 2, isPermanent: true, locked: false, owner: "VoiceHub Admin", ownerUid: "admin", ownerImg: "https://i.pravatar.cc/120?img=11", createdAt: Date.now(), language: "English", level: "Any Level", topic: "Live English Voice Practice", maxUsers: 0, micPerm: "all", camPerm: "all", members: [], kickedUids: [], roles: {} },
  { id: 3, isPermanent: true, locked: false, owner: "VoiceHub Admin", ownerUid: "admin", ownerImg: "https://i.pravatar.cc/120?img=33", createdAt: Date.now(), language: "Hindi", level: "Any Level", topic: "Live Hindi Voice Practice", maxUsers: 0, micPerm: "all", camPerm: "all", members: [], kickedUids: [], roles: {} }
];

let sessionRecentRoomIds = [];
try { const s = JSON.parse(sessionStorage.getItem("vh_session_recent") || "[]"); if (Array.isArray(s)) sessionRecentRoomIds = s.map(String); } catch (e) {}
let pinnedFriendUids = [];
try { const p = JSON.parse(localStorage.getItem("vh_pinned_friends") || "[]"); if (Array.isArray(p)) pinnedFriendUids = p.map(String); } catch (e) {}
let favLangs = [];
try { const f = JSON.parse(localStorage.getItem("vh_fav_langs") || "[]"); if (Array.isArray(f)) favLangs = f.map(String); } catch (e) {}

let isLangExpanded = false, selectedLang = "All", searchChips = [], searchQuery = "";
let searchAllMode = true;
let selectedSearchScopes = new Set();
let showFullRooms = true, selectedPlan = "supporter";
let editingRoomId = null, modalSelectedLangs = ["English"], modalLimitMode = "unlimited", modalLimitCount = 2, modalMicPerm = "all", modalLocked = false;
let pendingUnfollowUid = null, isRoomMinimized = false;
let magicMicEnabled = false, magicCamEnabled = false, ipShieldEnabled = true;
let generatedSelfBanOtp = null;

let socialView = "people", openDmTabs = [], activeDmPeer = null, roomDmPeer = null, showingFollowersMode = false;
let currentUser = { uid: null, name: "Guest", email: "", initials: "GU", img: "https://i.pravatar.cc/120?img=11" };
let myFollowing = [], myFollowers = [], allUsersCache = [], onlineUsersMap = {}, socialFilter = "all", socialSearch = "", socialChatSearch = "", friendsChatMsgs = [];
let lastReadDmAt = 0, unsubscribeFriendsChat = null, unsubscribeUsersPresence = null;

let currentRoomId = null, activeSpotlightKey = null, myYtVideo = null;
let localStream = null, localVideoStream = null, screenStream = null;
let isMicOn = false, isCamOn = false, isScreenSharing = false;
let audioCtx = null, analyser = null, meterAnim = null;
const peerConnections = {}, remoteVideoStreams = {};
let ytSearchResults = [];
const $ = (id) => document.getElementById(id);

function escapeHtml(v) { return String(v ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c])); }
function setConnStatus(state) {
  const pill = $("conn-status"); if (!pill) return;
  pill.classList.remove("online", "offline");
  const t = $("connStatusText");
  if (state === "online") { pill.classList.add("online"); if (t) t.textContent = "Online"; }
  else if (state === "offline") { pill.classList.add("offline"); if (t) t.textContent = "Reconnecting…"; }
  else if (t) t.textContent = "Connecting…";
}
function syncBodyScrollLock() {
  const socialOpen = $("socialPanel")?.classList.contains("open");
  const inLobby = !currentRoomId || isRoomMinimized;
  document.body.classList.toggle("no-scroll", Boolean(socialOpen && inLobby));
  document.body.classList.toggle("social-open", Boolean(socialOpen && inLobby));
}
function syncProfileDropdownState(open) {
  $("profileDropdown")?.classList.toggle("open", open);
  $("userPill")?.classList.toggle("open", open);
  $("userPill")?.setAttribute("aria-expanded", String(open));
}
function setScrollArrow(isUp) {
  const btn = $("scrollFabBtn"), tip = $("scrollTooltip"); if (!btn) return;
  btn.innerHTML = isUp
    ? `<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><polyline points="18 15 12 9 6 15"/></svg>`
    : `<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><polyline points="6 9 12 15 18 9"/></svg>`;
  if (tip) tip.textContent = isUp ? "Scroll To Top" : "Scroll To Bottom";
}
function syncSearchScopeUi() {
  $("spAllBtn")?.classList.toggle("active", searchAllMode);
  document.querySelectorAll("#searchScopePopover .sp-pill").forEach(btn => {
    btn.classList.toggle("active", !searchAllMode && selectedSearchScopes.has(btn.dataset.scope));
  });
}

let auth = null, db = null, provider = null, socket = null;
try { if (typeof firebase !== "undefined") { auth = firebase.auth(); provider = new firebase.auth.GoogleAuthProvider(); db = firebase.firestore(); } } catch (e) {}
try { if (typeof io !== "undefined") { socket = io({ reconnection: true, reconnectionDelay: 2000, reconnectionDelayMax: 8000 }); } } catch (e) {}

window.addEventListener("storage", (e) => { if (e.key === "vh_active_tab" && e.newValue && e.newValue !== TAB_ID) { socket?.disconnect(); alert("VoiceHub is active in another tab."); } });

function pushSessionRecentRoom(id) {
  const key = String(id);
  sessionRecentRoomIds = [key, ...sessionRecentRoomIds.filter(x => x !== key)].slice(0, 8);
  try { sessionStorage.setItem("vh_session_recent", JSON.stringify(sessionRecentRoomIds)); } catch (e) {}
}
function togglePinFriend(uid) {
  const key = String(uid);
  if (pinnedFriendUids.includes(key)) pinnedFriendUids = pinnedFriendUids.filter(x => x !== key);
  else pinnedFriendUids.push(key);
  try { localStorage.setItem("vh_pinned_friends", JSON.stringify(pinnedFriendUids)); } catch (e) {}
  renderSocialList(); renderSocialChatList();
}
function toggleFavLang(lang) {
  if (favLangs.includes(lang)) favLangs = favLangs.filter(x => x !== lang);
  else favLangs.push(lang);
  try { localStorage.setItem("vh_fav_langs", JSON.stringify(favLangs)); } catch (e) {}
  renderModalLangList();
}
function sortPinnedFirst(list) {
  return list.slice().sort((a, b) => {
    const ai = pinnedFriendUids.indexOf(String(a.uid)), bi = pinnedFriendUids.indexOf(String(b.uid));
    if (ai !== -1 && bi !== -1) return ai - bi;
    if (ai !== -1) return -1;
    if (bi !== -1) return 1;
    return 0;
  });
}

function findUserRoom(uid) { return rooms.find(r => Array.isArray(r.members) && r.members.some(m => m.uid === uid)); }
function openRoomPreviewModal(uid) {
  const room = findUserRoom(uid); if (!room) { alert("User is not in an active room."); return; }
  $("prmLogo").innerHTML = VH_LOGO_SVG;
  $("prmLang").textContent = room.language;
  $("prmLevel").textContent = room.level;
  $("prmTopic").textContent = room.topic;
  $("prmMembers").innerHTML = room.members.slice(0, 8).map(m => `<div class="member-slot"><img src="${escapeHtml(m.img)}" class="avatar-img-circle" style="width:46px;height:46px;" onerror="this.src='https://i.pravatar.cc/120?img=11'"/><span class="member-name-mini">${escapeHtml(m.name)}</span></div>`).join("") || `<span class="unlimited-pill">No members yet</span>`;
  $("prmJoinBtn").onclick = () => {
    closeRoomPreviewModal();
    $("socialPanel")?.classList.remove("open");
    syncBodyScrollLock();
    joinRoom(room.id);
  };
  $("roomPreviewModal")?.classList.add("show");
}
function closeRoomPreviewModal() { $("roomPreviewModal")?.classList.remove("show"); }

const DOCS = {
  app: ["VoiceHub App", "Install from browser menu (Add to Home Screen)."],
  privacy: ["Privacy Policy", "Recent rooms stay only in your active tab session; no history is stored."],
  contact: ["Contact Us", "Support: support@voicehub.local"],
  about: ["About Us", "Language practice rooms for India & global users."],
  community: ["Community", "Be respectful; use Mod/Block/Kick tools when needed."]
};
function openDocModal(k) { const [t, b] = DOCS[k] || DOCS.about; $("docModalTitle").textContent = t; $("docModalBody").innerHTML = `<p>${b}</p>`; $("docModal").classList.add("show"); }
function closeDocModal() { $("docModal").classList.remove("show"); }

function openSelfBanModal() {
  syncProfileDropdownState(false);
  if (!currentUser.uid) { alert("Please sign in first."); return; }
  generatedSelfBanOtp = null;
  if ($("sbAgreeCheck")) $("sbAgreeCheck").checked = false;
  if ($("sbCodeInput")) $("sbCodeInput").value = "";
  if ($("sbCodeStatus")) $("sbCodeStatus").textContent = "";
  $("selfBanModal")?.classList.add("show");
}
function closeSelfBanModal() { $("selfBanModal")?.classList.remove("show"); }

function syncMicUi() { const btn = $("micBtn"); btn?.classList.toggle("active", isMicOn); btn?.classList.toggle("muted-black", !isMicOn); localStream?.getAudioTracks().forEach(t => { t.enabled = isMicOn; }); }
async function toggleMic() {
  if (!localStream) {
    try {
      localStream = await navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: true, noiseSuppression: true, autoGainControl: magicMicEnabled } });
      startVolumeMeter(localStream); Object.values(peerConnections).forEach(pc => localStream.getTracks().forEach(t => pc.addTrack(t, localStream))); isMicOn = true;
    } catch (e) { isMicOn = false; }
    syncMicUi(); return;
  }
  isMicOn = !isMicOn; syncMicUi();
}
function promptMediaPermission(kind) {
  const bar = $("inlinePermBar"), txt = $("inlinePermText"), btn = $("inlinePermAllowBtn");
  txt.textContent = kind === "camera" ? "Allow Camera?" : "Allow Screen Share?"; bar.style.display = "flex";
  btn.onclick = async () => { hidePermBar(); if (kind === "camera") await toggleCamera(); else await toggleScreenShare(); };
}
function hidePermBar() { $("inlinePermBar").style.display = "none"; }
async function toggleCamera() {
  if (!isCamOn) {
    localVideoStream = await navigator.mediaDevices.getUserMedia({ video: true }); isCamOn = true; $("camBtn").classList.add("active");
    showVideoInSpotlight(localVideoStream, `${currentUser.name} (Camera)`, true);
    Object.values(peerConnections).forEach(pc => pc.addTrack(localVideoStream.getVideoTracks()[0], localVideoStream)); await renegotiatePeers();
  } else { stopCamera(); resetSpotlightHint(); }
}
function stopCamera() { localVideoStream?.getTracks().forEach(t => t.stop()); localVideoStream = null; isCamOn = false; $("camBtn")?.classList.remove("active"); }
async function toggleScreenShare() {
  if (!isScreenSharing) {
    screenStream = await navigator.mediaDevices.getDisplayMedia({ video: true, audio: true }); isScreenSharing = true; $("shareBtn").classList.add("active");
    showVideoInSpotlight(screenStream, `${currentUser.name} (Screen)`, true);
    screenStream.getTracks().forEach(t => { Object.values(peerConnections).forEach(pc => pc.addTrack(t, screenStream)); t.onended = () => stopScreenShare(); });
    await renegotiatePeers();
  } else { stopScreenShare(); resetSpotlightHint(); }
}
function stopScreenShare() { screenStream?.getTracks().forEach(t => t.stop()); screenStream = null; isScreenSharing = false; $("shareBtn")?.classList.remove("active"); }

function saveRoomPermissions() {
  const r = rooms.find(x => String(x.id) === String(currentRoomId)); if (!r) return;
  r.micPerm = $("rsMicPerm")?.value || "all"; r.camPerm = $("rsCamPerm")?.value || "all";
  socket?.emit("update-room", { id: r.id, actorUid: currentUser.uid, micPerm: r.micPerm, camPerm: r.camPerm });
  renderRooms(); alert("Room permissions updated.");
}

function syncLimitUi() {
  if ($("roomMaxMode")) $("roomMaxMode").value = modalLimitMode;
  if ($("limitStepperBox")) $("limitStepperBox").style.display = modalLimitMode === "limited" ? "inline-flex" : "none";
  if ($("limitValueText")) $("limitValueText").textContent = String(modalLimitCount);
}
function syncLockUi() {
  const btn = $("roomLockToggleBtn"); if (!btn) return;
  btn.classList.toggle("locked", modalLocked); btn.classList.toggle("unlocked", !modalLocked);
  btn.setAttribute("aria-pressed", String(modalLocked));
  if ($("lockIconSpan")) $("lockIconSpan").textContent = modalLocked ? "🔒" : "🔓";
  if ($("lockLabelSpan")) $("lockLabelSpan").textContent = modalLocked ? "Locked" : "Private";
}
function syncMicPermUi() { document.querySelectorAll(".mic-perm-btn").forEach(b => b.classList.toggle("active", b.dataset.micPerm === modalMicPerm)); }
function renderModalLangChips() {
  const box = $("roomLangChips"); if (!box) return;
  box.innerHTML = modalSelectedLangs.map((l, i) => `<span class="lang-chip">${escapeHtml(l)}<button type="button" data-rm-lang="${i}">×</button></span>`).join("");
}
function renderModalLangList() {
  const box = $("roomLangListBox"); if (!box) return;
  const sorted = [...ALL_LANGUAGES].sort((a, b) => (favLangs.includes(b) ? 1 : 0) - (favLangs.includes(a) ? 1 : 0));
  box.innerHTML = sorted.map(l => {
    const isFav = favLangs.includes(l);
    return `<div class="lang-list-row" data-pick-lang="${escapeHtml(l)}"><span>${escapeHtml(l)}</span><button type="button" class="btn-star-pin ${isFav ? "pinned" : ""}" style="font-size:15px;" data-fav-lang="${escapeHtml(l)}">${isFav ? "★" : "☆"}</button></div>`;
  }).join("");
}
function openEditGroupModal(id) {
  const r = rooms.find(x => String(x.id) === String(id)); if (!r) return;
  editingRoomId = r.id; $("createModalTitle").textContent = "Edit Group"; $("saveRoomBtn").textContent = "Save Changes";
  $("roomTopic").value = r.topic;
  modalSelectedLangs = String(r.language || "English").split("+").map(s => s.trim()).filter(Boolean).slice(0, 2);
  renderModalLangChips(); renderModalLangList();
  $("roomLevel").value = r.level;
  modalLimitMode = Number(r.maxUsers) > 0 ? "limited" : "unlimited";
  modalLimitCount = Number(r.maxUsers) > 0 ? Number(r.maxUsers) : 2;
  modalMicPerm = r.micPerm || "all"; modalLocked = Boolean(r.locked);
  syncLimitUi(); syncMicPermUi(); syncLockUi(); $("createModal").classList.add("show");
}

function renderSearchChips() {
  const el = $("searchChips"); if (!el) return;
  el.innerHTML = searchChips.map((c, i) => `<span class="search-chip">${escapeHtml(c)}<button type="button" onclick="removeChip(${i})">×</button></span>`).join("");
}
function addChip(v) {
  const t = (v || "").trim(); if (!t) return;
  if (!searchChips.includes(t)) searchChips.push(t);
  if ($("searchInput")) $("searchInput").value = "";
  searchQuery = ""; renderSearchChips(); buildLanguageUI(); renderRooms();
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

let openRoomPopId = null;
function openRoomPopover(e, id) {
  e.stopPropagation();
  const pop = $("roomInfoPopover");
  if (pop.classList.contains("open") && openRoomPopId === String(id)) {
    pop.classList.remove("open"); openRoomPopId = null; return;
  }
  const r = rooms.find(x => String(x.id) === String(id)); if (!r) return;
  openRoomPopId = String(id);
  pop.innerHTML = `<div class="rip-header"><img src="${escapeHtml(r.ownerImg)}" class="rip-avatar" onerror="this.src='https://i.pravatar.cc/120?img=11'"/><div><strong>${escapeHtml(r.owner)}</strong><div style="font-size:11px;color:#7dd3fc;">Owner</div></div></div><div class="rip-row"><span>Language:</span><strong>${escapeHtml(r.language)}</strong></div><div class="rip-row"><span>Level:</span><strong>${escapeHtml(r.level)}</strong></div><div class="rip-row"><span>Capacity:</span><strong>${r.maxUsers || "Unlimited"}</strong></div><div class="rip-row"><span>Members:</span><strong>${r.members.length}</strong></div><div class="rip-row"><span>Status:</span><strong>${r.locked ? "Locked" : "Open"}</strong></div>`;
  pop.style.visibility = "hidden"; pop.classList.add("open");
  const pr = pop.getBoundingClientRect(); pop.style.visibility = "visible";
  const rect = e.currentTarget.getBoundingClientRect();
  let top = rect.bottom + 8, left = Math.max(12, Math.min(window.innerWidth - pr.width - 12, rect.right - pr.width));
  if (top + pr.height > window.innerHeight - 12) top = Math.max(12, rect.top - pr.height - 10);
  pop.style.top = `${top}px`; pop.style.left = `${left}px`;
}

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
    $("appSubpanelBody").innerHTML = `<div class="chat-msg system">Use Report inside profile card to block/flag users globally.</div>`;
  } else {
    $("appSubpanelBody").innerHTML = members.map(m => `<div class="mod-row"><span>${escapeHtml(m.name)}</span><button type="button" onclick="socket?.emit('moderate-room',{roomId:'${r.id}',action:'kick',targetUid:'${m.uid || ""}',targetSocketId:'${m.socketId}'})">Kick</button></div>`).join("") || `<div class="chat-msg system">No kicked users.</div>`;
  }
}
async function toggleMagicMic() { magicMicEnabled = !magicMicEnabled; $("magicMicTile")?.classList.toggle("active", magicMicEnabled); $("magicMicLabel").textContent = magicMicEnabled ? "Krisp ON" : "Krisp Mic"; }
function toggleMagicCamera() { magicCamEnabled = !magicCamEnabled; $("magicCamTile")?.classList.toggle("active", magicCamEnabled); if ($("spotlightLiveVideo")) $("spotlightLiveVideo").style.filter = magicCamEnabled ? "contrast(1.12) saturate(1.2)" : "none"; }
function toggleIpShield() { ipShieldEnabled = !ipShieldEnabled; $("ipShieldTile")?.classList.toggle("active", ipShieldEnabled); }

function showUnfollowConfirm(uid, name) { pendingUnfollowUid = uid; if ($("unfollowConfirmText")) $("unfollowConfirmText").textContent = `⚠️ Unfollow ${name || "this user"}?`; if ($("unfollowConfirmBar")) $("unfollowConfirmBar").style.display = "flex"; renderSocialList(); }
function hideUnfollowConfirm() { pendingUnfollowUid = null; if ($("unfollowConfirmBar")) $("unfollowConfirmBar").style.display = "none"; renderSocialList(); }

function isUserOnline(uid) { const t = onlineUsersMap[uid]; return typeof t === "number" && (Date.now() - t) < 120000; }
function getMutualFriends() { return myFollowing.filter(f => myFollowers.includes(f.uid)); }
function updateProfileStats() { $("pdFollowers").textContent = myFollowers.length; $("pdFriends").textContent = getMutualFriends().length; $("pdFollowing").textContent = myFollowing.length; }
function toggleFollowersMode() { showingFollowersMode = !showingFollowersMode; document.querySelector(".btn-followers-pill")?.classList.toggle("active", showingFollowersMode); renderSocialList(); }

function formatRelativeTime(ms) {
  if (!ms) return "";
  const mins = Math.floor(Math.max(0, Date.now() - ms) / 60000);
  if (mins < 1) return "Just now";
  if (mins < 60) return `${mins}m ago`;
  const hrs = Math.floor(mins / 60);
  return hrs < 24 ? `${hrs}h ago` : `${Math.floor(hrs / 24)}d ago`;
}
function formatDmDateLabel(ms) {
  if (!ms) return "Today";
  const d = new Date(ms), now = new Date();
  if (d.getFullYear() === now.getFullYear() && d.getMonth() === now.getMonth() && d.getDate() === now.getDate()) return "Today";
  const y = new Date(now); y.setDate(now.getDate() - 1);
  if (d.getFullYear() === y.getFullYear() && d.getMonth() === y.getMonth() && d.getDate() === y.getDate()) return "Yesterday";
  return d.toLocaleDateString([], { day: "2-digit", month: "short", year: "numeric" });
}
function getLastMsgWith(peerUid) {
  const list = friendsChatMsgs.filter(m => (m.uid === currentUser.uid && m.toUid === peerUid) || (m.uid === peerUid && m.toUid === currentUser.uid));
  return list.length ? list[list.length - 1] : null;
}

function updateSocialUnreadDot() {
  if (!currentUser.uid) { if ($("socialUnreadDot")) $("socialUnreadDot").style.display = "none"; return; }
  const closedUnread = friendsChatMsgs.some(m => {
    const ms = m.createdAt?.toMillis ? m.createdAt.toMillis() : 0;
    const isIncoming = m.uid !== currentUser.uid && (!m.toUid || m.toUid === currentUser.uid);
    return isIncoming && !openDmTabs.some(t => t.uid === m.uid) && ms > lastReadDmAt;
  });
  if ($("socialUnreadDot")) $("socialUnreadDot").style.display = closedUnread ? "block" : "none";
}
function markAllDmsRead() { lastReadDmAt = Date.now(); updateSocialUnreadDot(); renderSocialChatList(); renderSocialList(); renderOpenDmTabs(); }

function renderOpenDmTabs() {
  const wrap = $("socialOpenAvatars"); if (!wrap) return;
  wrap.innerHTML = openDmTabs.map(p => {
    const active = socialView === "dm" && activeDmPeer?.uid === p.uid ? "active" : "";
    const unread = friendsChatMsgs.some(m => m.uid === p.uid && (m.createdAt?.toMillis ? m.createdAt.toMillis() : 0) > lastReadDmAt);
    return `<button type="button" class="social-open-tab ${active}" data-open-tab-uid="${escapeHtml(p.uid)}" title="${escapeHtml(p.name)} (double-click to close)"><img src="${escapeHtml(p.img || 'https://i.pravatar.cc/100?img=11')}" onerror="this.src='https://i.pravatar.cc/100?img=11'"/>${isUserOnline(p.uid) ? `<span class="online-dot" style="width:9px;height:9px;" aria-hidden="true"></span>` : ""}${unread ? `<span class="tab-unread-dot" style="top:1px;right:1px;width:8px;height:8px;"></span>` : ""}</button>`;
  }).join("");
}
function setSocialView(view) {
  socialView = view;
  document.querySelectorAll(".social-tab").forEach(t => t.classList.toggle("active", (view === "people" && t.dataset.tab === "people") || (view === "chat-list" && t.dataset.tab === "chat")));
  if ($("socialPeopleView")) $("socialPeopleView").style.display = view === "people" ? "flex" : "none";
  if ($("socialChatListView")) $("socialChatListView").style.display = view === "chat-list" ? "flex" : "none";
  if ($("socialDmView")) $("socialDmView").style.display = view === "dm" ? "flex" : "none";
  renderOpenDmTabs();
  if (view === "people") renderSocialList();
  else if (view === "chat-list") renderSocialChatList();
  else if (view === "dm") renderSocialDm();
}
function openFriendDm(uid, name, img) {
  const found = allUsersCache.find(u => u.uid === uid) || myFollowing.find(f => f.uid === uid) || {};
  const peer = { uid, name: name || found.name || "Friend", img: img || found.img || "https://i.pravatar.cc/100?img=11" };
  if (!openDmTabs.some(x => x.uid === uid)) openDmTabs.push(peer);
  activeDmPeer = peer; lastReadDmAt = Date.now(); updateSocialUnreadDot(); setSocialView("dm");
}
function closeDmTab(uid) {
  openDmTabs = openDmTabs.filter(x => x.uid !== uid);
  if (activeDmPeer?.uid === uid) { activeDmPeer = openDmTabs.length ? openDmTabs[openDmTabs.length - 1] : null; setSocialView(activeDmPeer ? "dm" : "chat-list"); }
  else renderOpenDmTabs();
}

function renderSocialList() {
  const el = $("socialListContainer"); if (!el) return;
  const signedOut = $("socialSignedOut"), signedIn = $("socialSignedIn");
  if (!currentUser.uid) { if (signedOut) signedOut.style.display = "flex"; if (signedIn) signedIn.style.display = "none"; el.innerHTML = ""; return; }
  if (signedOut) signedOut.style.display = "none"; if (signedIn) signedIn.style.display = "flex";
  const mutual = getMutualFriends();
  let list = showingFollowersMode
    ? allUsersCache.filter(u => myFollowers.includes(u.uid))
    : socialFilter === "friends" ? mutual : socialFilter === "following" ? myFollowing.filter(f => !myFollowers.includes(f.uid)) : myFollowing;
  if (socialSearch) list = list.filter(u => (u.name || "").toLowerCase().includes(socialSearch));
  list = sortPinnedFirst(list);
  if (!list.length) { el.innerHTML = `<div class="chat-msg system">No users found.</div>`; return; }
  el.innerHTML = list.map(f => {
    const uRoom = findUserRoom(f.uid);
    const isFull = uRoom && uRoom.maxUsers > 0 && uRoom.members.length >= uRoom.maxUsers;
    const isLocked = uRoom && uRoom.locked && uRoom.ownerUid !== currentUser.uid;
    const inMyRoom = uRoom && currentRoomId && String(uRoom.id) === String(currentRoomId);
    const online = isUserOnline(f.uid);
    const sub = uRoom ? `In: ${escapeHtml(uRoom.topic)}` : "";
    const pinned = pinnedFriendUids.includes(String(f.uid));
    const isTarget = pendingUnfollowUid === f.uid;
    const followBack = showingFollowersMode && !myFollowing.some(x => x.uid === f.uid);
    return `
      <div class="social-item ${isTarget ? "unfollow-target" : ""}">
        <button type="button" class="btn-star-pin ${pinned ? "pinned" : ""}" title="${pinned ? "Unpin" : "Pin to top"}" data-pin-uid="${escapeHtml(f.uid)}">${pinned ? "★" : "☆"}</button>
        <div class="social-item-left" data-open-dm="${escapeHtml(f.uid)}" data-open-name="${escapeHtml(f.name || "")}" data-open-img="${escapeHtml(f.img || "")}">
          <div class="avatar-status-wrap"><img src="${escapeHtml(f.img || 'https://i.pravatar.cc/100?img=11')}" onerror="this.src='https://i.pravatar.cc/100?img=11'"/>${online ? `<span class="online-dot" aria-hidden="true"></span>` : ""}</div>
          <div class="social-item-text"><span class="social-item-name">${escapeHtml(f.name || f.uid)}${isTarget ? `<span class="warn-badge" title="Selected for unfollow">⚠️</span>` : ""}</span>${sub ? `<span class="social-item-sub">${sub}</span>` : ""}</div>
        </div>
        <div class="social-actions">
          ${followBack ? `<button type="button" class="btn-follow-back" data-follow-back="${escapeHtml(f.uid)}">Follow back</button>` : ""}
          ${uRoom && !inMyRoom ? `<button type="button" class="btn-icon-clean ${isFull || isLocked ? "blocked" : ""}" title="View ${escapeHtml(uRoom.topic)}" data-preview-room="${escapeHtml(f.uid)}">${SVG_PHONE}</button>` : ""}
          ${inMyRoom ? `<span class="with-you-tag">With you</span>` : ""}
          ${!showingFollowersMode ? `<button type="button" class="btn-icon-clean unfollow" title="Unfollow" data-unfollow="${escapeHtml(f.uid)}" data-unfollow-name="${escapeHtml(f.name || "")}">${SVG_UNFOLLOW}</button>` : ""}
        </div>
      </div>`;
  }).join("");
}

function renderSocialChatList() {
  const el = $("socialChatListContainer"); if (!el) return;
  if (!currentUser.uid) { el.innerHTML = `<div class="chat-msg system">Sign in to view chats.</div>`; return; }
  let list = getMutualFriends();
  if (socialChatSearch) list = list.filter(u => (u.name || "").toLowerCase().includes(socialChatSearch));
  if (!list.length) { el.innerHTML = `<div class="chat-msg system">No conversations yet.</div>`; return; }
  list = sortPinnedFirst(list);
  el.innerHTML = list.map(f => {
    const last = getLastMsgWith(f.uid), ms = last?.createdAt?.toMillis ? last.createdAt.toMillis() : 0;
    const preview = last ? `${last.uid === currentUser.uid ? "You: " : ""}${escapeHtml(last.text)} · ${formatRelativeTime(ms)}` : "";
    const inOpenTab = openDmTabs.some(t => t.uid === f.uid);
    const unread = !inOpenTab && last && last.uid !== currentUser.uid && ms > lastReadDmAt;
    const pinned = pinnedFriendUids.includes(String(f.uid));
    return `
      <div class="social-item">
        <button type="button" class="btn-star-pin ${pinned ? "pinned" : ""}" data-pin-uid="${escapeHtml(f.uid)}">${pinned ? "★" : "☆"}</button>
        <div class="social-item-left" data-open-dm="${escapeHtml(f.uid)}" data-open-name="${escapeHtml(f.name || "")}" data-open-img="${escapeHtml(f.img || "")}">
          <div class="avatar-status-wrap"><img src="${escapeHtml(f.img || 'https://i.pravatar.cc/100?img=11')}" onerror="this.src='https://i.pravatar.cc/100?img=11'"/>${isUserOnline(f.uid) ? `<span class="online-dot" aria-hidden="true"></span>` : ""}</div>
          <div class="social-item-text"><span class="social-item-name">${escapeHtml(f.name)}</span>${preview ? `<span class="social-item-sub">${preview}</span>` : ""}</div>
        </div>
        ${unread ? `<span class="blue-unread-dot" aria-hidden="true"></span>` : ""}
      </div>`;
  }).join("");
}

function renderDmBubbles(box, msgs, emptyText) {
  if (!box) return;
  if (!msgs.length) { box.innerHTML = `<div class="chat-msg system">${escapeHtml(emptyText)}</div>`; return; }
  let lastDay = "", html = "";
  msgs.forEach(m => {
    const ms = m.createdAt?.toMillis ? m.createdAt.toMillis() : (typeof m.createdAt === "number" ? m.createdAt : 0);
    const day = formatDmDateLabel(ms);
    if (day !== lastDay) { lastDay = day; html += `<div class="dm-date-divider">${escapeHtml(day)}</div>`; }
    const mine = m.uid === currentUser.uid;
    const timeStr = ms ? new Date(ms).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }) : "now";
    html += `<div class="dm-bubble ${mine ? "outgoing" : "incoming"}"><span>${escapeHtml(m.text)}</span><span class="dm-meta">${escapeHtml(timeStr)}</span></div>`;
  });
  box.innerHTML = html; box.scrollTop = box.scrollHeight;
}
function renderSocialDm() {
  const box = $("socialChatContent"); if (!box) return;
  if (!currentUser.uid || !activeDmPeer) { box.innerHTML = `<div class="chat-msg system">Select a friend to start chatting.</div>`; return; }
  const msgs = friendsChatMsgs.filter(m => (m.uid === currentUser.uid && m.toUid === activeDmPeer.uid) || (m.uid === activeDmPeer.uid && m.toUid === currentUser.uid));
  renderDmBubbles(box, msgs, `Say "Hi!" to ${activeDmPeer.name}`);
}

function renderRoomFriends() {
  const mutual = getMutualFriends(), strip = $("roomFriendActiveStrip"), list = $("roomFriendsList");
  if (!currentUser.uid) { if (strip) strip.innerHTML = ""; if (list) list.innerHTML = `<div class="chat-msg system">Sign in to see friends.</div>`; return; }
  if (!mutual.length) { if (strip) strip.innerHTML = ""; if (list) list.innerHTML = `<div class="chat-msg system">Mutual follow required for friends.</div>`; return; }
  if (strip) strip.innerHTML = mutual.map(f => `<button type="button" class="friend-chip-btn ${roomDmPeer?.uid === f.uid ? "active" : ""}" data-dm-uid="${escapeHtml(f.uid)}" data-dm-name="${escapeHtml(f.name || "")}"><img src="${escapeHtml(f.img)}"/><span>${escapeHtml(f.name)}</span></button>`).join("");
  if (list) list.innerHTML = sortPinnedFirst(mutual).map(f => {
    const uRoom = findUserRoom(f.uid), sub = uRoom ? `In: ${escapeHtml(uRoom.topic)}` : "";
    return `<div class="social-item"><div class="social-item-left" data-dm-uid="${escapeHtml(f.uid)}" data-dm-name="${escapeHtml(f.name || "")}"><div class="avatar-status-wrap"><img src="${escapeHtml(f.img)}"/>${isUserOnline(f.uid) ? `<span class="online-dot" aria-hidden="true"></span>` : ""}</div><div class="social-item-text"><span class="social-item-name">${escapeHtml(f.name)}</span>${sub ? `<span class="social-item-sub">${sub}</span>` : ""}</div></div></div>`;
  }).join("");
}
function selectRoomDm(uid, name) { roomDmPeer = { uid, name }; $("roomDmBanner").style.display = "flex"; $("roomDmPeerName").textContent = `Chat: ${name}`; $("roomDmForm").style.display = "flex"; renderRoomFriends(); renderRoomDm(); }
function clearRoomDm() { roomDmPeer = null; $("roomDmBanner").style.display = "none"; $("roomDmForm").style.display = "none"; $("roomDmMessages").innerHTML = ""; renderRoomFriends(); }
function renderRoomDm() {
  if (!roomDmPeer || !currentUser.uid) return;
  const msgs = friendsChatMsgs.filter(m => (m.uid === currentUser.uid && m.toUid === roomDmPeer.uid) || (m.uid === roomDmPeer.uid && m.toUid === currentUser.uid));
  renderDmBubbles($("roomDmMessages"), msgs, `Say hi to ${roomDmPeer.name}!`);
}

async function followUser(m) {
  if (!currentUser.uid || !db || !m.uid || m.uid === currentUser.uid || myFollowing.some(f => f.uid === m.uid)) return;
  myFollowing.push({ uid: m.uid, name: m.name, img: m.img });
  try {
    await db.collection("users").doc(currentUser.uid).set({ following: myFollowing }, { merge: true });
    await db.collection("users").doc(m.uid).set({ followers: firebase.firestore.FieldValue.arrayUnion(currentUser.uid) }, { merge: true });
  } catch (err) {}
  updateProfileStats(); renderSocialList(); renderRoomFriends(); renderSocialChatList();
}
async function unfollowUser(uid) {
  if (!currentUser.uid || !db) return;
  myFollowing = myFollowing.filter(f => f.uid !== uid);
  try {
    await db.collection("users").doc(currentUser.uid).set({ following: myFollowing }, { merge: true });
    await db.collection("users").doc(uid).set({ followers: firebase.firestore.FieldValue.arrayRemove(currentUser.uid) }, { merge: true });
  } catch (err) {}
  updateProfileStats(); renderSocialList(); renderRoomFriends(); renderSocialChatList();
}

function applyLangBarHeight() {
  const tabs = $("filterTabs"); if (!tabs) return;
  tabs.classList.toggle("collapsed", !isLangExpanded);
  tabs.style.maxHeight = isLangExpanded ? `${tabs.scrollHeight}px` : "32px";
}
function getLanguagePopularity(lang) { return rooms.reduce((acc, r) => acc + (String(r.language).toLowerCase().includes(lang.toLowerCase()) ? 1 + (r.members?.length || 0) : 0), 0); }
function buildLanguageUI() {
  const tabs = $("filterTabs"); if (!tabs) return; tabs.innerHTML = "";
  const toggleBtn = document.createElement("button");
  toggleBtn.type = "button"; toggleBtn.className = `tab expand-toggle-btn ${isLangExpanded ? "open" : ""}`;
  toggleBtn.innerHTML = `<span class="expand-chevron ${isLangExpanded ? "rotated" : ""}">▾</span> ${isLangExpanded ? "Collapse" : "Expand"}`;
  toggleBtn.onclick = () => {
    isLangExpanded = !isLangExpanded; toggleBtn.classList.toggle("open", isLangExpanded);
    toggleBtn.innerHTML = `<span class="expand-chevron ${isLangExpanded ? "rotated" : ""}">▾</span> ${isLangExpanded ? "Collapse" : "Expand"}`;
    applyLangBarHeight();
  };
  tabs.appendChild(toggleBtn);

  const hasSearch = searchChips.length > 0 || (searchQuery || "").trim().length > 0;
  const recentCount = sessionRecentRoomIds.filter(id => rooms.some(r => String(r.id) === id)).length;

  const recentTab = document.createElement("button");
  recentTab.type = "button"; recentTab.className = `tab ${selectedLang === "Recent" ? "active" : ""}`;
  recentTab.textContent = `Recent (${recentCount})`; recentTab.onclick = () => selectLanguage("Recent"); tabs.appendChild(recentTab);

  if (hasSearch) {
    const searchTab = document.createElement("button");
    searchTab.type = "button"; searchTab.className = `tab ${selectedLang === "Search" ? "active" : ""}`;
    searchTab.textContent = `Search (${getSearchMatchedRooms().length})`; searchTab.onclick = () => selectLanguage("Search"); tabs.appendChild(searchTab);
  }

  const allTab = document.createElement("button");
  allTab.type = "button"; allTab.className = `tab ${selectedLang === "All" ? "active" : ""}`;
  allTab.textContent = `All (${rooms.length})`; allTab.onclick = () => selectLanguage("All"); tabs.appendChild(allTab);

  [...ALL_LANGUAGES].sort((a, b) => getLanguagePopularity(b) - getLanguagePopularity(a)).forEach(l => {
    const count = rooms.filter(r => String(r.language).toLowerCase().includes(l.toLowerCase())).length;
    const t = document.createElement("button"); t.type = "button"; t.className = `tab ${selectedLang === l ? "active" : ""}`;
    t.textContent = count > 0 ? `${l} (${count})` : l; t.onclick = () => selectLanguage(l); tabs.appendChild(t);
  });
  requestAnimationFrame(applyLangBarHeight);
}
function selectLanguage(l) { selectedLang = l; buildLanguageUI(); renderRooms(); }

function getSearchMatchedRooms() {
  const terms = [...searchChips, (searchQuery || "").trim()].filter(Boolean).map(x => x.toLowerCase());
  const scopes = (searchAllMode || !selectedSearchScopes.size) ? ALL_SCOPES : Array.from(selectedSearchScopes);
  return rooms.filter(r => {
    const full = r.maxUsers > 0 && r.members.length >= r.maxUsers;
    if (!showFullRooms && full) return false;
    if (!terms.length) return true;
    const parts = [];
    if (scopes.includes("language")) parts.push(String(r.language || ""));
    if (scopes.includes("level")) parts.push(String(r.level || ""));
    if (scopes.includes("topic")) parts.push(String(r.topic || ""));
    if (scopes.includes("users")) parts.push(r.members.map(m => m.name).join(" "));
    if (scopes.includes("group")) parts.push(`${r.owner} ${r.maxUsers || "unlimited"} ${r.locked ? "locked" : "open"}`);
    const hay = parts.join(" ").toLowerCase();
    return terms.some(t => hay.includes(t));
  });
}
function getFilteredRooms() {
  if (selectedLang === "Recent") return rooms.filter(r => sessionRecentRoomIds.includes(String(r.id)));
  if (selectedLang === "Search") return getSearchMatchedRooms();
  if (selectedLang === "All") return rooms.filter(r => showFullRooms || !(r.maxUsers > 0 && r.members.length >= r.maxUsers));
  return rooms.filter(r => String(r.language).toLowerCase().includes(selectedLang.toLowerCase()) && (showFullRooms || !(r.maxUsers > 0 && r.members.length >= r.maxUsers)));
}
function resetAllSearch() { searchChips = []; searchQuery = ""; if ($("searchInput")) $("searchInput").value = ""; renderSearchChips(); selectLanguage("All"); }
function updateSearchResultInfo(shown, total) {
  const info = $("searchResultInfo"); if (!info) return;
  const terms = [...searchChips, (searchQuery || "").trim()].filter(Boolean);
  if (!terms.length && selectedLang === "All") { info.style.display = "none"; info.innerHTML = ""; return; }
  const bits = [`${shown} of ${total} rooms shown`];
  if (terms.length) bits.push(`search: “${escapeHtml(terms.join(", "))}”`);
  if (selectedLang !== "All" && selectedLang !== "Search") bits.push(`filter: ${escapeHtml(selectedLang)}`);
  info.style.display = "flex";
  info.innerHTML = `<span class="sri-text">${bits.join(" · ")}</span><button type="button" id="resetFiltersBtn" class="btn-reset-filters">Reset filters</button>`;
  $("resetFiltersBtn")?.addEventListener("click", resetAllSearch);
}

function renderRooms() {
  const box = $("roomsContainer"); if (!box) return; box.innerHTML = "";
  const list = getFilteredRooms().slice().sort((a, b) => {
    const am = currentUser.uid && a.ownerUid === currentUser.uid ? 1 : 0;
    const bm = currentUser.uid && b.ownerUid === currentUser.uid ? 1 : 0;
    if (am !== bm) return bm - am;
    return (b.createdAt || 0) - (a.createdAt || 0);
  });
  updateSearchResultInfo(list.length, rooms.length);
  if (!list.length) {
    const wrap = document.createElement("div"); wrap.className = "no-rooms-box"; wrap.innerHTML = `<p>No rooms found.</p>`;
    const btn = document.createElement("button"); btn.type = "button"; btn.className = "btn-glass"; btn.textContent = "Clear search & filters"; btn.onclick = resetAllSearch;
    wrap.appendChild(btn); box.appendChild(wrap); return;
  }
  list.forEach(r => {
    const full = r.maxUsers > 0 && r.members.length >= r.maxUsers, mine = currentUser.uid && r.ownerUid === currentUser.uid, locked = Boolean(r.locked);
    const visibleMembers = r.members.slice(0, 10), overflowCount = Math.max(0, r.members.length - 10);
    let av = visibleMembers.map(m => `<div class="member-slot" onclick='openMemberProfilePopover(event,${JSON.stringify(m).replace(/'/g, "&#39;")})'><img src="${escapeHtml(m.img)}" class="avatar-img-circle" onerror="this.src='https://i.pravatar.cc/120?img=11'"/><span class="member-name-mini">${escapeHtml(m.name)}</span><span class="likes-count">♥ ${m.likes || 0}</span></div>`).join("");
    if (!r.maxUsers && !r.members.length) av = `<div class="unlimited-pill">Unlimited spots open</div>`;
    else if (r.maxUsers > 0) for (let i = visibleMembers.length; i < Math.min(r.maxUsers, 10); i++) av += `<div class="avatar-empty"></div>`;

    const micBadge = r.micPerm === "owner" ? `<span class="badge-mic-svg muted" title="Muted for members">${SVG_STUDIO_MIC_OFF}</span>`
      : r.micPerm === "roles" ? `<span class="badge-mic-svg roles" title="Role-based mic">${SVG_STUDIO_MIC}</span><span class="badge-bars"><i></i><i></i><i class="off"></i></span>`
      : `<span class="badge-mic-svg all" title="All can speak">${SVG_STUDIO_MIC}</span>`;
    const overflowBadge = overflowCount > 0 ? `<button type="button" class="badge-overflow" onclick="event.stopPropagation();alert('${r.members.length} users inside this room.');">+${overflowCount}</button>` : "";

    const card = document.createElement("div"); card.className = `room-card ${mine ? "my-room" : ""} ${full ? "is-full" : ""} ${locked ? "is-locked" : ""}`;
    const btnText = locked && !mine ? "Room locked" : full ? "This group is full." : (r.micPerm === "owner" ? "Join and chat now" : "Join and talk now");
    const disabled = (locked && !mine) || full;
    card.innerHTML = `<div><div class="card-header"><div class="card-title-group"><span class="card-logo-wrap">${VH_LOGO_SVG}</span><div><span class="card-lang">${escapeHtml(r.language)}</span><span class="card-level">${escapeHtml(r.level)}</span><span class="card-status-icons">${micBadge}${overflowBadge}</span>${mine ? `<span class="card-badge-you">Yours</span>` : ""}</div></div><div class="card-actions-right">${mine ? `<button type="button" class="card-edit-btn" title="Edit Room" onclick="openEditGroupModal('${r.id}')">${SVG_EDIT}</button>` : ""}<button type="button" class="card-gear-btn" title="Room Info" onclick="openRoomPopover(event,'${r.id}')">${SVG_GEAR}</button></div></div><div class="card-topic">${escapeHtml(r.topic)}</div><div class="avatars-row">${av}</div></div><button type="button" class="btn-join-dashed" ${disabled ? "disabled" : `onclick="joinRoom('${r.id}')"`}>${btnText}</button>`;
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
  const strip = $("stageMembers"); if (!strip) return; strip.innerHTML = "";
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
    audioCtx = new (window.AudioContext || window.webkitAudioContext)(); analyser = audioCtx.createAnalyser();
    audioCtx.createMediaStreamSource(stream).connect(analyser); analyser.fftSize = 64;
    const data = new Uint8Array(analyser.frequencyBinCount);
    const tick = () => {
      analyser.getByteFrequencyData(data); let sum = 0;
      $("my-eq-bars")?.querySelectorAll(".eq-bar").forEach((b, i) => { const v = data[i * 2 + 1] || 0; sum += v; b.style.width = Math.max(4, Math.min(18, Math.round(v / 12))) + "px"; });
      $("my-strip-tile")?.classList.toggle("speaking", (sum / 3) > 20); meterAnim = requestAnimationFrame(tick);
    };
    tick();
  } catch (e) {}
}
async function renegotiatePeers() { for (const [id, pc] of Object.entries(peerConnections)) { const o = await pc.createOffer(); await pc.setLocalDescription(o); socket?.emit("webrtc-offer", { targetId: id, offer: o }); } }
function createPeerConnection(id) {
  const pc = new RTCPeerConnection({ iceServers: [{ urls: "stun:stun.l.google.com:19302" }] });
  localStream?.getTracks().forEach(t => pc.addTrack(t, localStream)); localVideoStream?.getTracks().forEach(t => pc.addTrack(t, localVideoStream)); screenStream?.getTracks().forEach(t => pc.addTrack(t, screenStream));
  pc.onicecandidate = e => e.candidate && socket?.emit("webrtc-ice-candidate", { targetId: id, candidate: e.candidate });
  pc.ontrack = e => { if (e.track.kind === "video") { remoteVideoStreams[id] = e.streams[0]; showVideoInSpotlight(e.streams[0], "Live Video", false); } else { let a = $(`audio-${id}`) || document.createElement("audio"); a.id = `audio-${id}`; a.autoplay = true; a.srcObject = e.streams[0]; document.body.appendChild(a); } };
  peerConnections[id] = pc; return pc;
}
function teardownPeerConnections() { Object.keys(peerConnections).forEach(id => { try { peerConnections[id].close(); } catch (e) {} delete peerConnections[id]; }); document.querySelectorAll("audio[id^='audio-']").forEach(el => el.remove()); }

async function joinRoom(id) {
  const r = rooms.find(x => String(x.id) === String(id)); if (!r) return;
  if (r.locked && currentUser.uid !== r.ownerUid) { alert("Room is locked."); return; }
  if (currentRoomId && String(currentRoomId) !== String(id)) { socket?.emit("leave-room", currentRoomId); teardownPeerConnections(); stopCamera(); stopScreenShare(); stopMyYoutubeStream(); }
  pushSessionRecentRoom(id);
  currentRoomId = String(id); isRoomMinimized = false; isMicOn = false; syncMicUi(); clearRoomDm();
  $("socialPanel")?.classList.remove("open"); syncBodyScrollLock();
  $("minimizedRoomBar").style.display = "none";
  $("lobbyView").style.display = "none"; $("roomView").style.display = "flex"; $("lobbyFabs").style.display = "none";
  $("myRoleBadge").textContent = (currentUser.uid && r.ownerUid === currentUser.uid) ? "Owner" : (r.roles?.[currentUser.uid] || "Guest");
  $("activeRoomTitle").textContent = r.topic; $("activeRoomMeta").textContent = `${r.language} • ${r.level}`;
  if ($("rsMicPerm")) $("rsMicPerm").value = r.micPerm || "all";
  if ($("rsCamPerm")) $("rsCamPerm").value = r.camPerm || "all";
  resetSpotlightHint(); renderRoomStage(r.members); renderRoomFriends();
  socket?.emit("join-room", { roomId: id, user: currentUser });
}
function minimizeToLobby() {
  if (!currentRoomId) return;
  isRoomMinimized = true;
  $("roomView").style.display = "none"; $("lobbyView").style.display = "block"; $("lobbyFabs").style.display = "flex";
  $("minimizedRoomBar").style.display = "flex"; syncBodyScrollLock(); buildLanguageUI();
}
function restoreRoomView() {
  if (!currentRoomId) return;
  isRoomMinimized = false;
  $("minimizedRoomBar").style.display = "none"; $("lobbyView").style.display = "none"; $("roomView").style.display = "flex"; $("lobbyFabs").style.display = "none";
  $("socialPanel")?.classList.remove("open"); syncBodyScrollLock();
}
function leaveRoomCompletely() {
  if (currentRoomId) socket?.emit("leave-room", currentRoomId);
  stopCamera(); stopScreenShare(); stopMyYoutubeStream(); teardownPeerConnections();
  if (meterAnim) cancelAnimationFrame(meterAnim); if (audioCtx) { try { audioCtx.close(); } catch (e) {} audioCtx = null; }
  localStream?.getTracks().forEach(t => t.stop()); localStream = null; currentRoomId = null; isRoomMinimized = false;
  $("minimizedRoomBar").style.display = "none"; $("roomView").style.display = "none"; $("lobbyView").style.display = "block"; $("lobbyFabs").style.display = "flex";
  syncBodyScrollLock(); buildLanguageUI();
}
function switchRoomSidebar(tab) {
  ["chat", "friends", "apps", "settings"].forEach(t => $(`rt${t[0].toUpperCase() + t.slice(1)}Tab`)?.classList.toggle("active", t === tab));
  $("roomChatPane").style.display = tab === "chat" ? "flex" : "none";
  $("roomFriendsPane").style.display = tab === "friends" ? "flex" : "none";
  $("roomAppsPane").style.display = tab === "apps" ? "flex" : "none";
  $("roomSettingsPane").style.display = tab === "settings" ? "flex" : "none";
  if (tab === "friends") renderRoomFriends();
}
function openSocialFromMenu() {
  if (currentRoomId && !isRoomMinimized) return;
  syncProfileDropdownState(false);
  $("socialPanel").classList.add("open"); syncBodyScrollLock(); setSocialView(socialView);
}
function openSettings() { syncProfileDropdownState(false); $("settingsModal").classList.add("show"); }
function closeSettings() { showFullRooms = $("showFullToggle").value === "yes"; $("settingsModal").classList.remove("show"); renderRooms(); }
function openPremiumModal() { syncProfileDropdownState(false); $("premiumModal").classList.add("show"); }
function closePremiumModal() { $("premiumModal").classList.remove("show"); }
function selectPlan(p) { selectedPlan = p; $("planSupporterBtn").classList.toggle("active", p === "supporter"); $("planPlusBtn").classList.toggle("active", p === "plus"); }
function clearDmTarget() { activeDmPeer = null; $("dmBanner").style.display = "none"; }

async function startRazorpayCheckout() {
  const res = await fetch("/api/razorpay/create-order", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ plan: selectedPlan, uid: currentUser.uid }) });
  const d = await res.json(); if (!res.ok || !d.configured) { $("paymentStatusBox").textContent = d.message || "Add Razorpay keys in Render Environment."; return; }
  new Razorpay({ key: d.keyId || RAZORPAY_PUBLIC_KEY_ID, amount: d.order.amount, currency: d.order.currency, name: "VoiceHub", order_id: d.order.id }).open();
}
async function startPaypalCheckout() {
  const cfg = await (await fetch("/api/paypal/config")).json().catch(() => ({}));
  if (!cfg.configured && PAYPAL_PUBLIC_CLIENT_ID.includes("REPLACE_")) { $("paymentStatusBox").textContent = "Add PAYPAL_CLIENT_ID in Render Environment."; return; }
  $("paymentStatusBox").textContent = "PayPal checkout ready.";
}

document.addEventListener("DOMContentLoaded", () => {
  window.addEventListener("scroll", () => {
    setScrollArrow((window.innerHeight + window.scrollY) >= (document.body.offsetHeight - 120));
    $("roomInfoPopover")?.classList.remove("open");
    openRoomPopId = null;
  });
  if ($("scrollFabBtn")) {
    setScrollArrow(false);
    $("scrollFabBtn").addEventListener("click", () => {
      const nearBottom = (window.innerHeight + window.scrollY) >= (document.body.offsetHeight - 120);
      window.scrollTo({ top: nearBottom ? 0 : document.body.scrollHeight, behavior: "smooth" });
    });
  }

  try {
    const savedTheme = localStorage.getItem("vh_theme") || "dark";
    const isLight = savedTheme === "light";
    document.body.classList.toggle("light-theme", isLight);
    if ($("lightThemeToggle")) $("lightThemeToggle").checked = isLight;
  } catch (e) {}

  $("lightThemeToggle")?.addEventListener("change", e => {
    const isLight = Boolean(e.target.checked);
    document.body.classList.toggle("light-theme", isLight);
    try { localStorage.setItem("vh_theme", isLight ? "light" : "dark"); } catch (err) {}
  });

  $("copyIdBtn")?.addEventListener("click", async () => {
    const txt = ($("pdUserId")?.textContent || "").trim();
    if (!txt || txt === "—") return;
    try { await navigator.clipboard.writeText(txt); }
    catch (e) { const ta = document.createElement("textarea"); ta.value = txt; document.body.appendChild(ta); ta.select(); document.execCommand("copy"); ta.remove(); }
    const btn = $("copyIdBtn");
    if (btn) {
      btn.textContent = "✓ Copied"; btn.classList.add("copied");
      setTimeout(() => { btn.textContent = "Copy ID"; btn.classList.remove("copied"); }, 1800);
    }
  });

  $("sbSendCodeBtn")?.addEventListener("click", () => {
    generatedSelfBanOtp = String(Math.floor(100000 + Math.random() * 900000));
    $("sbCodeStatus").textContent = `Demo code: ${generatedSelfBanOtp}`;
  });
  $("sbSubmitBtn")?.addEventListener("click", async () => {
    if (!$("sbAgreeCheck")?.checked) { alert("Please confirm and agree to the rules first."); return; }
    const entered = ($("sbCodeInput")?.value || "").trim();
    if (!generatedSelfBanOtp || entered !== generatedSelfBanOtp) { alert("Please enter the valid confirmation code."); return; }
    const days = Number(document.querySelector('input[name="sbDays"]:checked')?.value || 7);
    if (currentUser.uid && db) {
      await db.collection("users").doc(currentUser.uid).set({ selfBanUntil: Date.now() + days * 24 * 60 * 60 * 1000, selfBanDays: days, selfBanEmail: currentUser.email }, { merge: true });
    }
    closeSelfBanModal(); alert(`Self-ban request saved for ${days} day${days === 1 ? "" : "s"}.`); auth?.signOut();
  });

  syncSearchScopeUi(); renderModalLangChips(); renderModalLangList(); syncLimitUi(); syncMicPermUi(); syncLockUi(); buildLanguageUI(); renderRooms();

  $("roomLangBox")?.addEventListener("click", e => {
    if (e.target.closest("[data-rm-lang]")) return;
    const box = $("roomLangListBox"); if (box) box.style.display = box.style.display === "none" ? "flex" : "none";
  });
  $("roomLangListBox")?.addEventListener("click", e => {
    const fav = e.target.closest("[data-fav-lang]");
    if (fav) { e.stopPropagation(); toggleFavLang(fav.dataset.favLang); return; }
    const row = e.target.closest("[data-pick-lang]"); if (!row) return;
    const l = row.dataset.pickLang;
    if (modalSelectedLangs.length >= 2) { $("roomLangListBox").style.display = "none"; return; }
    if (!modalSelectedLangs.includes(l)) modalSelectedLangs.push(l);
    renderModalLangChips();
    if (modalSelectedLangs.length >= 2) $("roomLangListBox").style.display = "none";
  });
  $("roomLangChips")?.addEventListener("click", e => { const btn = e.target.closest("[data-rm-lang]"); if (!btn) return; e.stopPropagation(); modalSelectedLangs.splice(Number(btn.dataset.rmLang), 1); renderModalLangChips(); });

  $("roomMaxMode")?.addEventListener("change", e => { modalLimitMode = e.target.value; syncLimitUi(); });
  $("limitMinusBtn")?.addEventListener("click", () => { modalLimitCount = Math.max(1, modalLimitCount - 1); syncLimitUi(); });
  $("limitPlusBtn")?.addEventListener("click", () => { modalLimitCount = modalLimitCount + 1; syncLimitUi(); });
  document.querySelectorAll(".mic-perm-btn").forEach(b => b.addEventListener("click", () => { modalMicPerm = b.dataset.micPerm; syncMicPermUi(); }));
  $("roomLockToggleBtn")?.addEventListener("click", () => { modalLocked = !modalLocked; syncLockUi(); });

  $("unfollowConfirmYes")?.addEventListener("click", async () => { const uid = pendingUnfollowUid; hideUnfollowConfirm(); if (uid) await unfollowUser(uid); });
  $("unfollowConfirmNo")?.addEventListener("click", hideUnfollowConfirm);

  $("premiumBtn")?.addEventListener("click", openPremiumModal);
  $("openModalBtn")?.addEventListener("click", () => {
    editingRoomId = null; $("createModalTitle").textContent = "Create Group"; $("saveRoomBtn").textContent = "Create Group";
    $("createRoomForm").reset(); modalSelectedLangs = ["English"]; modalLimitMode = "unlimited"; modalLimitCount = 2; modalMicPerm = "all"; modalLocked = false;
    renderModalLangChips(); renderModalLangList(); syncLimitUi(); syncMicPermUi(); syncLockUi(); $("createModal").classList.add("show");
  });
  $("closeModalBtn")?.addEventListener("click", () => $("createModal").classList.remove("show"));

  // Exclusive Search All vs Multi-select individual pills
  $("settingsBtn")?.addEventListener("click", e => { e.stopPropagation(); $("searchScopePopover").classList.toggle("open"); });
  document.querySelectorAll("#searchScopePopover .sp-pill").forEach(btn => btn.addEventListener("click", () => {
    const s = btn.dataset.scope;
    searchAllMode = false;
    if (selectedSearchScopes.has(s)) selectedSearchScopes.delete(s);
    else selectedSearchScopes.add(s);
    if (selectedSearchScopes.size === 0) searchAllMode = true;
    syncSearchScopeUi(); buildLanguageUI(); renderRooms();
  }));
  $("spAllBtn")?.addEventListener("click", () => {
    searchAllMode = true;
    selectedSearchScopes.clear();
    syncSearchScopeUi(); buildLanguageUI(); renderRooms();
  });

  $("searchInput")?.addEventListener("keydown", e => { if (e.key === "Enter") { e.preventDefault(); addChip(e.target.value); selectedLang = "Search"; buildLanguageUI(); renderRooms(); } });
  $("searchInput")?.addEventListener("input", e => { searchQuery = e.target.value.toLowerCase(); if (searchQuery) selectedLang = "Search"; buildLanguageUI(); renderRooms(); });
  $("searchBtn")?.addEventListener("click", () => { const v = ($("searchInput")?.value || "").trim(); if (v) { addChip(v); selectedLang = "Search"; buildLanguageUI(); renderRooms(); } else resetAllSearch(); });
  document.querySelectorAll(".grid-btn").forEach(b => b.addEventListener("click", () => { document.querySelectorAll(".grid-btn").forEach(x => x.classList.remove("active")); b.classList.add("active"); $("roomsContainer").className = `rooms-grid cols-${b.dataset.cols}`; }));

  $("socialFabBtn")?.addEventListener("click", () => {
    if (currentRoomId && !isRoomMinimized) return;
    const open = $("socialPanel").classList.toggle("open"); syncBodyScrollLock();
    if (open) setSocialView(socialView);
  });
  $("socialBackdrop")?.addEventListener("click", () => { hideUnfollowConfirm(); $("socialPanel").classList.remove("open"); syncBodyScrollLock(); });
  $("closeSocialBtn")?.addEventListener("click", () => { hideUnfollowConfirm(); $("socialPanel").classList.remove("open"); syncBodyScrollLock(); });
  document.querySelectorAll(".social-tab").forEach(t => t.addEventListener("click", () => { hideUnfollowConfirm(); setSocialView(t.dataset.tab === "people" ? "people" : "chat-list"); }));
  document.querySelectorAll('input[name="socialFilter"]').forEach(r => r.addEventListener("change", e => { showingFollowersMode = false; document.querySelector(".btn-followers-pill")?.classList.remove("active"); socialFilter = e.target.value; renderSocialList(); }));
  $("socialSearchInput")?.addEventListener("input", e => { socialSearch = e.target.value.toLowerCase(); renderSocialList(); });
  $("socialChatSearchInput")?.addEventListener("input", e => { socialChatSearch = e.target.value.toLowerCase(); renderSocialChatList(); });

  let avatarClickTimer = null;
  $("socialOpenAvatars")?.addEventListener("click", e => {
    const btn = e.target.closest("[data-open-tab-uid]"); if (!btn) return;
    const uid = btn.dataset.openTabUid;
    if (avatarClickTimer) { clearTimeout(avatarClickTimer); avatarClickTimer = null; closeDmTab(uid); return; }
    avatarClickTimer = setTimeout(() => { avatarClickTimer = null; const p = openDmTabs.find(x => x.uid === uid); if (p) { activeDmPeer = p; setSocialView("dm"); } }, 240);
  });

  $("socialSignInBtn")?.addEventListener("click", () => auth?.signInWithPopup(provider));
  const handleSocialRowClick = async (e) => {
    const pin = e.target.closest("[data-pin-uid]"); if (pin) { togglePinFriend(pin.dataset.pinUid); return; }
    const openDm = e.target.closest("[data-open-dm]"); if (openDm) { openFriendDm(openDm.dataset.openDm, openDm.dataset.openName || "", openDm.dataset.openImg || ""); return; }
    const prev = e.target.closest("[data-preview-room]"); if (prev) { openRoomPreviewModal(prev.dataset.previewRoom); return; }
    const fb = e.target.closest("[data-follow-back]"); if (fb) { const uid = fb.dataset.followBack; const p = allUsersCache.find(u => u.uid === uid) || myFollowing.find(f => f.uid === uid); if (p) await followUser({ uid: p.uid, name: p.name, img: p.img }); return; }
    const unf = e.target.closest("[data-unfollow]"); if (unf) showUnfollowConfirm(unf.dataset.unfollow, unf.dataset.unfollowName || "");
  };
  $("socialListContainer")?.addEventListener("click", handleSocialRowClick);
  $("socialChatListContainer")?.addEventListener("click", handleSocialRowClick);
  ["roomFriendActiveStrip", "roomFriendsList"].forEach(id => $(id)?.addEventListener("click", e => { const el = e.target.closest("[data-dm-uid]"); if (el) selectRoomDm(el.dataset.dmUid, el.dataset.dmName || ""); }));

  $("createRoomForm")?.addEventListener("submit", e => {
    e.preventDefault();
    const chosenLang = modalSelectedLangs.length ? modalSelectedLangs.join(" + ") : "English";
    const topicVal = ($("roomTopic")?.value || "").trim() || `${chosenLang} Voice Room`;
    const maxUsers = modalLimitMode === "limited" ? Math.max(1, modalLimitCount) : 0;
    const payload = { topic: topicVal, language: chosenLang, level: $("roomLevel").value, maxUsers, micPerm: modalMicPerm, locked: modalLocked };
    if (editingRoomId) {
      rooms = rooms.map(r => r.id === editingRoomId ? { ...r, ...payload } : r);
      socket?.emit("update-room", { id: editingRoomId, actorUid: currentUser.uid, ...payload });
      if (String(currentRoomId) === String(editingRoomId)) { $("activeRoomTitle").textContent = payload.topic; $("activeRoomMeta").textContent = `${payload.language} • ${payload.level}`; }
      renderRooms();
    } else {
      const nr = { id: Date.now(), isPermanent: false, owner: currentUser.name, ownerUid: currentUser.uid, ownerImg: currentUser.img, createdAt: Date.now(), camPerm: "all", members: [], roles: {}, ...payload };
      if (socket) socket.emit("create-room", nr); else { rooms.unshift(nr); buildLanguageUI(); renderRooms(); }
    }
    $("createModal").classList.remove("show");
  });

  $("chatForm")?.addEventListener("submit", e => { e.preventDefault(); const t = $("chatInput").value.trim(); if (!t || !currentRoomId) return; socket?.emit("chat-message", { roomId: currentRoomId, user: currentUser.name, text: (activeDmPeer ? `[DM→${activeDmPeer.name}] ` : "") + t }); $("chatInput").value = ""; });
  $("roomDmForm")?.addEventListener("submit", async e => { e.preventDefault(); const t = $("roomDmInput").value.trim(); if (!t || !roomDmPeer || !currentUser.uid || !db) return; await db.collection("friendsChat").add({ uid: currentUser.uid, toUid: roomDmPeer.uid, user: currentUser.name, text: t, createdAt: firebase.firestore.FieldValue.serverTimestamp() }); $("roomDmInput").value = ""; });
  $("socialChatForm")?.addEventListener("submit", async e => { e.preventDefault(); const t = $("socialChatInput").value.trim(); if (!t || !currentUser.uid || !db || !activeDmPeer) return; await db.collection("friendsChat").add({ uid: currentUser.uid, toUid: activeDmPeer.uid, user: currentUser.name, text: t, createdAt: firebase.firestore.FieldValue.serverTimestamp() }); $("socialChatInput").value = ""; });
  $("ytSearchForm")?.addEventListener("submit", async e => {
    e.preventDefault(); const q = ($("ytSearchInput")?.value || "").trim(); if (!q) return; const list = $("ytResultsList");
    if (list) list.innerHTML = `<div class="chat-msg system">Searching YouTube...</div>`;
    const vids = await (await fetch(`/api/yt-search?q=${encodeURIComponent(q)}`)).json().catch(() => []);
    ytSearchResults = Array.isArray(vids) ? vids : [];
    if (!list) return;
    list.innerHTML = ytSearchResults.length ? ytSearchResults.map((v, i) => `<button type="button" class="yt-item" data-yt-idx="${i}"><img src="${escapeHtml(v.thumbnail)}" alt=""/><div><div class="yt-item-title">${escapeHtml(v.title)}</div></div></button>`).join("") : `<div class="chat-msg system">No videos found.</div>`;
  });
  $("ytResultsList")?.addEventListener("click", e => { const btn = e.target.closest("[data-yt-idx]"); if (!btn) return; const v = ytSearchResults[Number(btn.dataset.ytIdx)]; if (v) playYoutubeAsStream(v); });

  $("loginBtn")?.addEventListener("click", () => auth?.signInWithPopup(provider));
  $("userPill")?.addEventListener("click", e => { e.stopPropagation(); syncProfileDropdownState(!$("profileDropdown").classList.contains("open")); });
  document.addEventListener("click", e => {
    if (!$("profileDropdown")?.contains(e.target) && !$("userPill")?.contains(e.target)) syncProfileDropdownState(false);
    if (!e.target.closest("#settingsBtn") && !e.target.closest("#searchScopePopover")) $("searchScopePopover")?.classList.remove("open");
    if (!e.target.closest(".card-gear-btn")) { $("roomInfoPopover")?.classList.remove("open"); openRoomPopId = null; }
    if (!e.target.closest(".member-slot") && !e.target.closest(".strip-gear")) $("userProfilePopover")?.classList.remove("open");
    if (!e.target.closest("#roomLangBox") && !e.target.closest("#roomLangListBox")) { if ($("roomLangListBox")) $("roomLangListBox").style.display = "none"; }
  });
  $("openLogoutConfirmBtn")?.addEventListener("click", () => { syncProfileDropdownState(false); $("logoutModal").classList.add("show"); });
  $("cancelLogoutBtn")?.addEventListener("click", () => $("logoutModal").classList.remove("show"));
  $("confirmLogoutBtn")?.addEventListener("click", () => { $("logoutModal").classList.remove("show"); auth?.signOut(); });

  auth?.onAuthStateChanged(async u => {
    if (u) {
      currentUser = { uid: u.uid, name: u.displayName || "User", email: u.email || "", initials: (u.displayName || "U").slice(0, 2).toUpperCase(), img: u.photoURL || "https://i.pravatar.cc/120?img=11" };
      $("loginBtn").style.display = "none"; $("userPill").style.display = "flex"; $("userAvatarImg").src = currentUser.img; $("userNameText").textContent = currentUser.name;
      $("pdAvatar").src = currentUser.img;
      $("pdName").textContent = "Name: " + currentUser.name;
      $("pdEmail").textContent = "Email: " + currentUser.email;
      $("pdUserId").textContent = u.uid.slice(0, 12).toUpperCase();
      const createdTime = u.metadata?.creationTime ? new Date(u.metadata.creationTime).toLocaleString([], { year:"numeric", month:"2-digit", day:"2-digit", hour:"2-digit", minute:"2-digit" }) : "—";
      if ($("pdCreatedAt")) $("pdCreatedAt").textContent = "Created At: " + createdTime;

      await db.collection("users").doc(u.uid).set({ uid: u.uid, name: currentUser.name, email: currentUser.email, img: currentUser.img, lastSeen: firebase.firestore.FieldValue.serverTimestamp() }, { merge: true });
      const d = (await db.collection("users").doc(u.uid).get()).data() || {};
      myFollowing = d.following || []; myFollowers = d.followers || []; updateProfileStats(); renderSocialList(); renderRoomFriends(); renderSocialChatList();
      unsubscribeFriendsChat?.(); unsubscribeFriendsChat = db.collection("friendsChat").orderBy("createdAt", "asc").limitToLast(80).onSnapshot(s => { friendsChatMsgs = s.docs.map(x => x.data()); updateSocialUnreadDot(); renderSocialChatList(); renderSocialDm(); renderRoomDm(); renderOpenDmTabs(); });
      unsubscribeUsersPresence?.(); unsubscribeUsersPresence = db.collection("users").limit(100).onSnapshot(s => { allUsersCache = []; onlineUsersMap = {}; s.forEach(x => { const v = x.data(); allUsersCache.push({ uid: x.id, name: v.name || "User", img: v.img || "https://i.pravatar.cc/100?img=11" }); if (v.lastSeen?.toMillis) onlineUsersMap[x.id] = v.lastSeen.toMillis(); }); renderSocialList(); renderRoomFriends(); renderSocialChatList(); renderOpenDmTabs(); });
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
