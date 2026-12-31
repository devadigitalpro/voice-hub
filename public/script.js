const TAB_ID = "vh_" + Date.now() + "_" + Math.random().toString(36).slice(2);
try { localStorage.setItem("vh_active_tab", TAB_ID); } catch (e) {}

const RAZORPAY_PUBLIC_KEY_ID = "rzp_test_REPLACE_HERE";
const PAYPAL_PUBLIC_CLIENT_ID = "sb_REPLACE_PAYPAL_CLIENT_ID_HERE";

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

const VH_LOGO_SVG = `<svg viewBox="0 0 32 32" width="24" height="24" aria-hidden="true"><rect x="2" y="2" width="28" height="28" rx="9" fill="none" stroke="#38bdf8" stroke-width="2.2"/><path d="M9.5 16h3l2-5 3 10 2-5h3" fill="none" stroke="#7dd3fc" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
const SVG_STUDIO_MIC = `<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="9" y="2.5" width="6" height="11" rx="3"/><path d="M5 10.5a7 7 0 0 0 14 0"/><line x1="12" y1="17.5" x2="12" y2="21.5"/></svg>`;
const SVG_STUDIO_MIC_OFF = `<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="9" y="2.5" width="6" height="11" rx="3" opacity=".45"/><path d="M5 10.5a7 7 0 0 0 14 0" opacity=".45"/><line x1="3" y1="3" x2="21" y2="21"/></svg>`;
const SVG_GEAR = `<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9c.26.604.852.997 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/></svg>`;
const SVG_EDIT = `<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 20h9"/><path d="M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4Z"/></svg>`;
const SVG_PHONE = `<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>`;
const SVG_UNFOLLOW = `<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2"><path d="M16 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="8.5" cy="7" r="4"/><line x1="18" y1="8" x2="23" y2="13"/><line x1="23" y1="8" x2="18" y2="13"/></svg>`;

let rooms = [
  { id: 1, isPermanent: true, locked: false, owner: "VoiceHub Admin", ownerUid: "admin", ownerImg: "https://i.pravatar.cc/120?img=12", createdAt: Date.now(), language: "Tamil", level: "Any Level", topic: "Live Tamil Voice Practice", maxUsers: 0, micPerm: "all", camPerm: "all", members: [], kickedUids: [], kicked: [], roles: {} },
  { id: 2, isPermanent: true, locked: false, owner: "VoiceHub Admin", ownerUid: "admin", ownerImg: "https://i.pravatar.cc/120?img=11", createdAt: Date.now(), language: "English", level: "Any Level", topic: "Live English Voice Practice", maxUsers: 0, micPerm: "all", camPerm: "all", members: [], kickedUids: [], kicked: [], roles: {} },
  { id: 3, isPermanent: true, locked: false, owner: "VoiceHub Admin", ownerUid: "admin", ownerImg: "https://i.pravatar.cc/120?img=33", createdAt: Date.now(), language: "Hindi", level: "Any Level", topic: "Live Hindi Voice Practice", maxUsers: 0, micPerm: "all", camPerm: "all", members: [], kickedUids: [], kicked: [], roles: {} }
];

let sessionRecentRoomIds = [];
try { const s = JSON.parse(sessionStorage.getItem("vh_session_recent") || "[]"); if (Array.isArray(s)) sessionRecentRoomIds = s.map(String); } catch (e) {}
let pinnedFriendUids = [];
try { const p = JSON.parse(localStorage.getItem("vh_pinned_friends") || "[]"); if (Array.isArray(p)) pinnedFriendUids = p.map(String); } catch (e) {}
let favLangs = [];
try { const f = JSON.parse(localStorage.getItem("vh_fav_langs") || "[]"); if (Array.isArray(f)) favLangs = f.map(String); } catch (e) {}

let isLangExpanded = false, selectedLang = "All", searchChips = [], searchQuery = "";
let searchAllMode = true, selectedSearchScopes = new Set(), showFullRooms = true, selectedPlan = "supporter";
let editingRoomId = null, modalSelectedLangs = ["English"], modalLevel = "Any Level", modalLimitMode = "unlimited", modalLimitCount = 2, modalMicPerm = "all", modalLocked = false;
let pendingUnfollowUid = null, roomPendingUnfollowUid = null, isRoomMinimized = false;
let magicMicEnabled = false, magicCamEnabled = false, ipShieldEnabled = false;
let generatedSelfBanOtp = null;

let socialView = "people", openDmTabs = [], activeDmPeer = null, showingFollowersMode = false;
let currentUser = { uid: null, name: "Guest", email: "", initials: "GU", img: "https://i.pravatar.cc/120?img=11" };
let myFollowing = [], myFollowers = [], allUsersCache = [], onlineUsersMap = {}, socialFilter = "all", socialSearch = "", socialChatSearch = "", friendsChatMsgs = [];
let lastReadDmAt = 0, unsubscribeFriendsChat = null, unsubscribeUsersPresence = null;

let currentRoomId = null, activeSpotlightKey = null, myYtVideo = null;
let localStream = null, localVideoStream = null, screenStream = null;
let isMicOn = false, isCamOn = false, isScreenSharing = false;
let audioCtx = null, analyser = null, meterAnim = null, localSrc = null;
const peerConnections = {}, remoteVideoStreams = {};
let ytSearchResults = [];

const ROOM_SETTINGS_KEY = "vh_room_settings", BLOCKED_KEY = "vh_blocked_uids";
let roomSettings = { chatJoin: true, chatLeave: true, chatSystem: true, myVoice: false, partVoice: true, joinSound: true, leaveSound: true, layoutPos: "bottom", layoutArr: "single", aec: true, krisp: true, agc: false, sampleRate: "48000", quality: "medium", autoStart: false, beauty: false, ipShield: false, micDeviceId: "", spkDeviceId: "" };
try { const s = JSON.parse(localStorage.getItem(ROOM_SETTINGS_KEY) || "{}"); if (s && typeof s === "object") roomSettings = { ...roomSettings, ...s }; } catch (e) {}
ipShieldEnabled = Boolean(roomSettings.ipShield);
let blockedUids = [];
try { const b = JSON.parse(localStorage.getItem(BLOCKED_KEY) || "[]"); if (Array.isArray(b)) blockedUids = b.map(String); } catch (e) {}
let supporterUntil = 0;
const peers = {};
let iceServers = [{ urls: "stun:stun.l.google.com:19302" }];
let masterGain = null, monitorGain = null, localAnalyser = null, localAnalyserData = null;
let roomChatMsgs = [], roomChatClearedAt = 0, pmSessions = {}, privateSession = null, chatUnread = 0;
let roomSocialFilter = "all", roomSocialSearch = "", roomSocialTab = "people", roomOpenDmTabs = [];
let myHandRaised = false, myStatus = "", isDeafened = false, chatAttach = null, chatTypingTimer = null, lastTypingSent = 0;
let tileEls = {}, levelRaf = 0, roomConfirmCb = null, pendingBlock = null, appPanelName = "", lastStageKey = "", toastTimer = null, openRoomPopId = null;
const FALLBACK_IMG = "https://i.pravatar.cc/120?img=11";
const EMOJIS = ["😍","🤩","🤣","😂","😮","😱","😭","😡","👏","❤️","🎉","👍","🙏","🔥","💪","😊","🤔","😴","🤝","🎤","❌","✅","⭐","🚀"];
const STATUS_LIST = ["", "AFK", "BRB", "Busy", ".zZ"];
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
    ? `<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="3"><polyline points="18 15 12 9 6 15"/></svg>`
    : `<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="3"><polyline points="6 9 12 15 18 9"/></svg>`;
  if (tip) tip.textContent = isUp ? "Scroll To Top" : "Scroll To Bottom";
}
function syncSearchScopeUi() {
  $("spAllBtn")?.classList.toggle("active", searchAllMode);
  document.querySelectorAll("#searchScopePopover .sp-pill").forEach(btn => btn.classList.toggle("active", !searchAllMode && selectedSearchScopes.has(btn.dataset.scope)));
}

let auth = null, db = null, provider = null, socket = null;
try { if (typeof firebase !== "undefined") { auth = firebase.auth(); provider = new firebase.auth.GoogleAuthProvider(); db = firebase.firestore(); } } catch (e) {}
try { if (typeof io !== "undefined") { socket = io({ reconnection: true, reconnectionDelay: 2000, reconnectionDelayMax: 8000 }); } } catch (e) {}

function pushSessionRecentRoom(id) {
  const key = String(id);
  sessionRecentRoomIds = [key, ...sessionRecentRoomIds.filter(x => x !== key)].slice(0, 8);
  try { sessionStorage.setItem("vh_session_recent", JSON.stringify(sessionRecentRoomIds)); } catch (e) {}
}
function togglePinFriend(uid) {
  const key = String(uid);
  pinnedFriendUids = pinnedFriendUids.includes(key) ? pinnedFriendUids.filter(x => x !== key) : [...pinnedFriendUids, key];
  try { localStorage.setItem("vh_pinned_friends", JSON.stringify(pinnedFriendUids)); } catch (e) {}
  renderSocialList(); renderSocialChatList(); renderRoomSocial(); renderRoomSocialChats();
}
function toggleFavLang(lang) {
  favLangs = favLangs.includes(lang) ? favLangs.filter(x => x !== lang) : [...favLangs, lang];
  try { localStorage.setItem("vh_fav_langs", JSON.stringify(favLangs)); } catch (e) {}
  renderModalLangList();
}
function sortPinnedFirst(list) {
  return list.slice().sort((a, b) => {
    const ai = pinnedFriendUids.indexOf(String(a.uid)), bi = pinnedFriendUids.indexOf(String(b.uid));
    return (ai === -1 ? 999 : ai) - (bi === -1 ? 999 : bi);
  });
}
function findUserRoom(uid) { return rooms.find(r => Array.isArray(r.members) && r.members.some(m => m.uid === uid)); }
function openRoomPreviewModal(uid) {
  const room = findUserRoom(uid); if (!room) { alert("User is not in an active room."); return; }
  $("prmLogo").innerHTML = VH_LOGO_SVG; $("prmLang").textContent = room.language; $("prmLevel").textContent = room.level; $("prmTopic").textContent = room.topic;
  $("prmMembers").innerHTML = room.members.slice(0, 8).map(m => `<div class="member-slot"><img src="${escapeHtml(m.img)}" class="avatar-img-circle" style="width:46px;height:46px;" onerror="this.src='${FALLBACK_IMG}'"/><span class="member-name-mini">${escapeHtml(m.name)}</span></div>`).join("") || `<span class="unlimited-pill">No members yet</span>`;
  $("prmJoinBtn").onclick = () => { closeRoomPreviewModal(); $("socialPanel")?.classList.remove("open"); syncBodyScrollLock(); joinRoom(room.id); };
  $("roomPreviewModal")?.classList.add("show");
}
function closeRoomPreviewModal() { $("roomPreviewModal")?.classList.remove("show"); }

const DOCS = {
  app: ["VoiceHub App", "Install from browser menu (Add to Home Screen)."],
  privacy: ["Privacy Policy", "Recent rooms stay only in your active tab session."],
  contact: ["Contact Us", "Support: support@voicehub.local"],
  about: ["About Us", "Language practice rooms for India & global users."],
  community: ["Community", "Be respectful; use Mod/Block/Kick tools when needed."]
};
function openDocModal(k) { const [t, b] = DOCS[k] || DOCS.about; $("docModalTitle").textContent = t; $("docModalBody").innerHTML = `<p>${b}</p>`; $("docModal").classList.add("show"); }
function closeDocModal() { $("docModal").classList.remove("show"); }
function openSelfBanModal() { syncProfileDropdownState(false); if (!currentUser.uid) { alert("Please sign in first."); return; } generatedSelfBanOtp = null; $("sbAgreeCheck").checked = false; $("sbCodeInput").value = ""; $("sbCodeStatus").textContent = ""; $("selfBanModal")?.classList.add("show"); }
function closeSelfBanModal() { $("selfBanModal")?.classList.remove("show"); }

function syncMicUi() {
  const btn = $("micBtn"); if (!btn) return;
  btn.classList.toggle("active", isMicOn); btn.classList.toggle("muted-black", !isMicOn);
  localStream?.getAudioTracks().forEach(t => { t.enabled = isMicOn; });
  const tile = $("my-strip-tile"); const mi = tile?.querySelector(".strip-muted"); if (mi) mi.style.display = isMicOn ? "none" : "";
}
function syncDeafenUi() {
  const btn = $("deafenBtn"); if (!btn) return;
  btn.classList.toggle("active", !isDeafened);
  btn.classList.toggle("muted-black", isDeafened);
}
async function toggleMic() {
  const room = currentRoom();
  if (!isMicOn && room && !canUseMic(room)) { alert(room.micPerm === "owner" ? "Owner muted everyone." : "Only Owner / Co-Owner can speak."); return; }
  if (!localStream) {
    try { await acquireMic(); isMicOn = true; } catch (e) { isMicOn = false; roomToast("Microphone permission blocked."); }
    syncMicUi(); emitMicState(); return;
  }
  isMicOn = !isMicOn; syncMicUi(); emitMicState();
}
function promptMediaPermission(kind) {
  const bar = $("inlinePermBar"); if (!bar) return;
  $("inlinePermText").textContent = kind === "camera" ? "Allow Camera?" : "Share screen and audio?"; bar.style.display = "flex";
  $("inlinePermAllowBtn").onclick = async () => { hidePermBar(); if (kind === "camera") await toggleCamera(); else openScreenSharePanel(); };
}
function hidePermBar() { const b = $("inlinePermBar"); if (b) b.style.display = "none"; }
async function toggleCamera() {
  const room = currentRoom();
  if (!isCamOn) {
    if (room && !canUseCam(room)) { alert("Camera is restricted to Owner / Co-Owner."); return; }
    try { localVideoStream = await navigator.mediaDevices.getUserMedia({ video: { width: { ideal: 1280 }, height: { ideal: 720 } } }); } catch (e) { roomToast("Camera blocked."); return; }
    isCamOn = true; $("camBtn")?.classList.add("active"); showVideoInSpotlight(localVideoStream, `${currentUser.name} (Camera)`, true);
    const track = localVideoStream.getVideoTracks()[0]; Object.values(peers).forEach(p => p.videoTx?.sender.replaceTrack(track).catch(() => {})); applyBeautyFilter();
  } else { stopCamera(); resetSpotlightHint(); }
}
function stopCamera() { localVideoStream?.getTracks().forEach(t => t.stop()); localVideoStream = null; isCamOn = false; $("camBtn")?.classList.remove("active"); }
async function startScreenShare(opts = {}) {
  if (isScreenSharing) return true;
  try { screenStream = await navigator.mediaDevices.getDisplayMedia({ video: true, audio: Boolean(opts.audio) }); } catch (e) { roomToast("Screen share cancelled."); return false; }
  isScreenSharing = true; $("shareBtn")?.classList.add("active"); showVideoInSpotlight(screenStream, `${currentUser.name} (Screen)`, true);
  const vTrack = screenStream.getVideoTracks()[0]; Object.values(peers).forEach(p => p.videoTx?.sender.replaceTrack(vTrack).catch(() => {}));
  vTrack.onended = () => { stopScreenShare(); resetSpotlightHint(); }; return true;
}
function stopScreenShare() { screenStream?.getTracks().forEach(t => t.stop()); screenStream = null; isScreenSharing = false; $("shareBtn")?.classList.remove("active"); }
function saveRoomPermissions() {
  const r = currentRoom(); if (!r || !(currentUser.uid && r.ownerUid === currentUser.uid)) return;
  r.micPerm = $("rsMicPerm")?.value || "all"; r.camPerm = $("rsCamPerm")?.value || "all";
  socket?.emit("update-room", { id: r.id, actorUid: currentUser.uid, micPerm: r.micPerm, camPerm: r.camPerm });
  renderRooms(); roomToast("Permissions updated");
}

function syncLimitUi() {
  if ($("roomMaxText")) $("roomMaxText").textContent = modalLimitMode === "limited" ? "Limited" : "Unlimited";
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
function syncMicPermUi() {
  document.querySelectorAll(".mic-perm-btn").forEach(b => b.classList.toggle("active", b.dataset.micPerm === modalMicPerm));
  const ic = $("cmMicIcon"); if (!ic) return;
  ic.classList.remove("roles", "muted");
  if (modalMicPerm === "roles") ic.classList.add("roles");
  else if (modalMicPerm === "owner") ic.classList.add("muted");
  ic.innerHTML = modalMicPerm === "owner"
    ? `<rect x="9" y="2.5" width="6" height="11" rx="3" opacity=".45"/><path d="M5 10.5a7 7 0 0 0 14 0" opacity=".45"/><line x1="3" y1="3" x2="21" y2="21" stroke-linecap="round"/>`
    : `<rect x="9" y="2.5" width="6" height="11" rx="3"/><path d="M5 10.5a7 7 0 0 0 14 0"/><line x1="12" y1="17.5" x2="12" y2="21.5"/>`;
}
function renderModalLangChips() { const box = $("roomLangChips"); if (box) box.innerHTML = modalSelectedLangs.map((l, i) => `<span class="lang-chip">${escapeHtml(l)}<button type="button" data-rm-lang="${i}">×</button></span>`).join(""); }
function renderModalLangList() {
  const box = $("roomLangListBox"); if (!box) return;
  const sorted = [...ALL_LANGUAGES].sort((a, b) => (favLangs.includes(b) ? 1 : 0) - (favLangs.includes(a) ? 1 : 0));
  box.innerHTML = sorted.map(l => `<div class="lang-list-row" data-pick-lang="${escapeHtml(l)}"><span>${escapeHtml(l)}</span><button type="button" class="btn-star-pin ${favLangs.includes(l) ? "pinned" : ""}" style="font-size:15px;" data-fav-lang="${escapeHtml(l)}">${favLangs.includes(l) ? "★" : "☆"}</button></div>`).join("");
}
function openEditGroupModal(id) {
  const r = rooms.find(x => String(x.id) === String(id)); if (!r) return;
  editingRoomId = r.id; $("createModalTitle").textContent = "Edit Group"; $("saveRoomBtn").textContent = "Save Changes";
  $("roomTopic").value = r.topic; modalSelectedLangs = String(r.language || "English").split("+").map(s => s.trim()).filter(Boolean).slice(0, 2);
  modalLevel = r.level || "Any Level"; if ($("roomLevelText")) $("roomLevelText").textContent = modalLevel;
  modalLimitMode = Number(r.maxUsers) > 0 ? "limited" : "unlimited"; modalLimitCount = Number(r.maxUsers) > 0 ? Number(r.maxUsers) : 2;
  modalMicPerm = r.micPerm || "all"; modalLocked = Boolean(r.locked);
  renderModalLangChips(); renderModalLangList(); syncLimitUi(); syncMicPermUi(); syncLockUi(); $("createModal").classList.add("show");
}

function renderSearchChips() { const el = $("searchChips"); if (el) el.innerHTML = searchChips.map((c, i) => `<span class="search-chip">${escapeHtml(c)}<button type="button" onclick="removeChip(${i})">×</button></span>`).join(""); }
function addChip(v) { const t = (v || "").trim(); if (!t) return; if (!searchChips.includes(t)) searchChips.push(t); if ($("searchInput")) $("searchInput").value = ""; searchQuery = ""; renderSearchChips(); buildLanguageUI(); renderRooms(); }
function removeChip(i) { searchChips.splice(i, 1); renderSearchChips(); buildLanguageUI(); renderRooms(); }

function openMemberProfilePopover(e, m) {
  e.stopPropagation(); const pop = $("userProfilePopover"), isF = myFollowing.some(f => f.uid === m.uid);
  pop.innerHTML = `<div class="rip-header"><img src="${escapeHtml(m.img)}" class="rip-avatar" onerror="this.src='${FALLBACK_IMG}'"/><div><strong>${escapeHtml(m.name)}</strong><div style="font-size:11px;color:#7dd3fc;">ID: ${escapeHtml((m.uid || "GUEST").slice(0, 10))}</div></div></div><div class="pop-actions-row"><button type="button" class="btn-report-sm" id="popReportBtn">Report</button><button type="button" class="btn-follow-sm" id="popFBtn">${isF ? "Following" : "+ Follow"}</button></div>`;
  pop.style.visibility = "hidden"; pop.classList.add("open"); const pr = pop.getBoundingClientRect(); pop.style.visibility = "visible";
  const r = e.currentTarget.getBoundingClientRect(); pop.style.top = `${Math.max(12, Math.min(window.innerHeight - pr.height - 12, r.bottom + 8))}px`; pop.style.left = `${Math.max(12, Math.min(window.innerWidth - pr.width - 12, r.left))}px`;
  $("popReportBtn").onclick = () => { pop.classList.remove("open"); alert(`Reported ${m.name}.`); };
  $("popFBtn").onclick = async () => { await followUser(m); $("popFBtn").textContent = "Following"; };
}
function openRoomPopover(e, id) {
  e.stopPropagation(); const pop = $("roomInfoPopover");
  if (pop.classList.contains("open") && openRoomPopId === String(id)) { pop.classList.remove("open"); openRoomPopId = null; return; }
  const r = rooms.find(x => String(x.id) === String(id)); if (!r) return; openRoomPopId = String(id);
  pop.innerHTML = `<div class="rip-header"><img src="${escapeHtml(r.ownerImg)}" class="rip-avatar" onerror="this.src='${FALLBACK_IMG}'"/><div><strong>${escapeHtml(r.owner)}</strong><div style="font-size:11px;color:#7dd3fc;">Owner</div></div></div><div class="rip-row"><span>Language:</span><strong>${escapeHtml(r.language)}</strong></div><div class="rip-row"><span>Level:</span><strong>${escapeHtml(r.level)}</strong></div><div class="rip-row"><span>Capacity:</span><strong>${r.maxUsers || "Unlimited"}</strong></div><div class="rip-row"><span>Members:</span><strong>${r.members.length}</strong></div>`;
  pop.style.visibility = "hidden"; pop.classList.add("open"); const pr = pop.getBoundingClientRect(); pop.style.visibility = "visible";
  const rect = e.currentTarget.getBoundingClientRect(); pop.style.top = `${Math.max(12, Math.min(window.innerHeight - pr.height - 12, rect.bottom + 8))}px`; pop.style.left = `${Math.max(12, Math.min(window.innerWidth - pr.width - 12, rect.right - pr.width))}px`;
}

function closeRoomAppSubpanel() { $("appSubpanel").style.display = "none"; $("ytSearchContainer").style.display = "none"; $("appsGridMenu").style.display = "block"; appPanelName = ""; }
function openYoutubeSearch() { $("appsGridMenu").style.display = "none"; $("appSubpanel").style.display = "none"; $("ytSearchContainer").style.display = "flex"; appPanelName = "youtube"; }
function playYoutubeAsStream(v) { myYtVideo = v; $("stopYtBtn").style.display = "flex"; showYoutubeInSpotlight(v, currentUser.name); socket?.emit("yt-stream-update", { roomId: currentRoomId, video: v }); }
function stopMyYoutubeStream() { myYtVideo = null; $("stopYtBtn").style.display = "none"; resetSpotlightHint(); socket?.emit("yt-stream-update", { roomId: currentRoomId, video: null }); }
function showYoutubeInSpotlight(v, name) { $("spotlightArea").innerHTML = `<iframe id="yt-iframe" class="spotlight-yt-frame" src="https://www.youtube-nocookie.com/embed/${encodeURIComponent(v.videoId)}?enablejsapi=1&autoplay=1" allow="autoplay; encrypted-media" allowfullscreen></iframe><div style="font-size:13px;color:#f87171;">${escapeHtml(name)}: ${escapeHtml(v.title || "YouTube")}</div>`; }
function toggleIpShield() { ipShieldEnabled = !ipShieldEnabled; roomSettings.ipShield = ipShieldEnabled; saveRoomSettings(); $("ipShieldTile")?.classList.toggle("active", ipShieldEnabled); }

function showUnfollowConfirm(uid, name) { pendingUnfollowUid = uid; $("unfollowConfirmText").textContent = `⚠️ Unfollow ${name || "this user"}?`; $("unfollowConfirmBar").style.display = "flex"; renderSocialList(); }
function hideUnfollowConfirm() { pendingUnfollowUid = null; $("unfollowConfirmBar").style.display = "none"; renderSocialList(); }
function isUserOnline(uid) { const t = onlineUsersMap[uid]; return typeof t === "number" && (Date.now() - t) < 120000; }
function getMutualFriends() { return myFollowing.filter(f => myFollowers.includes(f.uid)); }
function updateProfileStats() { $("pdFollowers").textContent = myFollowers.length; $("pdFriends").textContent = getMutualFriends().length; $("pdFollowing").textContent = myFollowing.length; }
function toggleFollowersMode() { showingFollowersMode = !showingFollowersMode; document.querySelector(".btn-followers-pill")?.classList.toggle("active", showingFollowersMode); renderSocialList(); }
function formatRelativeTime(ms) { if (!ms) return ""; const m = Math.floor(Math.max(0, Date.now() - ms) / 60000); return m < 1 ? "Just now" : m < 60 ? `${m}m ago` : `${Math.floor(m / 60)}h ago`; }
function formatDmDateLabel(ms) {
  if (!ms) return "Today";
  const d = new Date(ms), now = new Date();
  if (d.getFullYear() === now.getFullYear() && d.getMonth() === now.getMonth() && d.getDate() === now.getDate()) return "Today";
  const y = new Date(now); y.setDate(now.getDate() - 1);
  if (d.getFullYear() === y.getFullYear() && d.getMonth() === y.getMonth() && d.getDate() === y.getDate()) return "Yesterday";
  return d.toLocaleDateString([], { day: "2-digit", month: "short", year: "numeric" });
}
function getLastMsgWith(peerUid) { const list = friendsChatMsgs.filter(m => (m.uid === currentUser.uid && m.toUid === peerUid) || (m.uid === peerUid && m.toUid === currentUser.uid)); return list.length ? list[list.length - 1] : null; }
function updateSocialUnreadDot() {
  if (!currentUser.uid) { $("socialUnreadDot").style.display = "none"; return; }
  const unread = friendsChatMsgs.some(m => (m.createdAt?.toMillis ? m.createdAt.toMillis() : 0) > lastReadDmAt && m.uid !== currentUser.uid && (!m.toUid || m.toUid === currentUser.uid) && !openDmTabs.some(t => t.uid === m.uid));
  $("socialUnreadDot").style.display = unread ? "block" : "none";
}
function markAllDmsRead() { lastReadDmAt = Date.now(); updateSocialUnreadDot(); renderSocialChatList(); renderSocialList(); renderOpenDmTabs(); }
function renderOpenDmTabs() {
  const wrap = $("socialOpenAvatars"); if (!wrap) return;
  wrap.innerHTML = openDmTabs.map(p => `<button type="button" class="social-open-tab ${socialView === "dm" && activeDmPeer?.uid === p.uid ? "active" : ""}" data-open-tab-uid="${escapeHtml(p.uid)}" title="${escapeHtml(p.name)}"><img src="${escapeHtml(p.img || FALLBACK_IMG)}" onerror="this.src='${FALLBACK_IMG}'"/>${isUserOnline(p.uid) ? `<span class="online-dot" style="width:9px;height:9px;"></span>` : ""}</button>`).join("");
}
function setSocialView(view) {
  socialView = view;
  document.querySelectorAll(".social-tab").forEach(t => t.classList.toggle("active", (view === "people" && t.dataset.tab === "people") || (view === "chat-list" && t.dataset.tab === "chat")));
  $("socialPeopleView").style.display = view === "people" ? "flex" : "none";
  $("socialChatListView").style.display = view === "chat-list" ? "flex" : "none";
  $("socialDmView").style.display = view === "dm" ? "flex" : "none";
  renderOpenDmTabs();
  if (view === "people") renderSocialList(); else if (view === "chat-list") renderSocialChatList(); else renderSocialDm();
}
function openFriendDm(uid, name, img) {
  const f = allUsersCache.find(u => u.uid === uid) || myFollowing.find(x => x.uid === uid) || {};
  const peer = { uid, name: name || f.name || "Friend", img: img || f.img || FALLBACK_IMG };
  if (!openDmTabs.some(x => x.uid === uid)) openDmTabs.push(peer);
  activeDmPeer = peer; lastReadDmAt = Date.now(); updateSocialUnreadDot(); setSocialView("dm");
}
function closeDmTab(uid) { openDmTabs = openDmTabs.filter(x => x.uid !== uid); if (activeDmPeer?.uid === uid) { activeDmPeer = openDmTabs[openDmTabs.length - 1] || null; setSocialView(activeDmPeer ? "dm" : "chat-list"); } else renderOpenDmTabs(); }
function renderSocialList() {
  const el = $("socialListContainer"); if (!el) return;
  if (!currentUser.uid) { $("socialSignedOut").style.display = "flex"; $("socialSignedIn").style.display = "none"; el.innerHTML = ""; return; }
  $("socialSignedOut").style.display = "none"; $("socialSignedIn").style.display = "flex";
  let list = showingFollowersMode ? allUsersCache.filter(u => myFollowers.includes(u.uid)) : socialFilter === "friends" ? getMutualFriends() : socialFilter === "following" ? myFollowing.filter(f => !myFollowers.includes(f.uid)) : myFollowing;
  if (socialSearch) list = list.filter(u => (u.name || "").toLowerCase().includes(socialSearch));
  list = sortPinnedFirst(list);
  el.innerHTML = list.length ? list.map(f => {
    const uRoom = findUserRoom(f.uid), inMyRoom = uRoom && currentRoomId && String(uRoom.id) === String(currentRoomId);
    const pinned = pinnedFriendUids.includes(String(f.uid)), isTarget = pendingUnfollowUid === f.uid;
    return `<div class="social-item ${isTarget ? "unfollow-target" : ""}"><button type="button" class="btn-star-pin ${pinned ? "pinned" : ""}" data-pin-uid="${escapeHtml(f.uid)}">${pinned ? "★" : "☆"}</button><div class="social-item-left" data-open-dm="${escapeHtml(f.uid)}" data-open-name="${escapeHtml(f.name || "")}" data-open-img="${escapeHtml(f.img || "")}"><div class="avatar-status-wrap"><img src="${escapeHtml(f.img || FALLBACK_IMG)}" onerror="this.src='${FALLBACK_IMG}'"/>${isUserOnline(f.uid) ? `<span class="online-dot"></span>` : ""}</div><div class="social-item-text"><span class="social-item-name">${escapeHtml(f.name || f.uid)}${isTarget ? `<span class="warn-badge">⚠️</span>` : ""}</span>${uRoom ? `<span class="social-item-sub">In: ${escapeHtml(uRoom.topic)}</span>` : ""}</div></div><div class="social-actions">${uRoom && !inMyRoom ? `<button type="button" class="btn-icon-clean" data-preview-room="${escapeHtml(f.uid)}">${SVG_PHONE}</button>` : ""}${inMyRoom ? `<span class="with-you-tag">With you</span>` : ""}${!showingFollowersMode ? `<button type="button" class="btn-icon-clean unfollow" data-unfollow="${escapeHtml(f.uid)}" data-unfollow-name="${escapeHtml(f.name || "")}">${SVG_UNFOLLOW}</button>` : ""}</div></div>`;
  }).join("") : `<div class="chat-msg system">No users found.</div>`;
}
function renderSocialChatList() {
  const el = $("socialChatListContainer"); if (!el) return;
  let list = sortPinnedFirst(getMutualFriends());
  if (socialChatSearch) list = list.filter(u => (u.name || "").toLowerCase().includes(socialChatSearch));
  el.innerHTML = list.length ? list.map(f => { const last = getLastMsgWith(f.uid), ms = last?.createdAt?.toMillis ? last.createdAt.toMillis() : 0; return `<div class="social-item"><div class="social-item-left" data-open-dm="${escapeHtml(f.uid)}" data-open-name="${escapeHtml(f.name || "")}" data-open-img="${escapeHtml(f.img || "")}"><div class="avatar-status-wrap"><img src="${escapeHtml(f.img || FALLBACK_IMG)}" onerror="this.src='${FALLBACK_IMG}'"/>${isUserOnline(f.uid) ? `<span class="online-dot"></span>` : ""}</div><div class="social-item-text"><span class="social-item-name">${escapeHtml(f.name)}</span>${last ? `<span class="social-item-sub">${escapeHtml(last.text)} · ${formatRelativeTime(ms)}</span>` : ""}</div></div></div>`; }).join("") : `<div class="chat-msg system">No conversations yet.</div>`;
}
function renderSocialDm() {
  const box = $("socialChatContent"); if (!box || !activeDmPeer) return;
  const msgs = friendsChatMsgs.filter(m => (m.uid === currentUser.uid && m.toUid === activeDmPeer.uid) || (m.uid === activeDmPeer.uid && m.toUid === currentUser.uid));
  if (!msgs.length) { box.innerHTML = `<div class="chat-msg system">Say hi to ${escapeHtml(activeDmPeer.name)}</div>`; return; }
  let lastDay = "", html = "";
  msgs.forEach(m => {
    const ms = m.createdAt?.toMillis ? m.createdAt.toMillis() : (typeof m.createdAt === "number" ? m.createdAt : 0);
    const day = formatDmDateLabel(ms);
    if (day !== lastDay) { lastDay = day; html += `<div class="dm-date-divider">${escapeHtml(day)}</div>`; }
    const timeStr = ms ? new Date(ms).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }) : "now";
    html += `<div class="dm-bubble ${m.uid === currentUser.uid ? "outgoing" : "incoming"}"><span>${escapeHtml(m.text)}</span><span class="dm-meta">${escapeHtml(timeStr)}</span></div>`;
  });
  box.innerHTML = html;
  box.scrollTop = box.scrollHeight;
}
async function followUser(m) {
  if (!currentUser.uid || !db || !m.uid || m.uid === currentUser.uid || myFollowing.some(f => f.uid === m.uid)) return;
  myFollowing.push({ uid: m.uid, name: m.name, img: m.img });
  try { await db.collection("users").doc(currentUser.uid).set({ following: myFollowing }, { merge: true }); await db.collection("users").doc(m.uid).set({ followers: firebase.firestore.FieldValue.arrayUnion(currentUser.uid) }, { merge: true }); } catch (e) {}
  updateProfileStats(); renderSocialList(); renderRoomSocial(); renderSocialChatList();
}
async function unfollowUser(uid) {
  if (!currentUser.uid || !db) return;
  myFollowing = myFollowing.filter(f => f.uid !== uid);
  try { await db.collection("users").doc(currentUser.uid).set({ following: myFollowing }, { merge: true }); await db.collection("users").doc(uid).set({ followers: firebase.firestore.FieldValue.arrayRemove(currentUser.uid) }, { merge: true }); } catch (e) {}
  updateProfileStats(); renderSocialList(); renderRoomSocial(); renderSocialChatList();
}

function applyLangBarHeight() { const t = $("filterTabs"); if (!t) return; t.classList.toggle("collapsed", !isLangExpanded); t.style.maxHeight = isLangExpanded ? `${t.scrollHeight}px` : "32px"; }
function getLanguagePopularity(lang) { return rooms.reduce((a, r) => a + (String(r.language).toLowerCase().includes(lang.toLowerCase()) ? 1 + (r.members?.length || 0) : 0), 0); }
function buildLanguageUI() {
  const tabs = $("filterTabs"); if (!tabs) return; tabs.innerHTML = "";
  const toggleBtn = document.createElement("button"); toggleBtn.type = "button"; toggleBtn.className = `tab expand-toggle-btn ${isLangExpanded ? "open" : ""}`;
  toggleBtn.innerHTML = `<span class="expand-chevron ${isLangExpanded ? "rotated" : ""}">▾</span> ${isLangExpanded ? "Collapse" : "Expand"}`;
  toggleBtn.onclick = () => { isLangExpanded = !isLangExpanded; toggleBtn.classList.toggle("open", isLangExpanded); toggleBtn.querySelector(".expand-chevron")?.classList.toggle("rotated", isLangExpanded); applyLangBarHeight(); };
  tabs.appendChild(toggleBtn);
  const addTab = (label, active, fn) => { const b = document.createElement("button"); b.type = "button"; b.className = `tab ${active ? "active" : ""}`; b.textContent = label; b.onclick = fn; tabs.appendChild(b); };
  const recentCount = sessionRecentRoomIds.filter(id => rooms.some(r => String(r.id) === id)).length;
  addTab(`Recent (${recentCount})`, selectedLang === "Recent", () => selectLanguage("Recent"));
  if (searchChips.length || searchQuery.trim()) addTab(`Search (${getSearchMatchedRooms().length})`, selectedLang === "Search", () => selectLanguage("Search"));
  addTab(`All (${rooms.length})`, selectedLang === "All", () => selectLanguage("All"));
  [...ALL_LANGUAGES].sort((a, b) => getLanguagePopularity(b) - getLanguagePopularity(a)).forEach(l => {
    const c = rooms.filter(r => String(r.language).toLowerCase().includes(l.toLowerCase())).length;
    addTab(c > 0 ? `${l} (${c})` : l, selectedLang === l, () => selectLanguage(l));
  });
  requestAnimationFrame(applyLangBarHeight);
}
function selectLanguage(l) { selectedLang = l; buildLanguageUI(); renderRooms(); }
function getSearchMatchedRooms() {
  const terms = [...searchChips, searchQuery.trim()].filter(Boolean).map(x => x.toLowerCase());
  const scopes = (searchAllMode || !selectedSearchScopes.size) ? ALL_SCOPES : Array.from(selectedSearchScopes);
  return rooms.filter(r => {
    if (!showFullRooms && r.maxUsers > 0 && r.members.length >= r.maxUsers) return false;
    if (!terms.length) return true;
    const parts = [];
    if (scopes.includes("language")) parts.push(r.language || "");
    if (scopes.includes("level")) parts.push(r.level || "");
    if (scopes.includes("topic")) parts.push(r.topic || "");
    if (scopes.includes("users")) parts.push(r.members.map(m => m.name).join(" "));
    if (scopes.includes("group")) parts.push(`${r.owner} ${r.maxUsers || "unlimited"} ${r.locked ? "locked" : "open"}`);
    return terms.some(t => parts.join(" ").toLowerCase().includes(t));
  });
}
function getFilteredRooms() {
  if (selectedLang === "Recent") return rooms.filter(r => sessionRecentRoomIds.includes(String(r.id)));
  if (selectedLang === "Search") return getSearchMatchedRooms();
  if (selectedLang === "All") return rooms.filter(r => showFullRooms || !(r.maxUsers > 0 && r.members.length >= r.maxUsers));
  return rooms.filter(r => String(r.language).toLowerCase().includes(selectedLang.toLowerCase()) && (showFullRooms || !(r.maxUsers > 0 && r.members.length >= r.maxUsers)));
}
function resetAllSearch() { searchChips = []; searchQuery = ""; if ($("searchInput")) $("searchInput").value = ""; renderSearchChips(); selectLanguage("All"); }
function renderRooms() {
  const box = $("roomsContainer"); if (!box) return; box.innerHTML = "";
  const list = getFilteredRooms().slice().sort((a, b) => ((currentUser.uid && b.ownerUid === currentUser.uid ? 1 : 0) - (currentUser.uid && a.ownerUid === currentUser.uid ? 1 : 0)) || ((b.createdAt || 0) - (a.createdAt || 0)));
  const info = $("searchResultInfo");
  if (info) {
    const hasFilter = searchChips.length || searchQuery.trim() || selectedLang !== "All";
    info.style.display = hasFilter ? "flex" : "none";
    info.innerHTML = hasFilter ? `<span>${list.length} of ${rooms.length} rooms shown</span><button type="button" class="btn-reset-filters" onclick="resetAllSearch()">Reset filters</button>` : "";
  }
  if (!list.length) { box.innerHTML = `<div class="no-rooms-box"><p>No rooms found.</p><button type="button" class="btn-glass" onclick="resetAllSearch()">Clear filters</button></div>`; return; }
  list.forEach(r => {
    const full = r.maxUsers > 0 && r.members.length >= r.maxUsers, mine = currentUser.uid && r.ownerUid === currentUser.uid, locked = Boolean(r.locked);
    const overflow = Math.max(0, r.members.length - 10);
    let av = r.members.slice(0, 10).map(m => `<div class="member-slot" onclick='openMemberProfilePopover(event,${JSON.stringify(m).replace(/'/g, "&#39;")})'><img src="${escapeHtml(m.img)}" class="avatar-img-circle" onerror="this.src='${FALLBACK_IMG}'"/><span class="member-name-mini">${escapeHtml(m.name)}</span><span class="likes-count">♥ ${m.likes || 0}</span></div>`).join("");
    if (!r.maxUsers && !r.members.length) av = `<div class="unlimited-pill">Unlimited spots open</div>`;
    else if (r.maxUsers > 0) for (let i = r.members.slice(0, 10).length; i < Math.min(r.maxUsers, 10); i++) av += `<div class="avatar-empty"></div>`;
    const micBadge = r.micPerm === "owner" ? `<span class="badge-mic-svg muted">${SVG_STUDIO_MIC_OFF}</span>` : r.micPerm === "roles" ? `<span class="badge-mic-svg roles">${SVG_STUDIO_MIC}</span><span class="badge-bars"><i></i><i></i><i class="off"></i></span>` : `<span class="badge-mic-svg all">${SVG_STUDIO_MIC}</span>`;
    const card = document.createElement("div"); card.className = `room-card ${mine ? "my-room" : ""} ${full ? "is-full" : ""} ${locked ? "is-locked" : ""}`;
    card.innerHTML = `<div><div class="card-header"><div class="card-title-group"><span class="card-logo-wrap">${VH_LOGO_SVG}</span><div><span class="card-lang">${escapeHtml(r.language)}</span><span class="card-level">${escapeHtml(r.level)}</span><span class="card-status-icons">${micBadge}${overflow > 0 ? `<button type="button" class="badge-overflow" onclick="event.stopPropagation();alert('${r.members.length} users inside.');">+${overflow}</button>` : ""}</span>${mine ? `<span class="card-badge-you">Yours</span>` : ""}</div></div><div class="card-actions-right">${mine ? `<button type="button" class="card-edit-btn" onclick="openEditGroupModal('${r.id}')">${SVG_EDIT}</button>` : ""}<button type="button" class="card-gear-btn" onclick="openRoomPopover(event,'${r.id}')">${SVG_GEAR}</button></div></div><div class="card-topic">${escapeHtml(r.topic)}</div><div class="avatars-row">${av}</div></div><button type="button" class="btn-join-dashed" ${(locked && !mine) || full ? "disabled" : `onclick="joinRoom('${r.id}')"`}>${locked && !mine ? "Room locked" : full ? "This group is full." : (r.micPerm === "owner" ? "Join and chat now" : "Join and talk now")}</button>`;
    box.appendChild(card);
  });
}

function resetSpotlightHint() { activeSpotlightKey = null; if ($("spotlightArea")) $("spotlightArea").innerHTML = `<p class="spotlight-hint">Click any profile below to view photo, video, or YouTube stream</p>`; }
function showVideoInSpotlight(stream, label, muted = true) { if (!$("spotlightArea")) return; $("spotlightArea").innerHTML = `<video id="spotlightLiveVideo" class="spotlight-video" autoplay playsinline ${muted ? "muted" : ""}></video><div style="font-size:13px;color:#7dd3fc;">${escapeHtml(label)}</div>`; const v = $("spotlightLiveVideo"); if (v) { v.srcObject = stream; applyBeautyFilter(); } }
function spotlightMember(m, color, tile) {
  const k = m.socketId || m.uid || m.name; if (activeSpotlightKey === k) { resetSpotlightHint(); return; } activeSpotlightKey = k;
  document.querySelectorAll(".strip-tile").forEach(t => t.classList.remove("selected")); tile?.classList.add("selected");
  const isMe = isMeMember(m), blocked = Boolean(m.uid) && isBlocked(m.uid);
  if (isMe && myYtVideo) return showYoutubeInSpotlight(myYtVideo, currentUser.name);
  if (!isMe && m.ytVideo) return showYoutubeInSpotlight(m.ytVideo, m.name);
  if (isMe && isScreenSharing && screenStream) return showVideoInSpotlight(screenStream, `${currentUser.name} (Screen)`, true);
  if (isMe && isCamOn && localVideoStream) return showVideoInSpotlight(localVideoStream, `${currentUser.name} (Cam)`, true);
  if (!isMe && !blocked && hasRemoteVideo(m.socketId)) return showVideoInSpotlight(remoteVideoStreams[m.socketId], m.name, false);
  const role = m.role || "Guest";
  if ($("spotlightArea")) {
    $("spotlightArea").innerHTML = `<div class="spotlight-card"><img src="${escapeHtml(m.img || FALLBACK_IMG)}" class="spotlight-avatar" onerror="this.src='${FALLBACK_IMG}'"/><div style="font-size:20px;font-weight:700;">${escapeHtml(m.name)}</div><div style="font-size:12px;color:#7dd3fc;">${escapeHtml(role)}${m.status ? " · " + escapeHtml(m.status) : ""}</div><div style="display:flex;gap:8px;margin-top:4px;">${isMe ? `<button type="button" class="btn-glass" id="spStatusBtn">Status &amp; Reactions</button><button type="button" class="btn-glass" id="spHandBtn">${myHandRaised ? "Lower Hand" : "Raise Hand"}</button>` : `<button type="button" class="btn-glass" id="spProfileBtn">Learner Profile</button>${blocked ? "" : `<button type="button" class="btn-primary" id="spPmBtn">Message</button>`}`}</div></div>`;
    $("spStatusBtn")?.addEventListener("click", () => openStatusPopover(tile));
    $("spHandBtn")?.addEventListener("click", () => { toggleHand(); spotlightMember(m, color, tile); });
    $("spProfileBtn")?.addEventListener("click", (ev) => openLearnerPopover(ev, m, tile));
    $("spPmBtn")?.addEventListener("click", () => openPmSession(peerFromMember(m)));
  }
}

async function joinRoom(id) {
  const r = rooms.find(x => String(x.id) === String(id)); if (!r) return;
  if (r.locked && currentUser.uid !== r.ownerUid) { alert("Room is locked."); return; }
  if (currentRoomId && String(currentRoomId) !== String(id)) { socket?.emit("leave-room", currentRoomId); teardownPeerConnections(); stopCamera(); stopScreenShare(); stopMyYoutubeStream(); }
  pushSessionRecentRoom(id);
  currentRoomId = String(id); isRoomMinimized = false; isMicOn = false; myHandRaised = false; myStatus = "";
  roomChatMsgs = []; roomChatClearedAt = 0; chatUnread = 0; pmSessions = {}; privateSession = null; roomOpenDmTabs = []; lastStageKey = "";
  closeRoomPopovers(); syncMicUi(); syncDeafenUi(); renderPmBar(); updateUnreadBadges(); ensureAudio();
  $("socialPanel")?.classList.remove("open"); syncBodyScrollLock();
  $("minimizedRoomBar").style.display = "none"; $("lobbyView").style.display = "none"; $("roomView").style.display = "flex"; $("lobbyFabs").style.display = "none";
  $("myRoleBadge").textContent = myRoleInRoom(r); $("activeRoomTitle").textContent = r.topic; $("activeRoomMeta").textContent = `${r.language} • ${r.level}`;
  switchRoomSidebar("chat"); renderSettingsPane(); renderRoomStage(r.members, true); renderRoomSocial(); renderRoomChat(); updateSignal(); startLevelLoop();
  socket?.emit("join-room", { roomId: id, user: currentUser }); socket?.emit("mic-state", { on: false });
}
function minimizeToLobby() { if (!currentRoomId) return; isRoomMinimized = true; $("roomView").style.display = "none"; $("lobbyView").style.display = "block"; $("lobbyFabs").style.display = "flex"; $("minimizedRoomBar").style.display = "flex"; syncBodyScrollLock(); buildLanguageUI(); }
function restoreRoomView() { if (!currentRoomId) return; isRoomMinimized = false; $("minimizedRoomBar").style.display = "none"; $("lobbyView").style.display = "none"; $("roomView").style.display = "flex"; $("lobbyFabs").style.display = "none"; $("socialPanel")?.classList.remove("open"); syncBodyScrollLock(); }
function leaveRoomCompletely() {
  if (currentRoomId) socket?.emit("leave-room", currentRoomId);
  stopCamera(); stopScreenShare(); stopMyYoutubeStream(); teardownPeerConnections();
  if (localStream) { localStream.getTracks().forEach(t => t.stop()); localStream = null; } isMicOn = false;
  try { localSrc?.disconnect(); } catch (e) {} localSrc = null; localAnalyser = null; localAnalyserData = null;
  if (monitorGain) monitorGain.gain.value = 0; if (meterAnim) cancelAnimationFrame(meterAnim); if (levelRaf) cancelAnimationFrame(levelRaf); levelRaf = 0;
  currentRoomId = null; isRoomMinimized = false; myHandRaised = false; myStatus = ""; lastStageKey = ""; syncMicUi(); closePmSession(); closeRoomPopovers(); resetSpotlightHint();
  $("minimizedRoomBar").style.display = "none"; $("roomView").style.display = "none"; $("lobbyView").style.display = "block"; $("lobbyFabs").style.display = "flex"; syncBodyScrollLock(); buildLanguageUI();
}
function switchRoomSidebar(tab) {
  ["chat", "friends", "apps", "settings"].forEach(t => $(`rt${t[0].toUpperCase() + t.slice(1)}Tab`)?.classList.toggle("active", t === tab));
  $("roomChatPane").style.display = tab === "chat" ? "flex" : "none";
  $("roomFriendsPane").style.display = tab === "friends" ? "flex" : "none";
  $("roomAppsPane").style.display = tab === "apps" ? "flex" : "none";
  $("roomSettingsPane").style.display = tab === "settings" ? "flex" : "none";
  if ($("roomInfoBox")) $("roomInfoBox").style.display = tab === "chat" ? "flex" : "none";
  if (tab === "chat") { chatUnread = 0; updateUnreadBadges(); renderRoomChat(); }
  if (tab === "friends") { renderRoomOpenAvatars(); renderRoomSocial(); renderRoomSocialChats(); }
  if (tab === "settings") renderSettingsPane();
}
function openSocialFromMenu() { if (currentRoomId && !isRoomMinimized) return; syncProfileDropdownState(false); $("socialPanel").classList.add("open"); syncBodyScrollLock(); setSocialView(socialView); }
function openSettings() { syncProfileDropdownState(false); $("settingsModal").classList.add("show"); }
function closeSettings() { showFullRooms = $("showFullToggle").value === "yes"; $("settingsModal").classList.remove("show"); renderRooms(); }
function openPremiumModal() { syncProfileDropdownState(false); $("premiumModal").classList.add("show"); }
function closePremiumModal() { $("premiumModal").classList.remove("show"); }
function selectPlan(p) { selectedPlan = p; $("planSupporterBtn").classList.toggle("active", p === "supporter"); $("planPlusBtn").classList.toggle("active", p === "plus"); }
async function startRazorpayCheckout() {
  const res = await fetch("/api/razorpay/create-order", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ plan: selectedPlan, uid: currentUser.uid }) });
  const d = await res.json(); if (!res.ok || !d.configured) { $("paymentStatusBox").textContent = d.message || "Add Razorpay keys in Render Environment."; return; }
  new Razorpay({ key: d.keyId || RAZORPAY_PUBLIC_KEY_ID, amount: d.order.amount, currency: d.order.currency, name: "VoiceHub", order_id: d.order.id }).open();
}
async function startPaypalCheckout() { const cfg = await (await fetch("/api/paypal/config")).json().catch(() => ({})); $("paymentStatusBox").textContent = cfg.configured ? "PayPal ready." : "Add PAYPAL_CLIENT_ID in Render Environment."; }

document.addEventListener("DOMContentLoaded", () => {
  window.addEventListener("scroll", () => { setScrollArrow((window.innerHeight + window.scrollY) >= (document.body.offsetHeight - 120)); $("roomInfoPopover")?.classList.remove("open"); openRoomPopId = null; });
  if ($("scrollFabBtn")) { setScrollArrow(false); $("scrollFabBtn").addEventListener("click", () => window.scrollTo({ top: (window.innerHeight + window.scrollY) >= (document.body.offsetHeight - 120) ? 0 : document.body.scrollHeight, behavior: "smooth" })); }
  try { const isLight = (localStorage.getItem("vh_theme") || "dark") === "light"; document.body.classList.toggle("light-theme", isLight); if ($("lightThemeToggle")) $("lightThemeToggle").checked = isLight; } catch (e) {}
  $("lightThemeToggle")?.addEventListener("change", e => { const isLight = Boolean(e.target.checked); document.body.classList.toggle("light-theme", isLight); try { localStorage.setItem("vh_theme", isLight ? "light" : "dark"); } catch (err) {} });
  $("copyIdBtn")?.addEventListener("click", async () => { const txt = ($("pdUserId")?.textContent || "").trim(); if (!txt || txt === "—") return; try { await navigator.clipboard.writeText(txt); } catch (e) {} const b = $("copyIdBtn"); b.textContent = "✓ Copied"; b.classList.add("copied"); setTimeout(() => { b.textContent = "Copy ID"; b.classList.remove("copied"); }, 1800); });
  $("sbSendCodeBtn")?.addEventListener("click", () => { generatedSelfBanOtp = String(Math.floor(100000 + Math.random() * 900000)); $("sbCodeStatus").textContent = `Demo code: ${generatedSelfBanOtp}`; });
  $("sbSubmitBtn")?.addEventListener("click", async () => { if (!$("sbAgreeCheck")?.checked || $("sbCodeInput").value.trim() !== generatedSelfBanOtp) { alert("Check agreement and enter the generated code."); return; } const days = Number(document.querySelector('input[name="sbDays"]:checked')?.value || 7); if (currentUser.uid && db) await db.collection("users").doc(currentUser.uid).set({ selfBanUntil: Date.now() + days * 86400000 }, { merge: true }); closeSelfBanModal(); auth?.signOut(); });

  syncSearchScopeUi(); renderModalLangChips(); renderModalLangList(); syncLimitUi(); syncMicPermUi(); syncLockUi(); buildLanguageUI(); renderRooms();

  $("roomLangBox")?.addEventListener("click", e => { if (e.target.closest("[data-rm-lang]")) return; $("roomLevelListBox").style.display = "none"; $("roomMaxListBox").style.display = "none"; const b = $("roomLangListBox"); b.style.display = b.style.display === "none" ? "flex" : "none"; });
  $("roomLevelBox")?.addEventListener("click", () => { $("roomLangListBox").style.display = "none"; $("roomMaxListBox").style.display = "none"; const b = $("roomLevelListBox"); b.style.display = b.style.display === "none" ? "flex" : "none"; });
  $("roomMaxBox")?.addEventListener("click", () => { $("roomLangListBox").style.display = "none"; $("roomLevelListBox").style.display = "none"; const b = $("roomMaxListBox"); b.style.display = b.style.display === "none" ? "flex" : "none"; });
  $("roomLangListBox")?.addEventListener("click", e => { const fav = e.target.closest("[data-fav-lang]"); if (fav) { e.stopPropagation(); toggleFavLang(fav.dataset.favLang); return; } const row = e.target.closest("[data-pick-lang]"); if (!row) return; const l = row.dataset.pickLang; if (modalSelectedLangs.length >= 2) { $("roomLangListBox").style.display = "none"; return; } if (!modalSelectedLangs.includes(l)) modalSelectedLangs.push(l); renderModalLangChips(); if (modalSelectedLangs.length >= 2) $("roomLangListBox").style.display = "none"; });
  $("roomLangChips")?.addEventListener("click", e => { const btn = e.target.closest("[data-rm-lang]"); if (!btn) return; e.stopPropagation(); modalSelectedLangs.splice(Number(btn.dataset.rmLang), 1); renderModalLangChips(); });
  $("roomLevelListBox")?.addEventListener("click", e => { const row = e.target.closest("[data-pick-level]"); if (!row) return; modalLevel = row.dataset.pickLevel; $("roomLevelText").textContent = modalLevel; $("roomLevelListBox").style.display = "none"; });
  $("roomMaxListBox")?.addEventListener("click", e => { const row = e.target.closest("[data-pick-max]"); if (!row) return; modalLimitMode = row.dataset.pickMax; syncLimitUi(); $("roomMaxListBox").style.display = "none"; });
  $("limitMinusBtn")?.addEventListener("click", () => { modalLimitCount = Math.max(1, modalLimitCount - 1); syncLimitUi(); });
  $("limitPlusBtn")?.addEventListener("click", () => { modalLimitCount += 1; syncLimitUi(); });
  document.querySelectorAll(".mic-perm-btn").forEach(b => b.addEventListener("click", () => { modalMicPerm = b.dataset.micPerm; syncMicPermUi(); }));
  $("roomLockToggleBtn")?.addEventListener("click", () => { modalLocked = !modalLocked; syncLockUi(); });

  $("unfollowConfirmYes")?.addEventListener("click", async () => { const uid = pendingUnfollowUid; hideUnfollowConfirm(); if (uid) await unfollowUser(uid); });
  $("unfollowConfirmNo")?.addEventListener("click", hideUnfollowConfirm);
  $("premiumBtn")?.addEventListener("click", openPremiumModal);
  $("openModalBtn")?.addEventListener("click", () => { editingRoomId = null; $("createModalTitle").textContent = "Create Group"; $("saveRoomBtn").textContent = "Create Group"; $("createRoomForm").reset(); modalSelectedLangs = ["English"]; modalLevel = "Any Level"; $("roomLevelText").textContent = modalLevel; modalLimitMode = "unlimited"; modalLimitCount = 2; modalMicPerm = "all"; modalLocked = false; renderModalLangChips(); renderModalLangList(); syncLimitUi(); syncMicPermUi(); syncLockUi(); $("createModal").classList.add("show"); });
  $("closeModalBtn")?.addEventListener("click", () => $("createModal").classList.remove("show"));

  $("settingsBtn")?.addEventListener("click", e => { e.stopPropagation(); $("searchScopePopover").classList.toggle("open"); });
  document.querySelectorAll("#searchScopePopover .sp-pill").forEach(btn => btn.addEventListener("click", () => { const s = btn.dataset.scope; searchAllMode = false; if (selectedSearchScopes.has(s)) selectedSearchScopes.delete(s); else selectedSearchScopes.add(s); if (!selectedSearchScopes.size) searchAllMode = true; syncSearchScopeUi(); buildLanguageUI(); renderRooms(); }));
  $("spAllBtn")?.addEventListener("click", () => { searchAllMode = true; selectedSearchScopes.clear(); syncSearchScopeUi(); buildLanguageUI(); renderRooms(); });
  $("searchInput")?.addEventListener("keydown", e => { if (e.key === "Enter") { e.preventDefault(); addChip(e.target.value); selectedLang = "Search"; buildLanguageUI(); renderRooms(); } });
  $("searchInput")?.addEventListener("input", e => { searchQuery = e.target.value.toLowerCase(); if (searchQuery) selectedLang = "Search"; buildLanguageUI(); renderRooms(); });
  $("searchBtn")?.addEventListener("click", () => { const v = ($("searchInput")?.value || "").trim(); if (v) { addChip(v); selectedLang = "Search"; buildLanguageUI(); renderRooms(); } else resetAllSearch(); });
  document.querySelectorAll(".grid-btn").forEach(b => b.addEventListener("click", () => { document.querySelectorAll(".grid-btn").forEach(x => x.classList.remove("active")); b.classList.add("active"); $("roomsContainer").className = `rooms-grid cols-${b.dataset.cols}`; }));

  $("socialFabBtn")?.addEventListener("click", () => { if (currentRoomId && !isRoomMinimized) return; const open = $("socialPanel").classList.toggle("open"); syncBodyScrollLock(); if (open) setSocialView(socialView); });
  $("socialBackdrop")?.addEventListener("click", () => { hideUnfollowConfirm(); $("socialPanel").classList.remove("open"); syncBodyScrollLock(); });
  $("closeSocialBtn")?.addEventListener("click", () => { hideUnfollowConfirm(); $("socialPanel").classList.remove("open"); syncBodyScrollLock(); });
  document.querySelectorAll(".social-tab").forEach(t => t.addEventListener("click", () => { hideUnfollowConfirm(); setSocialView(t.dataset.tab === "people" ? "people" : "chat-list"); }));
  document.querySelectorAll('input[name="socialFilter"]').forEach(r => r.addEventListener("change", e => { showingFollowersMode = false; document.querySelector(".btn-followers-pill")?.classList.remove("active"); socialFilter = e.target.value; renderSocialList(); }));
  $("socialSearchInput")?.addEventListener("input", e => { socialSearch = e.target.value.toLowerCase(); renderSocialList(); });
  $("socialChatSearchInput")?.addEventListener("input", e => { socialChatSearch = e.target.value.toLowerCase(); renderSocialChatList(); });
  $("socialOpenAvatars")?.addEventListener("click", e => { const b = e.target.closest("[data-open-tab-uid]"); if (!b) return; const p = openDmTabs.find(x => x.uid === b.dataset.openTabUid); if (p) { activeDmPeer = p; setSocialView("dm"); } });
  $("socialSignInBtn")?.addEventListener("click", () => auth?.signInWithPopup(provider));
  const handleSocialRowClick = async (e) => {
    const pin = e.target.closest("[data-pin-uid]"); if (pin) { togglePinFriend(pin.dataset.pinUid); return; }
    const openDm = e.target.closest("[data-open-dm]"); if (openDm) { openFriendDm(openDm.dataset.openDm, openDm.dataset.openName, openDm.dataset.openImg); return; }
    const prev = e.target.closest("[data-preview-room]"); if (prev) { openRoomPreviewModal(prev.dataset.previewRoom); return; }
    const unf = e.target.closest("[data-unfollow]"); if (unf) showUnfollowConfirm(unf.dataset.unfollow, unf.dataset.unfollowName);
  };
  $("socialListContainer")?.addEventListener("click", handleSocialRowClick);
  $("socialChatListContainer")?.addEventListener("click", handleSocialRowClick);

  $("createRoomForm")?.addEventListener("submit", e => {
    e.preventDefault();
    const chosenLang = modalSelectedLangs.length ? modalSelectedLangs.join(" + ") : "English";
    const topicVal = ($("roomTopic")?.value || "").trim() || `${chosenLang} Voice Room`;
    const maxUsers = modalLimitMode === "limited" ? Math.max(1, modalLimitCount) : 0;
    const payload = { topic: topicVal, language: chosenLang, level: modalLevel, maxUsers, micPerm: modalMicPerm, locked: modalLocked };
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

  $("socialChatForm")?.addEventListener("submit", async e => { e.preventDefault(); const t = $("socialChatInput").value.trim(); if (!t || !currentUser.uid || !db || !activeDmPeer) return; await db.collection("friendsChat").add({ uid: currentUser.uid, toUid: activeDmPeer.uid, user: currentUser.name, text: t, createdAt: firebase.firestore.FieldValue.serverTimestamp() }); $("socialChatInput").value = ""; });
  $("ytSearchForm")?.addEventListener("submit", async e => { e.preventDefault(); const q = ($("ytSearchInput")?.value || "").trim(); if (!q) return; const vids = await (await fetch(`/api/yt-search?q=${encodeURIComponent(q)}`)).json().catch(() => []); ytSearchResults = Array.isArray(vids) ? vids : []; $("ytResultsList").innerHTML = ytSearchResults.map((v, i) => `<button type="button" class="yt-item" data-yt-idx="${i}"><img src="${escapeHtml(v.thumbnail)}" alt=""/><div><div class="yt-item-title">${escapeHtml(v.title)}</div></div></button>`).join(""); });
  $("ytResultsList")?.addEventListener("click", e => { const b = e.target.closest("[data-yt-idx]"); if (b) playYoutubeAsStream(ytSearchResults[Number(b.dataset.ytIdx)]); });
  $("loginBtn")?.addEventListener("click", () => auth?.signInWithPopup(provider));
  $("userPill")?.addEventListener("click", e => { e.stopPropagation(); syncProfileDropdownState(!$("profileDropdown").classList.contains("open")); });
  document.addEventListener("click", e => {
    if (!$("profileDropdown")?.contains(e.target) && !$("userPill")?.contains(e.target)) syncProfileDropdownState(false);
    if (!e.target.closest("#settingsBtn") && !e.target.closest("#searchScopePopover")) $("searchScopePopover")?.classList.remove("open");
    if (!e.target.closest(".card-gear-btn")) { $("roomInfoPopover")?.classList.remove("open"); openRoomPopId = null; }
    if (!e.target.closest(".member-slot") && !e.target.closest(".strip-gear")) $("userProfilePopover")?.classList.remove("open");
    if (!e.target.closest("#roomLangBox") && !e.target.closest("#roomLangListBox")) $("roomLangListBox").style.display = "none";
    if (!e.target.closest("#roomLevelBox") && !e.target.closest("#roomLevelListBox")) $("roomLevelListBox").style.display = "none";
    if (!e.target.closest("#roomMaxBox") && !e.target.closest("#roomMaxListBox")) $("roomMaxListBox").style.display = "none";
  });
  $("openLogoutConfirmBtn")?.addEventListener("click", () => { syncProfileDropdownState(false); $("logoutModal").classList.add("show"); });
  $("cancelLogoutBtn")?.addEventListener("click", () => $("logoutModal").classList.remove("show"));
  $("confirmLogoutBtn")?.addEventListener("click", () => { $("logoutModal").classList.remove("show"); auth?.signOut(); });

  auth?.onAuthStateChanged(async u => {
    if (u) {
      currentUser = { uid: u.uid, name: u.displayName || "User", email: u.email || "", initials: (u.displayName || "U").slice(0, 2).toUpperCase(), img: u.photoURL || FALLBACK_IMG };
      $("loginBtn").style.display = "none"; $("userPill").style.display = "flex"; $("userAvatarImg").src = currentUser.img; $("userNameText").textContent = currentUser.name;
      $("pdAvatar").src = currentUser.img; $("pdName").textContent = "Name: " + currentUser.name; $("pdEmail").textContent = "Email: " + currentUser.email; $("pdUserId").textContent = u.uid.slice(0, 12).toUpperCase();
      if ($("pdCreatedAt")) $("pdCreatedAt").textContent = "Created At: " + (u.metadata?.creationTime ? new Date(u.metadata.creationTime).toLocaleDateString() : "—");
      try {
        if (db) {
          await db.collection("users").doc(u.uid).set({ uid: u.uid, name: currentUser.name, email: currentUser.email, img: currentUser.img, lastSeen: firebase.firestore.FieldValue.serverTimestamp() }, { merge: true });
          const d = (await db.collection("users").doc(u.uid).get()).data() || {};
          myFollowing = d.following || []; myFollowers = d.followers || []; supporterUntil = Number(d.supporterUntil || 0);
          updateProfileStats(); renderSocialList(); renderRoomSocial(); renderSocialChatList();
          unsubscribeFriendsChat?.(); unsubscribeFriendsChat = db.collection("friendsChat").orderBy("createdAt", "asc").limitToLast(80).onSnapshot(s => { friendsChatMsgs = s.docs.map(x => x.data()); updateSocialUnreadDot(); renderSocialChatList(); renderSocialDm(); renderOpenDmTabs(); if (privateSession?.kind === "dm") renderRoomChat(); renderRoomSocialChats(); });
          unsubscribeUsersPresence?.(); unsubscribeUsersPresence = db.collection("users").limit(100).onSnapshot(s => { allUsersCache = []; onlineUsersMap = {}; s.forEach(x => { const v = x.data(); allUsersCache.push({ uid: x.id, name: v.name || "User", img: v.img || FALLBACK_IMG }); if (v.lastSeen?.toMillis) onlineUsersMap[x.id] = v.lastSeen.toMillis(); }); renderSocialList(); renderRoomSocial(); renderSocialChatList(); renderOpenDmTabs(); });
        }
      } catch (e) {}
    } else {
      currentUser = { uid: null, name: "Guest", email: "", initials: "GU", img: FALLBACK_IMG };
      $("loginBtn").style.display = "inline-block"; $("userPill").style.display = "none"; myFollowing = []; myFollowers = []; supporterUntil = 0;
    }
    renderRooms(); renderSettingsPane();
  });

  if (socket) setConnStatus(socket.connected ? "online" : "connecting");
  socket?.on("connect", () => { setConnStatus("online"); updateSignal(); });
  socket?.on("disconnect", () => { setConnStatus("offline"); updateSignal(); });
  bindRoomUi(); bindRoomSockets(); loadIceServers();
});

function saveRoomSettings() { try { localStorage.setItem(ROOM_SETTINGS_KEY, JSON.stringify(roomSettings)); } catch (e) {} }
function currentRoom() { return rooms.find(r => String(r.id) === String(currentRoomId)) || null; }
function myRoleInRoom(room) { room = room || currentRoom(); if (!room) return "Guest"; if (currentUser.uid && room.ownerUid === currentUser.uid) return "Owner"; return (currentUser.uid && room.roles?.[currentUser.uid]) || "Guest"; }
function isMeMember(m) { return Boolean(m) && ((socket && m.socketId === socket.id) || (currentUser.uid && m.uid === currentUser.uid)); }
function memberBySocketId(id) { return currentRoom()?.members.find(m => m.socketId === id) || null; }
function roomMemberByUid(uid) { return currentRoom()?.members.find(m => m.uid === uid) || null; }
function peerFromMember(m) { return { socketId: m.socketId, uid: m.uid || null, name: m.name, img: m.img, role: m.role || "Guest" }; }
function canUseMic(room) { room = room || currentRoom(); const p = room?.micPerm || "all"; return p === "all" ? true : p === "roles" ? ["Owner", "Co-Owner"].includes(myRoleInRoom(room)) : myRoleInRoom(room) === "Owner"; }
function canUseCam(room) { room = room || currentRoom(); const p = room?.camPerm || "all"; return p === "all" ? true : p === "roles" ? ["Owner", "Co-Owner"].includes(myRoleInRoom(room)) : myRoleInRoom(room) === "Owner"; }
function copyText(t) { navigator.clipboard?.writeText(t).catch(() => {}); roomToast("ID copied"); }
function roomToast(msg) { let t = $("roomToast"); if (!t) { t = document.createElement("div"); t.id = "roomToast"; t.className = "room-toast"; document.body.appendChild(t); } t.textContent = msg; t.style.display = "block"; clearTimeout(toastTimer); toastTimer = setTimeout(() => { t.style.display = "none"; }, 2600); }
function isVerifiedUser() { return myFollowers.length >= 15 || Boolean(supporterUntil && Date.now() < Number(supporterUntil)); }
function openVerifiedModal() { if ($("vmFollowersBar")) $("vmFollowersBar").style.width = `${Math.min(100, (myFollowers.length / 15) * 100)}%`; if ($("vmFollowersText")) $("vmFollowersText").textContent = `${myFollowers.length} / 15`; closeRoomPopovers(); $("verifiedModal")?.classList.add("show"); }
function closeModalById(id) { $(id)?.classList.remove("show"); }
function isBlocked(uid) { return Boolean(uid) && blockedUids.includes(String(uid)); }
function blockedList() { try { const b = JSON.parse(localStorage.getItem("vh_blocked_list") || "[]"); return Array.isArray(b) ? b : []; } catch (e) { return []; } }
function setBlocked(uid, name, blocked) {
  uid = String(uid || ""); if (!uid) return;
  blockedUids = blocked ? Array.from(new Set([...blockedUids, uid])) : blockedUids.filter(x => x !== uid);
  let list = blockedList().filter(x => x.uid !== uid); if (blocked) list.push({ uid, name: name || uid });
  try { localStorage.setItem(BLOCKED_KEY, JSON.stringify(blockedUids)); localStorage.setItem("vh_blocked_list", JSON.stringify(list)); } catch (e) {}
  renderRoomStage(currentRoom()?.members, true); renderRoomSocial(); renderRoomChat();
}
function ensureAudio() {
  if (!audioCtx) {
    try {
      audioCtx = new (window.AudioContext
