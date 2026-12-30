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

const VH_LOGO_SVG = `<svg viewBox="0 0 36 36" width="24" height="24" aria-hidden="true"><defs><linearGradient id="vhC" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#38bdf8"/><stop offset="100%" stop-color="#0a84ff"/></linearGradient></defs><path d="M18 3C9.7 3 3 9.2 3 16.9c0 3.7 1.6 7.1 4.2 9.5-.4 2.2-1.4 4.1-2.5 5.4-.3.4 0 1 .5.9 2.7-.4 5.2-1.5 7.1-2.7 1.8.5 3.7.8 5.7.8 8.3 0 15-6.2 15-13.9C33 9.2 26.3 3 18 3z" fill="url(#vhC)"/><rect x="11.5" y="13.5" width="3" height="7" rx="1.5" fill="#070d18"/><rect x="16.5" y="10" width="3" height="14" rx="1.5" fill="#070d18"/><rect x="21.5" y="13.5" width="3" height="7" rx="1.5" fill="#070d18"/></svg>`;
const SVG_STUDIO_MIC = `<svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor"><path d="M12 14a3 3 0 0 0 3-3V6a3 3 0 0 0-6 0v5a3 3 0 0 0 3 3zm-1.2-8.2h2.4v.9h-2.4zm0 1.8h2.4v.9h-2.4zm0 1.8h2.4v.9h-2.4z"/><path d="M19 11a1 1 0 1 0-2 0 5 5 0 0 1-10 0 1 1 0 1 0-2 0 7 7 0 0 0 6 6.92V20H8a1 1 0 1 0 0 2h8a1 1 0 1 0 0-2h-3v-2.08A7 7 0 0 0 19 11z"/></svg>`;
const SVG_STUDIO_MIC_OFF = `<svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor"><path d="M12 14a3 3 0 0 0 3-3V6a3 3 0 0 0-6 0v5a3 3 0 0 0 3 3z" opacity=".45"/><path d="M19 11a1 1 0 1 0-2 0 5 5 0 0 1-10 0 1 1 0 1 0-2 0 7 7 0 0 0 6 6.92V20H8a1 1 0 1 0 0 2h8a1 1 0 1 0 0-2h-3v-2.08A7 7 0 0 0 19 11z" opacity=".45"/><line x1="3" y1="3" x2="21" y2="21" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/></svg>`;
const SVG_GEAR = `<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9c.26.604.852.997 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/></svg>`;
const SVG_EDIT = `<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 20h9"/><path d="M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4Z"/></svg>`;
const SVG_PHONE = `<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>`;
const SVG_UNFOLLOW = `<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M16 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="8.5" cy="7" r="4"/><line x1="18" y1="8" x2="23" y2="13"/><line x1="23" y1="8" x2="18" y2="13"/></svg>`;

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

const ROOM_SETTINGS_KEY = "vh_room_settings", BLOCKED_KEY = "vh_blocked_uids";
let roomSettings = { chatJoin: true, chatLeave: true, chatSystem: true, myVoice: false, partVoice: true, joinSound: true, leaveSound: true, layoutPos: "bottom", layoutArr: "single", aec: true, krisp: true, agc: false, sampleRate: "48000", quality: "medium", autoStart: false, beauty: false, ipShield: true, micDeviceId: "", spkDeviceId: "" };
try { const s = JSON.parse(localStorage.getItem(ROOM_SETTINGS_KEY) || "{}"); if (s && typeof s === "object") roomSettings = { ...roomSettings, ...s }; } catch (e) {}
ipShieldEnabled = Boolean(roomSettings.ipShield);
let blockedUids = [];
try { const b = JSON.parse(localStorage.getItem(BLOCKED_KEY) || "[]"); if (Array.isArray(b)) blockedUids = b.map(String); } catch (e) {}
let supporterUntil = 0;
const peers = {};
let iceServers = [{ urls: "stun:stun.l.google.com:19302" }];
let masterGain = null, monitorGain = null, localAnalyser = null, localAnalyserData = null;
let roomChatMsgs = [], roomChatClearedAt = 0, pmSessions = {}, privateSession = null, chatUnread = 0;
let roomSocialFilter = "all", roomSocialSearch = "", roomSocialTab = "people";
let myHandRaised = false, myStatus = "", isDeafened = false, chatAttach = null, chatTypingTimer = null, lastTypingSent = 0;
let tileEls = {}, levelRaf = 0, roomConfirmCb = null, pendingBlock = null, appPanelName = "";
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
  $("prmJoinBtn").onclick = () => { closeRoomPreviewModal(); $("socialPanel")?.classList.remove("open"); syncBodyScrollLock(); joinRoom(room.id); };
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

function syncMicUi() {
  const btn = $("micBtn"); if (!btn) return;
  btn.classList.toggle("active", isMicOn); btn.classList.toggle("muted-black", !isMicOn);
  btn.title = isMicOn ? "Microphone on (click to mute)" : "Microphone muted (click to speak)";
  localStream?.getAudioTracks().forEach(t => { t.enabled = isMicOn; });
  const tile = $("my-strip-tile"); if (tile) { const mi = tile.querySelector(".strip-muted"); if (mi) mi.style.display = isMicOn ? "none" : ""; }
  const mm = $("mmStatus"); if (mm) mm.textContent = isMicOn ? "Microphone is ON · settings apply instantly" : "Microphone is OFF · turn it on to hear the difference";
}
async function toggleMic() {
  const room = currentRoom();
  if (!isMicOn && room && !canUseMic(room)) { alert(room.micPerm === "owner" ? "The owner has muted everyone in this room." : "Only the Owner / Co-Owner can speak in this room."); return; }
  if (!localStream) {
    try { await acquireMic(); isMicOn = true; }
    catch (e) { isMicOn = false; roomToast("Microphone access was blocked. Check your browser permissions."); }
    syncMicUi(); emitMicState(); return;
  }
  isMicOn = !isMicOn; syncMicUi(); emitMicState();
}
function promptMediaPermission(kind) {
  const bar = $("inlinePermBar"), txt = $("inlinePermText"), btn = $("inlinePermAllowBtn");
  if (!bar) return;
  txt.textContent = kind === "camera" ? "Allow Camera?" : "Share your screen and audio?"; bar.style.display = "flex";
  btn.onclick = async () => { hidePermBar(); if (kind === "camera") await toggleCamera(); else openScreenSharePanel(); };
}
function hidePermBar() { const b = $("inlinePermBar"); if (b) b.style.display = "none"; }
async function toggleCamera() {
  const room = currentRoom();
  if (!isCamOn) {
    if (room && !canUseCam(room)) { alert("Camera is limited to the Owner / Co-Owner in this room."); return; }
    try { localVideoStream = await navigator.mediaDevices.getUserMedia({ video: { width: { ideal: 1280 }, height: { ideal: 720 } } }); }
    catch (e) { roomToast("Camera access was blocked."); return; }
    isCamOn = true; $("camBtn")?.classList.add("active");
    showVideoInSpotlight(localVideoStream, `${currentUser.name} (Camera)`, true);
    const track = localVideoStream.getVideoTracks()[0];
    Object.values(peers).forEach(p => { p.videoTx?.sender.replaceTrack(track).catch(() => {}); });
    applyBeautyFilter();
  } else { stopCamera(); resetSpotlightHint(); }
}
function stopCamera() { localVideoStream?.getTracks().forEach(t => t.stop()); localVideoStream = null; isCamOn = false; $("camBtn")?.classList.remove("active"); }
async function startScreenShare(opts = {}) {
  if (isScreenSharing) return true;
  const quality = opts.quality || "720", fps = Number(opts.fps) || 30;
  const dims = quality === "1080" ? { width: { ideal: 1920 }, height: { ideal: 1080 } } : { width: { ideal: 1280 }, height: { ideal: 720 } };
  try { screenStream = await navigator.mediaDevices.getDisplayMedia({ video: { ...dims, frameRate: { ideal: fps } }, audio: Boolean(opts.audio) }); }
  catch (e) { roomToast("Screen share was cancelled."); return false; }
  isScreenSharing = true; $("shareBtn")?.classList.add("active");
  showVideoInSpotlight(screenStream, `${currentUser.name} (Screen)`, true);
  const vTrack = screenStream.getVideoTracks()[0], aTrack = screenStream.getAudioTracks()[0];
  Object.values(peers).forEach(p => {
    p.videoTx?.sender.replaceTrack(vTrack).catch(() => {});
    if (aTrack) { try { if (p.screenAudioTx) p.screenAudioTx.sender.replaceTrack(aTrack).catch(() => {}); else p.screenAudioTx = p.pc.addTransceiver(aTrack, { direction: "sendonly", streams: [screenStream] }); } catch (e) {} }
  });
  vTrack.onended = () => { stopScreenShare(); resetSpotlightHint(); };
  return true;
}
async function toggleScreenShare() { if (isScreenSharing) { stopScreenShare(); resetSpotlightHint(); } else openScreenSharePanel(); }
function stopScreenShare() {
  const wasSharing = isScreenSharing;
  screenStream?.getTracks().forEach(t => { t.stop(); });
  screenStream = null; isScreenSharing = false; $("shareBtn")?.classList.remove("active");
  if (wasSharing) Object.values(peers).forEach(p => {
    p.videoTx?.sender.replaceTrack(isCamOn && localVideoStream ? localVideoStream.getVideoTracks()[0] : null).catch(() => {});
    p.screenAudioTx?.sender.replaceTrack(null).catch(() => {});
  });
}
function renegotiatePeers() {}

function saveRoomPermissions() {
  const r = currentRoom(); if (!r) return;
  if (!(currentUser.uid && r.ownerUid === currentUser.uid)) { alert("Only the group owner can change permissions."); return; }
  r.micPerm = $("rsMicPerm")?.value || "all"; r.camPerm = $("rsCamPerm")?.value || "all";
  socket?.emit("update-room", { id: r.id, actorUid: currentUser.uid, micPerm: r.micPerm, camPerm: r.camPerm });
  renderRooms(); roomToast("Room permissions updated");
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
  pop.innerHTML = `<div class="rip-header"><img src="${escapeHtml(m.img)}" class="rip-avatar" onerror="this.src='https://i.pravatar.cc/120?img=11'"/><div><strong>${escapeHtml(m.name)}</strong><div style="font-size:11px;color:#7dd3fc;">ID: ${escapeHtml((m.uid || "GUEST").slice(0, 10))}</div></div></div><div class="pop-actions-row"><button type="button" class="btn-report-sm" id="popReportBtn">Report</button><button type="button" class="btn-follow-sm" id="popFBtn">${isF ? "Following" : "+ Follow"}</button></div>`;
  pop.style.visibility = "hidden"; pop.classList.add("open");
  const pr = pop.getBoundingClientRect(); pop.style.visibility = "visible";
  const rect = e.currentTarget.getBoundingClientRect();
  let top = rect.bottom + 8, left = Math.max(12, Math.min(window.innerWidth - pr.width - 12, rect.left));
  if (top + pr.height > window.innerHeight - 12) top = Math.max(12, rect.top - pr.height - 10);
  pop.style.top = `${top}px`; pop.style.left = `${left}px`;
  $("popReportBtn").onclick = () => { pop.classList.remove("open"); alert(`Reported ${m.name}.`); };
  $("popFBtn").onclick = async () => { await followUser(m); $("popFBtn").textContent = "Following"; };
}

let openRoomPopId = null;
function openRoomPopover(e, id) {
  e.stopPropagation();
  const pop = $("roomInfoPopover");
  if (pop.classList.contains("open") && openRoomPopId === String(id)) { pop.classList.remove("open"); openRoomPopId = null; return; }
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

function closeRoomAppSubpanel() { $("appSubpanel").style.display = "none"; $("ytSearchContainer").style.display = "none"; $("appsGridMenu").style.display = "block"; appPanelName = ""; }
function openYoutubeSearch() { $("appsGridMenu").style.display = "none"; $("appSubpanel").style.display = "none"; $("ytSearchContainer").style.display = "flex"; appPanelName = "youtube"; }
function playYoutubeAsStream(v) { myYtVideo = v; $("stopYtBtn").style.display = "flex"; showYoutubeInSpotlight(v, currentUser.name); socket?.emit("yt-stream-update", { roomId: currentRoomId, video: v }); socket?.emit("yt-sync", { roomId: currentRoomId, action: "play", videoId: v.videoId, currentTime: 0 }); }
function stopMyYoutubeStream() { myYtVideo = null; $("stopYtBtn").style.display = "none"; resetSpotlightHint(); socket?.emit("yt-stream-update", { roomId: currentRoomId, video: null }); socket?.emit("yt-sync", { roomId: currentRoomId, action: "stop" }); }
function showYoutubeInSpotlight(v, name) { if (!$("spotlightArea")) return; $("spotlightArea").innerHTML = `<iframe id="yt-iframe" class="spotlight-yt-frame" src="https://www.youtube-nocookie.com/embed/${encodeURIComponent(v.videoId)}?enablejsapi=1&autoplay=1" allow="autoplay; encrypted-media" allowfullscreen></iframe><div style="font-size:13px;color:#f87171;">${escapeHtml(name)}: ${escapeHtml(v.title || "YouTube")}</div>`; }
function toggleIpShield() {
  ipShieldEnabled = !ipShieldEnabled; roomSettings.ipShield = ipShieldEnabled; saveRoomSettings();
  $("ipShieldTile")?.classList.toggle("active", ipShieldEnabled);
  if (currentRoomId) pushRoomMsg({ type: "notice", text: ipShieldEnabled ? (iceServers.length > 1 ? "IP Shield is ON. If you CANNOT connect to other participants then try to Turn OFF IP Shield." : "IP Shield is ON.") : "IP Shield is OFF." });
}

function showUnfollowConfirm(uid, name) { pendingUnfollowUid = uid; if ($("unfollowConfirmText")) $("unfollowConfirmText").textContent = `⚠️ Unfollow ${name || "this user"}?`; if ($("unfollowConfirmBar")) $("unfollowConfirmBar").style.display = "flex"; renderSocialList(); }
function hideUnfollowConfirm() { pendingUnfollowUid = null; if ($("unfollowConfirmBar")) $("unfollowConfirmBar").style.display = "none"; renderSocialList(); }
function isUserOnline(uid) { const t = onlineUsersMap[uid]; return typeof t === "number" && (Date.now() - t) < 120000; }
function getMutualFriends() { return myFollowing.filter(f => myFollowers.includes(f.uid)); }
function updateProfileStats() { $("pdFollowers").textContent = myFollowers.length; $("pdFriends").textContent = getMutualFriends().length; $("pdFollowing").textContent = myFollowing.length; }
function toggleFollowersMode() { showingFollowersMode = !showingFollowersMode; document.querySelector(".btn-followers-pill")?.classList.toggle("active", showingFollowersMode); renderSocialList(); }
function formatRelativeTime(ms) {
  if (!ms) return ""; const mins = Math.floor(Math.max(0, Date.now() - ms) / 60000);
  if (mins < 1) return "Just now"; if (mins < 60) return `${mins}m ago`;
  const hrs = Math.floor(mins / 60); return hrs < 24 ? `${hrs}h ago` : `${Math.floor(hrs / 24)}d ago`;
}
function formatDmDateLabel(ms) {
  if (!ms) return "Today"; const d = new Date(ms), now = new Date();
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
    return m.uid !== currentUser.uid && (!m.toUid || m.toUid === currentUser.uid) && !openDmTabs.some(t => t.uid === m.uid) && ms > lastReadDmAt;
  });
  if ($("socialUnreadDot")) $("socialUnreadDot").style.display = closedUnread ? "block" : "none";
}
function markAllDmsRead() { lastReadDmAt = Date.now(); updateSocialUnreadDot(); renderSocialChatList(); renderSocialList(); renderOpenDmTabs(); }
function renderOpenDmTabs() {
  const wrap = $("socialOpenAvatars"); if (!wrap) return;
  wrap.innerHTML = openDmTabs.map(p => {
    const active = socialView === "dm" && activeDmPeer?.uid === p.uid ? "active" : "";
    const unread = friendsChatMsgs.some(m => m.uid === p.uid && (m.createdAt?.toMillis ? m.createdAt.toMillis() : 0) > lastReadDmAt);
    return `<button type="button" class="social-open-tab ${active}" data-open-tab-uid="${escapeHtml(p.uid)}" title="${escapeHtml(p.name)}"><img src="${escapeHtml(p.img || 'https://i.pravatar.cc/100?img=11')}" onerror="this.src='https://i.pravatar.cc/100?img=11'"/>${isUserOnline(p.uid) ? `<span class="online-dot" style="width:9px;height:9px;"></span>` : ""}${unread ? `<span class="tab-unread-dot" style="top:1px;right:1px;width:8px;height:8px;"></span>` : ""}</button>`;
  }).join("");
}
function setSocialView(view) {
  socialView = view;
  document.querySelectorAll(".social-tab").forEach(t => t.classList.toggle("active", (view === "people" && t.dataset.tab === "people") || (view === "chat-list" && t.dataset.tab === "chat")));
  if ($("socialPeopleView")) $("socialPeopleView").style.display = view === "people" ? "flex" : "none";
  if ($("socialChatListView")) $("socialChatListView").style.display = view === "chat-list" ? "flex" : "none";
  if ($("socialDmView")) $("socialDmView").style.display = view === "dm" ? "flex" : "none";
  renderOpenDmTabs();
  if (view === "people") renderSocialList(); else if (view === "chat-list") renderSocialChatList(); else if (view === "dm") renderSocialDm();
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
  let list = showingFollowersMode ? allUsersCache.filter(u => myFollowers.includes(u.uid)) : socialFilter === "friends" ? mutual : socialFilter === "following" ? myFollowing.filter(f => !myFollowers.includes(f.uid)) : myFollowing;
  if (socialSearch) list = list.filter(u => (u.name || "").toLowerCase().includes(socialSearch));
  list = sortPinnedFirst(list);
  if (!list.length) { el.innerHTML = `<div class="chat-msg system">No users found.</div>`; return; }
  el.innerHTML = list.map(f => {
    const uRoom = findUserRoom(f.uid), isFull = uRoom && uRoom.maxUsers > 0 && uRoom.members.length >= uRoom.maxUsers;
    const isLocked = uRoom && uRoom.locked && uRoom.ownerUid !== currentUser.uid;
    const inMyRoom = uRoom && currentRoomId && String(uRoom.id) === String(currentRoomId);
    const online = isUserOnline(f.uid), sub = uRoom ? `In: ${escapeHtml(uRoom.topic)}` : "";
    const pinned = pinnedFriendUids.includes(String(f.uid)), isTarget = pendingUnfollowUid === f.uid;
    const followBack = showingFollowersMode && !myFollowing.some(x => x.uid === f.uid);
    return `<div class="social-item ${isTarget ? "unfollow-target" : ""}"><button type="button" class="btn-star-pin ${pinned ? "pinned" : ""}" data-pin-uid="${escapeHtml(f.uid)}">${pinned ? "★" : "☆"}</button><div class="social-item-left" data-open-dm="${escapeHtml(f.uid)}" data-open-name="${escapeHtml(f.name || "")}" data-open-img="${escapeHtml(f.img || "")}"><div class="avatar-status-wrap"><img src="${escapeHtml(f.img || 'https://i.pravatar.cc/100?img=11')}" onerror="this.src='https://i.pravatar.cc/100?img=11'"/>${online ? `<span class="online-dot"></span>` : ""}</div><div class="social-item-text"><span class="social-item-name">${escapeHtml(f.name || f.uid)}${isTarget ? `<span class="warn-badge">⚠️</span>` : ""}</span>${sub ? `<span class="social-item-sub">${sub}</span>` : ""}</div></div><div class="social-actions">${followBack ? `<button type="button" class="btn-follow-back" data-follow-back="${escapeHtml(f.uid)}">Follow back</button>` : ""}${uRoom && !inMyRoom ? `<button type="button" class="btn-icon-clean ${isFull || isLocked ? "blocked" : ""}" data-preview-room="${escapeHtml(f.uid)}">${SVG_PHONE}</button>` : ""}${inMyRoom ? `<span class="with-you-tag">With you</span>` : ""}${!showingFollowersMode ? `<button type="button" class="btn-icon-clean unfollow" data-unfollow="${escapeHtml(f.uid)}" data-unfollow-name="${escapeHtml(f.name || "")}">${SVG_UNFOLLOW}</button>` : ""}</div></div>`;
  }).join("");
}
function renderSocialChatList() {
  const el = $("socialChatListContainer"); if (!el) return;
  if (!currentUser.uid) { el.innerHTML = `<div class="chat-msg system">Sign in to view chats.</div>`; return; }
  let list = getMutualFriends(); if (socialChatSearch) list = list.filter(u => (u.name || "").toLowerCase().includes(socialChatSearch));
  if (!list.length) { el.innerHTML = `<div class="chat-msg system">No conversations yet.</div>`; return; }
  list = sortPinnedFirst(list);
  el.innerHTML = list.map(f => {
    const last = getLastMsgWith(f.uid), ms = last?.createdAt?.toMillis ? last.createdAt.toMillis() : 0;
    const preview = last ? `${last.uid === currentUser.uid ? "You: " : ""}${escapeHtml(last.text)} · ${formatRelativeTime(ms)}` : "";
    const unread = !openDmTabs.some(t => t.uid === f.uid) && last && last.uid !== currentUser.uid && ms > lastReadDmAt;
    const pinned = pinnedFriendUids.includes(String(f.uid));
    return `<div class="social-item"><button type="button" class="btn-star-pin ${pinned ? "pinned" : ""}" data-pin-uid="${escapeHtml(f.uid)}">${pinned ? "★" : "☆"}</button><div class="social-item-left" data-open-dm="${escapeHtml(f.uid)}" data-open-name="${escapeHtml(f.name || "")}" data-open-img="${escapeHtml(f.img || "")}"><div class="avatar-status-wrap"><img src="${escapeHtml(f.img || 'https://i.pravatar.cc/100?img=11')}" onerror="this.src='https://i.pravatar.cc/100?img=11'"/>${isUserOnline(f.uid) ? `<span class="online-dot"></span>` : ""}</div><div class="social-item-text"><span class="social-item-name">${escapeHtml(f.name)}</span>${preview ? `<span class="social-item-sub">${preview}</span>` : ""}</div></div>${unread ? `<span class="blue-unread-dot"></span>` : ""}</div>`;
  }).join("");
}
function renderDmBubbles(box, msgs, emptyText) {
  if (!box) return; if (!msgs.length) { box.innerHTML = `<div class="chat-msg system">${escapeHtml(emptyText)}</div>`; return; }
  let lastDay = "", html = "";
  msgs.forEach(m => {
    const ms = m.createdAt?.toMillis ? m.createdAt.toMillis() : (typeof m.createdAt === "number" ? m.createdAt : 0), day = formatDmDateLabel(ms);
    if (day !== lastDay) { lastDay = day; html += `<div class="dm-date-divider">${escapeHtml(day)}</div>`; }
    html += `<div class="dm-bubble ${m.uid === currentUser.uid ? "outgoing" : "incoming"}"><span>${escapeHtml(m.text)}</span><span class="dm-meta">${escapeHtml(ms ? new Date(ms).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }) : "now")}</span></div>`;
  });
  box.innerHTML = html; box.scrollTop = box.scrollHeight;
}
function renderSocialDm() {
  const box = $("socialChatContent"); if (!box) return;
  if (!currentUser.uid || !activeDmPeer) { box.innerHTML = `<div class="chat-msg system">Select a friend to start chatting.</div>`; return; }
  const msgs = friendsChatMsgs.filter(m => (m.uid === currentUser.uid && m.toUid === activeDmPeer.uid) || (m.uid === activeDmPeer.uid && m.toUid === currentUser.uid));
  renderDmBubbles(box, msgs, `Say "Hi!" to ${activeDmPeer.name}`);
}
function renderRoomFriends() { renderRoomSocial(); renderRoomSocialChats(); }
async function followUser(m) {
  if (!currentUser.uid || !db || !m.uid || m.uid === currentUser.uid || myFollowing.some(f => f.uid === m.uid)) return;
  myFollowing.push({ uid: m.uid, name: m.name, img: m.img });
  try { await db.collection("users").doc(currentUser.uid).set({ following: myFollowing }, { merge: true }); await db.collection("users").doc(m.uid).set({ followers: firebase.firestore.FieldValue.arrayUnion(currentUser.uid) }, { merge: true }); } catch (err) {}
  updateProfileStats(); renderSocialList(); renderRoomFriends(); renderSocialChatList();
}
async function unfollowUser(uid) {
  if (!currentUser.uid || !db) return;
  myFollowing = myFollowing.filter(f => f.uid !== uid);
  try { await db.collection("users").doc(currentUser.uid).set({ following: myFollowing }, { merge: true }); await db.collection("users").doc(uid).set({ followers: firebase.firestore.FieldValue.arrayRemove(currentUser.uid) }, { merge: true }); } catch (err) {}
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
  toggleBtn.onclick = () => { isLangExpanded = !isLangExpanded; toggleBtn.classList.toggle("open", isLangExpanded); toggleBtn.innerHTML = `<span class="expand-chevron ${isLangExpanded ? "rotated" : ""}">▾</span> ${isLangExpanded ? "Collapse" : "Expand"}`; applyLangBarHeight(); };
  tabs.appendChild(toggleBtn);
  const hasSearch = searchChips.length > 0 || (searchQuery || "").trim().length > 0;
  const recentCount = sessionRecentRoomIds.filter(id => rooms.some(r => String(r.id) === id)).length;
  const addTab = (label, active, fn) => { const t = document.createElement("button"); t.type = "button"; t.className = `tab ${active ? "active" : ""}`; t.textContent = label; t.onclick = fn; tabs.appendChild(t); };
  addTab(`Recent (${recentCount})`, selectedLang === "Recent", () => selectLanguage("Recent"));
  if (hasSearch) addTab(`Search (${getSearchMatchedRooms().length})`, selectedLang === "Search", () => selectLanguage("Search"));
  addTab(`All (${rooms.length})`, selectedLang === "All", () => selectLanguage("All"));
  [...ALL_LANGUAGES].sort((a, b) => getLanguagePopularity(b) - getLanguagePopularity(a)).forEach(l => {
    const c = rooms.filter(r => String(r.language).toLowerCase().includes(l.toLowerCase())).length;
    addTab(c > 0 ? `${l} (${c})` : l, selectedLang === l, () => selectLanguage(l));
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
  const list = getFilteredRooms().slice().sort((a, b) => ((currentUser.uid && b.ownerUid === currentUser.uid ? 1 : 0) - (currentUser.uid && a.ownerUid === currentUser.uid ? 1 : 0)) || ((b.createdAt || 0) - (a.createdAt || 0)));
  updateSearchResultInfo(list.length, rooms.length);
  if (!list.length) { const wrap = document.createElement("div"); wrap.className = "no-rooms-box"; wrap.innerHTML = `<p>No rooms found.</p>`; const btn = document.createElement("button"); btn.type = "button"; btn.className = "btn-glass"; btn.textContent = "Clear search & filters"; btn.onclick = resetAllSearch; wrap.appendChild(btn); box.appendChild(wrap); return; }
  list.forEach(r => {
    const full = r.maxUsers > 0 && r.members.length >= r.maxUsers, mine = currentUser.uid && r.ownerUid === currentUser.uid, locked = Boolean(r.locked);
    const visibleMembers = r.members.slice(0, 10), overflowCount = Math.max(0, r.members.length - 10);
    let av = visibleMembers.map(m => `<div class="member-slot" onclick='openMemberProfilePopover(event,${JSON.stringify(m).replace(/'/g, "&#39;")})'><img src="${escapeHtml(m.img)}" class="avatar-img-circle" onerror="this.src='https://i.pravatar.cc/120?img=11'"/><span class="member-name-mini">${escapeHtml(m.name)}</span><span class="likes-count">♥ ${m.likes || 0}</span></div>`).join("");
    if (!r.maxUsers && !r.members.length) av = `<div class="unlimited-pill">Unlimited spots open</div>`;
    else if (r.maxUsers > 0) for (let i = visibleMembers.length; i < Math.min(r.maxUsers, 10); i++) av += `<div class="avatar-empty"></div>`;
    const micBadge = r.micPerm === "owner" ? `<span class="badge-mic-svg muted">${SVG_STUDIO_MIC_OFF}</span>` : r.micPerm === "roles" ? `<span class="badge-mic-svg roles">${SVG_STUDIO_MIC}</span><span class="badge-bars"><i></i><i></i><i class="off"></i></span>` : `<span class="badge-mic-svg all">${SVG_STUDIO_MIC}</span>`;
    const overflowBadge = overflowCount > 0 ? `<button type="button" class="badge-overflow" onclick="event.stopPropagation();alert('${r.members.length} users inside this room.');">+${overflowCount}</button>` : "";
    const card = document.createElement("div"); card.className = `room-card ${mine ? "my-room" : ""} ${full ? "is-full" : ""} ${locked ? "is-locked" : ""}`;
    const btnText = locked && !mine ? "Room locked" : full ? "This group is full." : (r.micPerm === "owner" ? "Join and chat now" : "Join and talk now");
    card.innerHTML = `<div><div class="card-header"><div class="card-title-group"><span class="card-logo-wrap">${VH_LOGO_SVG}</span><div><span class="card-lang">${escapeHtml(r.language)}</span><span class="card-level">${escapeHtml(r.level)}</span><span class="card-status-icons">${micBadge}${overflowBadge}</span>${mine ? `<span class="card-badge-you">Yours</span>` : ""}</div></div><div class="card-actions-right">${mine ? `<button type="button" class="card-edit-btn" onclick="openEditGroupModal('${r.id}')">${SVG_EDIT}</button>` : ""}<button type="button" class="card-gear-btn" onclick="openRoomPopover(event,'${r.id}')">${SVG_GEAR}</button></div></div><div class="card-topic">${escapeHtml(r.topic)}</div><div class="avatars-row">${av}</div></div><button type="button" class="btn-join-dashed" ${(locked && !mine) || full ? "disabled" : `onclick="joinRoom('${r.id}')"`}>${btnText}</button>`;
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
  if ($("spotlightArea")) $("spotlightArea").innerHTML = `<div class="spotlight-card"><img src="${escapeHtml(m.img || FALLBACK_IMG)}" class="spotlight-avatar" onerror="this.src='${FALLBACK_IMG}'"/><div style="font-size:20px;font-weight:700;">${escapeHtml(m.name)}</div><div style="font-size:12px;color:#7dd3fc;">${escapeHtml(role)}${m.status ? " · " + escapeHtml(m.status) : ""}${blocked ? " · Blocked" : ""}</div><div class="sp-actions">${isMe ? `<button type="button" id="spStatusBtn">Status &amp; Reactions</button><button type="button" id="spProfileBtn">My Profile</button>` : `<button type="button" id="spProfileBtn">Learner Profile</button>${blocked ? "" : `<button type="button" id="spPmBtn">✉ Message</button>`}`}</div></div>`;
  const prof = $("spProfileBtn"); if (prof) prof.onclick = (ev) => openLearnerPopover(ev, m, tile);
  const st = $("spStatusBtn"); if (st) st.onclick = () => openStatusPopover(tile);
  const pm = $("spPmBtn"); if (pm) pm.onclick = () => openPmSession(peerFromMember(m));
}

async function joinRoom(id) {
  const r = rooms.find(x => String(x.id) === String(id)); if (!r) return;
  if (r.locked && currentUser.uid !== r.ownerUid) { alert("Room is locked."); return; }
  if (r.maxUsers > 0 && r.members.length >= r.maxUsers && !(currentUser.uid && r.ownerUid === currentUser.uid)) { alert("This group is full."); return; }
  if (currentRoomId && String(currentRoomId) !== String(id)) { socket?.emit("leave-room", currentRoomId); teardownPeerConnections(); stopCamera(); stopScreenShare(); stopMyYoutubeStream(); }
  pushSessionRecentRoom(id);
  currentRoomId = String(id); isRoomMinimized = false; isMicOn = false; myHandRaised = false; myStatus = "";
  roomChatMsgs = []; roomChatClearedAt = 0; chatUnread = 0; pmSessions = {}; privateSession = null; lastStageKey = "";
  closeRoomPopovers(); syncMicUi(); syncDeafenUi(); renderPmBar(); updateUnreadBadges(); ensureAudio();
  $("socialPanel")?.classList.remove("open"); syncBodyScrollLock();
  $("minimizedRoomBar").style.display = "none"; $("lobbyView").style.display = "none"; $("roomView").style.display = "flex"; $("lobbyFabs").style.display = "none";
  $("myRoleBadge").textContent = myRoleInRoom(r); $("activeRoomTitle").textContent = r.topic; $("activeRoomMeta").textContent = `${r.language} • ${r.level}`;
  switchRoomSidebar("chat"); renderSettingsPane(); renderRoomStage(r.members, true); renderRoomSocial(); renderRoomChat(); updateSignal(); startLevelLoop();
  socket?.emit("join-room", { roomId: id, user: currentUser }); socket?.emit("mic-state", { on: false });
  if (roomSettings.autoStart && !localStream) toggleMic().catch(() => {});
  if (roomSettings.ipShield) pushRoomMsg({ type: "notice", text: iceServers.length > 1 ? "IP Shield is ON. If you CANNOT connect to other participants then try to Turn OFF IP Shield." : "IP Shield is ON." });
}
function minimizeToLobby() {
  if (!currentRoomId) return; isRoomMinimized = true;
  $("roomView").style.display = "none"; $("lobbyView").style.display = "block"; $("lobbyFabs").style.display = "flex";
  $("minimizedRoomBar").style.display = "flex"; syncBodyScrollLock(); buildLanguageUI();
}
function restoreRoomView() {
  if (!currentRoomId) return; isRoomMinimized = false;
  $("minimizedRoomBar").style.display = "none"; $("lobbyView").style.display = "none"; $("roomView").style.display = "flex"; $("lobbyFabs").style.display = "none";
  $("socialPanel")?.classList.remove("open"); syncBodyScrollLock();
}
function leaveRoomCompletely() {
  if (currentRoomId) socket?.emit("leave-room", currentRoomId);
  stopCamera(); stopScreenShare(); stopMyYoutubeStream(); teardownPeerConnections();
  if (localStream) { localStream.getTracks().forEach(t => t.stop()); localStream = null; } isMicOn = false;
  try { localSrc?.disconnect(); } catch (e) {} localSrc = null; localAnalyser = null; localAnalyserData = null;
  if (monitorGain) monitorGain.gain.value = 0;
  if (meterAnim) cancelAnimationFrame(meterAnim); meterAnim = 0; if (levelRaf) cancelAnimationFrame(levelRaf); levelRaf = 0;
  currentRoomId = null; isRoomMinimized = false; myHandRaised = false; myStatus = ""; lastStageKey = "";
  $("handBtn")?.classList.remove("hand-up"); syncMicUi(); closePmSession(); closeRoomPopovers(); activeSpotlightKey = null;
  $("minimizedRoomBar").style.display = "none"; $("roomView").style.display = "none"; $("lobbyView").style.display = "block"; $("lobbyFabs").style.display = "flex";
  syncBodyScrollLock(); buildLanguageUI();
}
function switchRoomSidebar(tab) {
  ["chat", "friends", "apps", "settings"].forEach(t => $(`rt${t[0].toUpperCase() + t.slice(1)}Tab`)?.classList.toggle("active", t === tab));
  $("roomChatPane").style.display = tab === "chat" ? "flex" : "none"; $("roomFriendsPane").style.display = tab === "friends" ? "flex" : "none";
  $("roomAppsPane").style.display = tab === "apps" ? "flex" : "none"; $("roomSettingsPane").style.display = tab === "settings" ? "flex" : "none";
  if (tab === "chat") { chatUnread = 0; updateUnreadBadges(); renderRoomChat(); }
  if (tab === "friends") renderRoomFriends(); if (tab === "settings") renderSettingsPane();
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
async function startPaypalCheckout() {
  const cfg = await (await fetch("/api/paypal/config")).json().catch(() => ({}));
  if (!cfg.configured && PAYPAL_PUBLIC_CLIENT_ID.includes("REPLACE_")) { $("paymentStatusBox").textContent = "Add PAYPAL_CLIENT_ID in Render Environment."; return; }
  $("paymentStatusBox").textContent = "PayPal checkout ready.";
}

document.addEventListener("DOMContentLoaded", () => {
  window.addEventListener("scroll", () => { setScrollArrow((window.innerHeight + window.scrollY) >= (document.body.offsetHeight - 120)); $("roomInfoPopover")?.classList.remove("open"); openRoomPopId = null; });
  if ($("scrollFabBtn")) { setScrollArrow(false); $("scrollFabBtn").addEventListener("click", () => window.scrollTo({ top: (window.innerHeight + window.scrollY) >= (document.body.offsetHeight - 120) ? 0 : document.body.scrollHeight, behavior: "smooth" })); }
  try { const isLight = (localStorage.getItem("vh_theme") || "dark") === "light"; document.body.classList.toggle("light-theme", isLight); if ($("lightThemeToggle")) $("lightThemeToggle").checked = isLight; } catch (e) {}
  $("lightThemeToggle")?.addEventListener("change", e => { const isLight = Boolean(e.target.checked); document.body.classList.toggle("light-theme", isLight); try { localStorage.setItem("vh_theme", isLight ? "light" : "dark"); } catch (err) {} });
  $("copyIdBtn")?.addEventListener("click", async () => {
    const txt = ($("pdUserId")?.textContent || "").trim(); if (!txt || txt === "—") return;
    try { await navigator.clipboard.writeText(txt); } catch (e) { const ta = document.createElement("textarea"); ta.value = txt; document.body.appendChild(ta); ta.select(); document.execCommand("copy"); ta.remove(); }
    const btn = $("copyIdBtn"); if (btn) { btn.textContent = "✓ Copied"; btn.classList.add("copied"); setTimeout(() => { btn.textContent = "Copy ID"; btn.classList.remove("copied"); }, 1800); }
  });
  $("sbSendCodeBtn")?.addEventListener("click", () => { generatedSelfBanOtp = String(Math.floor(100000 + Math.random() * 900000)); $("sbCodeStatus").textContent = `Demo code: ${generatedSelfBanOtp}`; });
  $("sbSubmitBtn")?.addEventListener("click", async () => {
    if (!$("sbAgreeCheck")?.checked) { alert("Please confirm and agree to the rules first."); return; }
    const entered = ($("sbCodeInput")?.value || "").trim(); if (!generatedSelfBanOtp || entered !== generatedSelfBanOtp) { alert("Please enter the valid confirmation code."); return; }
    const days = Number(document.querySelector('input[name="sbDays"]:checked')?.value || 7);
    if (currentUser.uid && db) await db.collection("users").doc(currentUser.uid).set({ selfBanUntil: Date.now() + days * 86400000, selfBanDays: days, selfBanEmail: currentUser.email }, { merge: true });
    closeSelfBanModal(); alert(`Self-ban request saved for ${days} day${days === 1 ? "" : "s"}.`); auth?.signOut();
  });
  syncSearchScopeUi(); renderModalLangChips(); renderModalLangList(); syncLimitUi(); syncMicPermUi(); syncLockUi(); buildLanguageUI(); renderRooms();
  $("roomLangBox")?.addEventListener("click", e => { if (e.target.closest("[data-rm-lang]")) return; const box = $("roomLangListBox"); if (box) box.style.display = box.style.display === "none" ? "flex" : "none"; });
  $("roomLangListBox")?.addEventListener("click", e => { const fav = e.target.closest("[data-fav-lang]"); if (fav) { e.stopPropagation(); toggleFavLang(fav.dataset.favLang); return; } const row = e.target.closest("[data-pick-lang]"); if (!row) return; const l = row.dataset.pickLang; if (modalSelectedLangs.length >= 2) { $("roomLangListBox").style.display = "none"; return; } if (!modalSelectedLangs.includes(l)) modalSelectedLangs.push(l); renderModalLangChips(); if (modalSelectedLangs.length >= 2) $("roomLangListBox").style.display = "none"; });
  $("roomLangChips")?.addEventListener("click", e => { const btn = e.target.closest("[data-rm-lang]"); if (!btn) return; e.stopPropagation(); modalSelectedLangs.splice(Number(btn.dataset.rmLang), 1); renderModalLangChips(); });
  $("roomMaxMode")?.addEventListener("change", e => { modalLimitMode = e.target.value; syncLimitUi(); });
  $("limitMinusBtn")?.addEventListener("click", () => { modalLimitCount = Math.max(1, modalLimitCount - 1); syncLimitUi(); });
  $("limitPlusBtn")?.addEventListener("click", () => { modalLimitCount = modalLimitCount + 1; syncLimitUi(); });
  document.querySelectorAll(".mic-perm-btn").forEach(b => b.addEventListener("click", () => { modalMicPerm = b.dataset.micPerm; syncMicPermUi(); }));
  $("roomLockToggleBtn")?.addEventListener("click", () => { modalLocked = !modalLocked; syncLockUi(); });
  $("unfollowConfirmYes")?.addEventListener("click", async () => { const uid = pendingUnfollowUid; hideUnfollowConfirm(); if (uid) await unfollowUser(uid); });
  $("unfollowConfirmNo")?.addEventListener("click", hideUnfollowConfirm);
  $("premiumBtn")?.addEventListener("click", openPremiumModal);
  $("openModalBtn")?.addEventListener("click", () => { editingRoomId = null; $("createModalTitle").textContent = "Create Group"; $("saveRoomBtn").textContent = "Create Group"; $("createRoomForm").reset(); modalSelectedLangs = ["English"]; modalLimitMode = "unlimited"; modalLimitCount = 2; modalMicPerm = "all"; modalLocked = false; renderModalLangChips(); renderModalLangList(); syncLimitUi(); syncMicPermUi(); syncLockUi(); $("createModal").classList.add("show"); });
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
  let avatarClickTimer = null;
  $("socialOpenAvatars")?.addEventListener("click", e => { const btn = e.target.closest("[data-open-tab-uid]"); if (!btn) return; const uid = btn.dataset.openTabUid; if (avatarClickTimer) { clearTimeout(avatarClickTimer); avatarClickTimer = null; closeDmTab(uid); return; } avatarClickTimer = setTimeout(() => { avatarClickTimer = null; const p = openDmTabs.find(x => x.uid === uid); if (p) { activeDmPeer = p; setSocialView("dm"); } }, 240); });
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
  $("ytSearchForm")?.addEventListener("submit", async e => {
    e.preventDefault(); const q = ($("ytSearchInput")?.value || "").trim(); if (!q) return; const list = $("ytResultsList");
    if (list) list.innerHTML = `<div class="chat-msg system">Searching YouTube...</div>`;
    const vids = await (await fetch(`/api/yt-search?q=${encodeURIComponent(q)}`)).json().catch(() => []);
    ytSearchResults = Array.isArray(vids) ? vids : [];
    if (list) list.innerHTML = ytSearchResults.length ? ytSearchResults.map((v, i) => `<button type="button" class="yt-item" data-yt-idx="${i}"><img src="${escapeHtml(v.thumbnail)}" alt=""/><div><div class="yt-item-title">${escapeHtml(v.title)}</div></div></button>`).join("") : `<div class="chat-msg system">No videos found.</div>`;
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
      $("pdAvatar").src = currentUser.img; $("pdName").textContent = "Name: " + currentUser.name; $("pdEmail").textContent = "Email: " + currentUser.email; $("pdUserId").textContent = u.uid.slice(0, 12).toUpperCase();
      const createdTime = u.metadata?.creationTime ? new Date(u.metadata.creationTime).toLocaleString([], { year:"numeric", month:"2-digit", day:"2-digit", hour:"2-digit", minute:"2-digit" }) : "—";
      if ($("pdCreatedAt")) $("pdCreatedAt").textContent = "Created At: " + createdTime;
      try {
        if (db) {
          await db.collection("users").doc(u.uid).set({ uid: u.uid, name: currentUser.name, email: currentUser.email, img: currentUser.img, lastSeen: firebase.firestore.FieldValue.serverTimestamp() }, { merge: true });
          const d = (await db.collection("users").doc(u.uid).get()).data() || {};
          myFollowing = d.following || []; myFollowers = d.followers || []; supporterUntil = Number(d.supporterUntil || 0);
          updateProfileStats(); renderSocialList(); renderRoomFriends(); renderSocialChatList();
          unsubscribeFriendsChat?.(); unsubscribeFriendsChat = db.collection("friendsChat").orderBy("createdAt", "asc").limitToLast(80).onSnapshot(s => { friendsChatMsgs = s.docs.map(x => x.data()); updateSocialUnreadDot(); renderSocialChatList(); renderSocialDm(); renderOpenDmTabs(); if (privateSession?.kind === "dm") renderRoomChat(); renderRoomSocialChats(); });
          unsubscribeUsersPresence?.(); unsubscribeUsersPresence = db.collection("users").limit(100).onSnapshot(s => { allUsersCache = []; onlineUsersMap = {}; s.forEach(x => { const v = x.data(); allUsersCache.push({ uid: x.id, name: v.name || "User", img: v.img || "https://i.pravatar.cc/100?img=11" }); if (v.lastSeen?.toMillis) onlineUsersMap[x.id] = v.lastSeen.toMillis(); }); renderSocialList(); renderRoomFriends(); renderSocialChatList(); renderOpenDmTabs(); });
        }
      } catch (err) {}
    } else {
      currentUser = { uid: null, name: "Guest", email: "", initials: "GU", img: "https://i.pravatar.cc/120?img=11" };
      $("loginBtn").style.display = "inline-block"; $("userPill").style.display = "none"; myFollowing = []; myFollowers = []; supporterUntil = 0;
    }
    renderRooms(); renderSettingsPane();
  });
  if (socket) setConnStatus(socket.connected ? "online" : "connecting");
  socket?.on("connect", () => { setConnStatus("online"); updateSignal(); });
  socket?.on("disconnect", () => { setConnStatus("offline"); updateSignal(); });
  bindRoomUi(); bindRoomSockets(); loadIceServers();
});

const FALLBACK_IMG = "https://i.pravatar.cc/120?img=11";
const EMOJIS = ["😍","🤩","🤣","😂","😮","😱","😭","😡","👏","❤️","🎉","👍","🙏","🔥","💪","😊","🤔","😴","🤝","🎤","❌","✅","⭐","🚀"];
const STATUS_LIST = ["", "AFK", "BRB", "Busy", ".zZ"];
let localSrc = null, lastStageKey = "", toastTimer = null;

function saveRoomSettings() { try { localStorage.setItem(ROOM_SETTINGS_KEY, JSON.stringify(roomSettings)); } catch (e) {} }
function currentRoom() { return rooms.find(r => String(r.id) === String(currentRoomId)) || null; }
function myRoleInRoom(room) { room = room || currentRoom(); if (!room) return "Guest"; if (currentUser.uid && room.ownerUid === currentUser.uid) return "Owner"; return (currentUser.uid && room.roles?.[currentUser.uid]) || "Guest"; }
function isMeMember(m) { return Boolean(m) && ((socket && m.socketId === socket.id) || (currentUser.uid && m.uid === currentUser.uid)); }
function memberBySocketId(id) { return currentRoom()?.members.find(m => m.socketId === id) || null; }
function roomMemberByUid(uid) { return currentRoom()?.members.find(m => m.uid === uid) || null; }
function peerFromMember(m) { return { socketId: m.socketId, uid: m.uid || null, name: m.name, img: m.img, role: m.role || "Guest" }; }
function canUseMic(room) { room = room || currentRoom(); const p = room?.micPerm || "all"; if (p === "all") return true; if (p === "roles") return ["Owner", "Co-Owner"].includes(myRoleInRoom(room)); return myRoleInRoom(room) === "Owner"; }
function canUseCam(room) { room = room || currentRoom(); const p = room?.camPerm || "all"; if (p === "all") return true; if (p === "roles") return ["Owner", "Co-Owner"].includes(myRoleInRoom(room)); return myRoleInRoom(room) === "Owner"; }
function copyText(t) { navigator.clipboard?.writeText(t).catch(() => {}); roomToast("ID copied"); }
function roomToast(msg) { let t = $("roomToast"); if (!t) { t = document.createElement("div"); t.id = "roomToast"; t.className = "room-toast"; document.body.appendChild(t); } t.textContent = msg; t.style.display = "block"; clearTimeout(toastTimer); toastTimer = setTimeout(() => { t.style.display = "none"; }, 2600); }
function isVerifiedUser() { return myFollowers.length >= 15 || Boolean(supporterUntil && Date.now() < Number(supporterUntil)); }
function openVerifiedModal() { if ($("vmFollowersBar")) $("vmFollowersBar").style.width = `${Math.min(100, (myFollowers.length / 15) * 100)}%`; if ($("vmFollowersText")) $("vmFollowersText").textContent = `${myFollowers.length} / 15 followers`; closeRoomPopovers(); $("verifiedModal")?.classList.add("show"); }
function closeModalById(id) { $(id)?.classList.remove("show"); }
function isBlocked(uid) { return Boolean(uid) && blockedUids.includes(String(uid)); }
function blockedList() { try { const b = JSON.parse(localStorage.getItem("vh_blocked_list") || "[]"); return Array.isArray(b) ? b : []; } catch (e) { return []; } }
function setBlocked(uid, name, blocked) {
  uid = String(uid || ""); if (!uid) return;
  blockedUids = blocked ? Array.from(new Set([...blockedUids, uid])) : blockedUids.filter(x => x !== uid);
  let list = blockedList().filter(x => x.uid !== uid); if (blocked) list.push({ uid, name: name || uid });
  try { localStorage.setItem(BLOCKED_KEY, JSON.stringify(blockedUids)); localStorage.setItem("vh_blocked_list", JSON.stringify(list)); } catch (e) {}
  Object.entries(peers).forEach(([id, p]) => { const m = memberBySocketId(id); if (m && String(m.uid) === uid && p.audio) p.audio.gain.gain.value = blocked ? 0 : p.volume; });
  renderRoomStage(currentRoom()?.members, true); renderRoomSocial(); renderRoomChat();
}
function ensureAudio() {
  if (!audioCtx) {
    try {
      audioCtx = new (window.AudioContext || window.webkitAudioContext)();
      masterGain = audioCtx.createGain(); masterGain.gain.value = (roomSettings.partVoice && !isDeafened) ? 1 : 0; masterGain.connect(audioCtx.destination);
      monitorGain = audioCtx.createGain(); monitorGain.gain.value = 0; monitorGain.connect(audioCtx.destination);
      if (roomSettings.spkDeviceId && audioCtx.setSinkId) audioCtx.setSinkId(roomSettings.spkDeviceId).catch(() => {});
    } catch (e) { return null; }
  }
  if (audioCtx.state === "suspended") audioCtx.resume().catch(() => {});
  return audioCtx;
}
function applyMasterGain() { if (masterGain) masterGain.gain.value = (roomSettings.partVoice && !isDeafened) ? 1 : 0; }
function playRoomSound(kind) {
  const key = kind === "join" ? "joinSound" : kind === "leave" ? "leaveSound" : null; if (key && !roomSettings[key]) return;
  const ctx = ensureAudio(); if (!ctx) return; const t = ctx.currentTime, notes = kind === "join" ? [523.25, 783.99] : kind === "leave" ? [523.25, 392] : [880];
  notes.forEach((f, i) => { const o = ctx.createOscillator(), g = ctx.createGain(); o.type = "sine"; o.frequency.value = f; g.gain.setValueAtTime(0.0001, t + i * 0.12); g.gain.exponentialRampToValueAtTime(0.16, t + i * 0.12 + 0.02); g.gain.exponentialRampToValueAtTime(0.0001, t + i * 0.12 + 0.17); o.connect(g); g.connect(ctx.destination); o.start(t + i * 0.12); o.stop(t + i * 0.12 + 0.2); });
}
function getAudioConstraints() {
  const s = roomSettings, sr = Number(s.sampleRate) || 48000;
  const q = s.quality === "low" ? { channelCount: 1, latency: 0.03 } : s.quality === "high" ? { channelCount: 2, latency: 0 } : { channelCount: 1, latency: 0.01 };
  const c = { echoCancellation: Boolean(s.aec), noiseSuppression: Boolean(s.krisp), autoGainControl: Boolean(s.agc), sampleRate: sr, ...q };
  if (s.micDeviceId) c.deviceId = { exact: s.micDeviceId }; return c;
}
function audioBitrate() { return roomSettings.quality === "low" ? 48000 : roomSettings.quality === "high" ? 128000 : 96000; }
function tuneSenders(pc) { pc.getSenders().forEach(s => { if (s.track?.kind !== "audio") return; try { const p = s.getParameters(); if (p.encodings?.length) { p.encodings.forEach(e => { e.maxBitrate = audioBitrate(); e.dtx = false; }); s.setParameters(p).catch(() => {}); } } catch (e) {} }); }
function setupLocalAnalyser() {
  ensureAudio(); if (!audioCtx || !localStream) return;
  try { localSrc?.disconnect(); } catch (e) {}
  localSrc = audioCtx.createMediaStreamSource(localStream); analyser = audioCtx.createAnalyser(); analyser.fftSize = 256; analyser.smoothingTimeConstant = 0.55;
  localAnalyser = analyser; localAnalyserData = new Uint8Array(analyser.frequencyBinCount);
  localSrc.connect(localAnalyser); localSrc.connect(monitorGain); monitorGain.gain.value = roomSettings.myVoice ? 0.9 : 0; startLevelLoop();
}
async function acquireMic() {
  const stream = await navigator.mediaDevices.getUserMedia({ audio: getAudioConstraints(), video: false });
  localStream = stream; setupLocalAnalyser();
  Object.values(peers).forEach(p => { p.audioTx?.sender.replaceTrack(stream.getAudioTracks()[0]).catch(() => {}); tuneSenders(p.pc); });
  return stream;
}
async function applyMicSettings() {
  if (!localStream) return; const wasOn = isMicOn, old = localStream; old.getTracks().forEach(t => t.stop());
  try {
    const fresh = await navigator.mediaDevices.getUserMedia({ audio: getAudioConstraints(), video: false });
    localStream = fresh; const track = fresh.getAudioTracks()[0]; track.enabled = wasOn; isMicOn = wasOn; setupLocalAnalyser();
    Object.values(peers).forEach(p => { p.audioTx?.sender.replaceTrack(track).catch(() => {}); tuneSenders(p.pc); });
    syncMicUi(); roomToast("Microphone settings applied");
  } catch (e) { localStream = null; isMicOn = false; syncMicUi(); emitMicState(); roomToast("Could not restart microphone."); }
}
async function toggleDeafen() { isDeafened = !isDeafened; roomSettings.partVoice = !isDeafened; saveRoomSettings(); syncDeafenUi(); }
function syncDeafenUi() { const b = $("deafenBtn"); if (!b) return; b.classList.toggle("active", !isDeafened); b.classList.toggle("muted-black", isDeafened); if ($("setPartVoice")) $("setPartVoice").checked = !isDeafened; applyMasterGain(); }
function emitMicState() { socket?.emit("mic-state", { on: isMicOn }); }
function toggleHand() { myHandRaised = !myHandRaised; $("handBtn")?.classList.toggle("hand-up", myHandRaised); socket?.emit("raise-hand", { raised: myHandRaised }); roomToast(myHandRaised ? "Hand raised" : "Hand lowered"); }
function setStatus(st) { myStatus = STATUS_LIST.includes(st) ? st : ""; socket?.emit("set-status", { status: myStatus }); closeRoomPopovers(); }
function sendReaction(emoji) { socket?.emit("reaction", { emoji }); showReaction(socket?.id, emoji); closeRoomPopovers(); }
function showReaction(socketId, emoji) { const tile = tileEls[socketId] || (isMeMember({ socketId }) ? $("my-strip-tile") : null); if (!tile) return; const el = document.createElement("span"); el.className = "strip-reaction"; el.textContent = emoji; tile.appendChild(el); setTimeout(() => el.remove(), 3000); }
function toggleRoomFullscreen() { if (document.fullscreenElement) document.exitFullscreen?.().catch(() => {}); else document.documentElement.requestFullscreen?.().catch(() => roomToast("Fullscreen unavailable")); }
function anchorPopover(pop, anchor) {
  if (!pop) return; pop.style.visibility = "hidden"; pop.classList.add("open");
  const pr = pop.getBoundingClientRect(), r = (anchor || $("my-strip-tile") || $("spotlightArea")).getBoundingClientRect();
  let left = Math.max(12, Math.min(window.innerWidth - pr.width - 12, r.left + r.width / 2 - pr.width / 2)), top = r.top - pr.height - 8;
  if (top < 12) top = Math.min(window.innerHeight - pr.height - 12, r.bottom + 8);
  pop.style.top = `${Math.max(12, top)}px`; pop.style.left = `${left}px`; pop.style.visibility = "visible";
}
function closeRoomPopovers() { $("learnerPopover")?.classList.remove("open"); $("statusPopover")?.classList.remove("open"); if ($("emojiPicker")) $("emojiPicker").style.display = "none"; }
function openStatusPopover(tile) {
  const pop = $("statusPopover"); if (!pop) return; $("learnerPopover")?.classList.remove("open");
  pop.innerHTML = `<div class="sp-title">Status</div><div class="sp-status-row">${STATUS_LIST.map(s => `<button type="button" data-status="${s}" class="${myStatus === s ? "active" : ""}">${s || "None"}</button>`).join("")}</div><div class="sp-title">Reactions</div><div class="sp-emoji-grid">${EMOJIS.map(e => `<button type="button" data-emoji="${e}">${e}</button>`).join("")}</div>`;
  anchorPopover(pop, tile);
  pop.querySelectorAll("[data-status]").forEach(b => { b.onclick = () => setStatus(b.dataset.status); });
  pop.querySelectorAll("[data-emoji]").forEach(b => { b.onclick = () => sendReaction(b.dataset.emoji); });
}
function openLearnerPopover(e, m, tile) {
  if (e?.stopPropagation) e.stopPropagation(); const pop = $("learnerPopover"); if (!pop || !m) return; $("statusPopover")?.classList.remove("open");
  const isMe = isMeMember(m), room = currentRoom(), myRole = myRoleInRoom(room), iAmOwner = Boolean(room && currentUser.uid && room.ownerUid === currentUser.uid);
  const canMod = ["Owner", "Co-Owner"].includes(myRole) && !isMe && !(room && m.uid && room.ownerUid === m.uid);
  const isF = Boolean(m.uid) && myFollowing.some(f => f.uid === m.uid), blocked = isBlocked(m.uid), role = m.role || "Guest";
  pop.innerHTML = `<div class="lp-head"><img src="${escapeHtml(m.img || FALLBACK_IMG)}" class="lp-avatar" onerror="this.outerHTML='<div class=lp-avatar-fallback>${escapeHtml(m.initials || "U")}</div>'"/><div class="lp-head-info"><div>ID: <strong>${escapeHtml((m.uid || m.socketId || "GUEST").slice(0, 14))}</strong> <button type="button" class="link-btn" id="lpCopyId">Copy ID</button></div><div>Name: <span class="lp-name">${escapeHtml(m.name)}</span> <span class="rc-role">${escapeHtml(role)}</span></div></div></div>
    <div class="lp-grid"><button type="button" class="lp-btn danger" id="lpBlock">${blocked ? "Unblock" : "⊘ Block"}</button><button type="button" class="lp-btn" id="lpReport">🔔 Report</button>${isMe ? `<button type="button" class="lp-btn" id="lpStatus">😀 Status</button><button type="button" class="lp-btn" id="lpMyHand">${myHandRaised ? "✋ Lower Hand" : "✋ Raise Hand"}</button>` : `<button type="button" class="lp-btn" id="lpPm">✉ PM</button>`}${isMe || !m.uid ? "" : `<button type="button" class="lp-btn ${isF ? "on" : ""}" id="lpFollow">${isF ? "♥ Following" : "♡ Follow"}</button><button type="button" class="lp-btn" id="lpReconnect">↻ Reconnect</button>`}${canMod ? `<button type="button" class="lp-btn" id="lpMute">🔇 Mute</button><button type="button" class="lp-btn danger" id="lpKick">👟 Kick</button>` : ""}<button type="button" class="lp-btn" id="lpClear">🗑 Clear Chat</button>${canMod && m.uid ? `<button type="button" class="lp-btn warn" id="lpSetGuest">Set Guest</button><button type="button" class="lp-btn warn" id="lpSetCo">Set Co-Owner</button>` : ""}${iAmOwner && m.uid && !isMe ? `<button type="button" class="lp-btn warn" id="lpTransfer">⇪ Transfer Group</button>` : ""}</div>
    ${isMe ? "" : `<div class="lp-volume"><label>Volume 🔈</label><input type="range" id="lpVolume" min="0" max="200" value="${Math.round((peers[m.socketId]?.volume ?? 1) * 100)}" /></div>`}`;
  anchorPopover(pop, tile || tileEls[m.socketId]);
  $("lpCopyId").onclick = () => copyText(m.uid || m.socketId || "");
  $("lpBlock").onclick = () => { if (blocked) { setBlocked(m.uid, m.name, false); closeRoomPopovers(); return; } if (!m.uid) { roomToast("Guests cannot be blocked."); return; } pendingBlock = { uid: m.uid, name: m.name }; $("blockConfirmName").textContent = m.name; closeRoomPopovers(); $("blockConfirmModal").classList.add("show"); };
  $("lpReport").onclick = () => { socket?.emit("report", { roomId: currentRoomId, targetUid: m.uid || null, targetName: m.name, text: "Reported from room profile" }); roomToast(`Reported ${m.name}.`); };
  if ($("lpStatus")) $("lpStatus").onclick = () => openStatusPopover(tile);
  if ($("lpMyHand")) $("lpMyHand").onclick = () => { toggleHand(); closeRoomPopovers(); };
  if ($("lpPm")) $("lpPm").onclick = () => { openPmSession(peerFromMember(m)); closeRoomPopovers(); };
  if ($("lpFollow")) $("lpFollow").onclick = () => { if (isF) confirmRoomAction("Unfollow this user?", `Stop following ${m.name}?`, "Unfollow", () => unfollowUser(m.uid)); else followUser({ uid: m.uid, name: m.name, img: m.img }); closeRoomPopovers(); };
  if ($("lpReconnect")) $("lpReconnect").onclick = () => { reconnectPeer(m.socketId); roomToast(`Reconnecting to ${m.name}…`); };
  if ($("lpMute")) $("lpMute").onclick = () => { moderate("mute", { targetSocketId: m.socketId, targetUid: m.uid }); closeRoomPopovers(); };
  if ($("lpKick")) $("lpKick").onclick = () => confirmRoomAction("Kick from this session?", `Kick ${m.name}?`, "Kick", () => moderate("kick", { targetSocketId: m.socketId, targetUid: m.uid }));
  $("lpClear").onclick = () => { if (pmSessions[m.socketId]) { pmSessions[m.socketId].msgs = []; renderRoomChat(); } };
  if ($("lpSetGuest")) $("lpSetGuest").onclick = () => { moderate("role", { targetUid: m.uid, role: "Guest" }); closeRoomPopovers(); };
  if ($("lpSetCo")) $("lpSetCo").onclick = () => { moderate("role", { targetUid: m.uid, role: "Co-Owner" }); closeRoomPopovers(); };
  if ($("lpTransfer")) $("lpTransfer").onclick = () => confirmRoomAction("Transfer group?", `Make ${m.name} Owner?`, "Transfer", () => moderate("transfer", { targetUid: m.uid }));
  if ($("lpVolume")) $("lpVolume").oninput = (ev) => setPeerVolume(m.socketId, Number(ev.target.value) / 100);
}
function moderate(action, extra = {}) { socket?.emit("moderate-room", { roomId: currentRoomId, action, ...extra }); }
function confirmRoomAction(title, body, label, cb) { if (!$("roomConfirmModal")) return; closeRoomPopovers(); $("roomConfirmTitle").textContent = title; $("roomConfirmBody").textContent = body; $("roomConfirmOkBtn").textContent = label || "Confirm"; roomConfirmCb = cb; $("roomConfirmModal").classList.add("show"); }

async function loadIceServers() { try { const cfg = await (await fetch("/api/config")).json(); if (cfg?.turn?.urls?.length) iceServers = [{ urls: "stun:stun.l.google.com:19302" }, { urls: cfg.turn.urls, username: cfg.turn.username, credential: cfg.turn.credential }]; } catch (e) {} }
function ensurePeer(id) { return peers[id] || createPeerConnection(id); }
function attachLocalTracks(p) {
  const aTrack = localStream?.getAudioTracks()[0]; if (aTrack && p.audioTx) p.audioTx.sender.replaceTrack(aTrack).catch(() => {});
  const vTrack = isScreenSharing && screenStream ? screenStream.getVideoTracks()[0] : (isCamOn && localVideoStream ? localVideoStream.getVideoTracks()[0] : null);
  if (vTrack && p.videoTx) p.videoTx.sender.replaceTrack(vTrack).catch(() => {});
}
function createPeerConnection(id, opts = {}) {
  const existing = peers[id]; if (existing) { try { existing.pc.close(); } catch (e) {} delete peers[id]; }
  const pc = new RTCPeerConnection({ iceServers, ...(ipShieldEnabled && iceServers.length > 1 ? { iceTransportPolicy: "relay" } : {}) });
  const p = peers[id] = { id, pc, polite: (socket?.id || "") < id, makingOffer: false, ignoreOffer: false, skipNextNegotiation: false, volume: 1, level: 0, audio: null, audioTx: null, videoTx: null, screenAudioTx: null };
  pc.onicecandidate = e => { if (e.candidate) socket?.emit("webrtc-ice-candidate", { targetId: id, candidate: e.candidate }); };
  pc.onnegotiationneeded = async () => { if (p.skipNextNegotiation) { p.skipNextNegotiation = false; return; } if (p.makingOffer || pc.signalingState !== "stable") return; try { p.makingOffer = true; const o = await pc.createOffer(); await pc.setLocalDescription(o); tuneSenders(pc); socket?.emit("webrtc-offer", { targetId: id, offer: pc.localDescription }); } catch (e) {} finally { p.makingOffer = false; } };
  pc.ontrack = e => { if (e.track.kind === "audio") attachRemoteAudio(id, e.streams[0], e.track); else { remoteVideoStreams[id] = e.streams[0] || new MediaStream([e.track]); e.track.onunmute = () => onRemoteVideo(id); } };
  pc.onconnectionstatechange = () => { if (pc.connectionState === "failed") setTimeout(() => { if (peers[id] && peers[id].pc === pc && pc.connectionState === "failed") reconnectPeer(id); }, 1500); updateSignal(); };
  if (!opts.answerer) { p.audioTx = pc.addTransceiver("audio", { direction: "sendrecv" }); p.videoTx = pc.addTransceiver("video", { direction: "sendrecv" }); attachLocalTracks(p); }
  updateSignal(); return p;
}
function bindAnswererTransceivers(p) { const txs = p.pc.getTransceivers(); p.audioTx = txs.find(t => t.receiver.track.kind === "audio") || null; p.videoTx = txs.find(t => t.receiver.track.kind === "video") || null; attachLocalTracks(p); }
function reconnectPeer(id) { if (peers[id]) createPeerConnection(id); }
function closePeer(id) { const p = peers[id]; if (!p) return; try { p.audio?.src.disconnect(); } catch (e) {} try { p.audioEl?.remove(); } catch (e) {} try { p.pc.close(); } catch (e) {} delete peers[id]; delete remoteVideoStreams[id]; updateSignal(); }
function teardownPeerConnections() { Object.keys(peers).forEach(closePeer); }
function attachRemoteAudio(id, stream, track) {
  ensureAudio(); const p = peers[id]; if (!p || !audioCtx) return; if (!stream) { if (!track) return; stream = new MediaStream([track]); }
  try { let el = p.audioEl; if (!el) { el = document.createElement("audio"); el.id = `audio-${id}`; el.autoplay = true; el.muted = true; el.style.display = "none"; document.body.appendChild(el); p.audioEl = el; } if (el.srcObject !== stream) el.srcObject = stream; el.play().catch(() => {}); } catch (e) {}
  try { p.audio?.src.disconnect(); } catch (e) {}
  const src = audioCtx.createMediaStreamSource(stream), gain = audioCtx.createGain(), an = audioCtx.createAnalyser();
  an.fftSize = 256; an.smoothingTimeConstant = 0.5; src.connect(gain); gain.connect(an); an.connect(masterGain);
  const m = memberBySocketId(id); gain.gain.value = (m && isBlocked(m.uid)) ? 0 : p.volume;
  p.audio = { src, gain, an, data: new Uint8Array(an.frequencyBinCount) }; startLevelLoop();
}
function setPeerVolume(id, v) { const p = peers[id]; if (!p) return; p.volume = Math.max(0, Math.min(2, v)); if (p.audio) p.audio.gain.gain.value = p.volume; }
function hasRemoteVideo(id) { const s = remoteVideoStreams[id]; return Boolean(s && s.getVideoTracks().some(t => !t.muted && t.readyState === "live")); }
function onRemoteVideo(id) { const m = memberBySocketId(id); if (m && activeSpotlightKey === m.socketId && !(m.uid && isBlocked(m.uid)) && hasRemoteVideo(id)) showVideoInSpotlight(remoteVideoStreams[id], m.name, false); }
function updateSignal() { const el = $("signalInd"); if (!el) return; const list = Object.values(peers), ok = list.filter(p => p.pc.connectionState === "connected").length; let s = 3; if (!socket?.connected) s = 0; else if (list.length && ok === 0) s = 1; else if (list.length && ok < list.length) s = 2; el.className = "signal-ind s" + s; }
function startLevelLoop() { if (levelRaf) return; const tick = () => { levelRaf = requestAnimationFrame(tick); updateLevels(); }; tick(); }
function updateLevels() {
  if (!currentRoomId) return;
  if (localAnalyser && localAnalyserData && isMicOn) { localAnalyser.getByteFrequencyData(localAnalyserData); drawBars($("my-strip-tile"), localAnalyserData); } else drawBars($("my-strip-tile"), null);
  for (const id in peers) { const p = peers[id]; if (!p.audio) continue; p.audio.an.getByteFrequencyData(p.audio.data); drawBars(tileEls[id], p.audio.data, p); }
}
function drawBars(tile, data, p) {
  if (!tile) return; const bars = tile._bars || (tile._bars = Array.from(tile.querySelectorAll(".tile-bars i")));
  if (!data) { bars.forEach(b => { b.style.height = "3px"; }); tile.classList.remove("speaking"); if (tile._speakUntil) tile._speakUntil = 0; return; }
  let sum = 0, n = 0, peak = 0; const per = Math.max(1, Math.floor((data.length * 0.65) / bars.length));
  bars.forEach((b, i) => { let m = 0; for (let j = i * per; j < (i + 1) * per && j < data.length; j++) m = Math.max(m, data[j]); sum += m; n++; peak = Math.max(peak, m); b.style.height = (3 + Math.min(15, Math.round((m / 255) * 22))) + "px"; });
  const level = n ? sum / n : 0, now = performance.now(); if (level > 12 || peak > 45) tile._speakUntil = now + 350;
  tile.classList.toggle("speaking", tile._speakUntil > now); if (p) p.level = level;
}
function renderRoomStage(members, force) {
  const strip = $("stageMembers"); if (!strip) return; const room = currentRoom();
  const list = members?.length ? members : [{ socketId: socket?.id || "me", uid: currentUser.uid, name: currentUser.name, initials: currentUser.initials, img: currentUser.img, role: myRoleInRoom(room) }];
  const key = list.map(m => [m.socketId, m.name, m.role, m.status, m.hand, m.uid, m.micOn, m.muted].join("|")).join("~");
  if (!force && key === lastStageKey && strip.children.length) { updateStageLayout(); return; }
  lastStageKey = key; strip.innerHTML = ""; tileEls = {};
  list.forEach((m, i) => {
    const isMe = isMeMember(m), color = avatarColors[i % 6], blocked = Boolean(m.uid) && isBlocked(m.uid), micOn = isMe ? isMicOn : Boolean(m.micOn), role = m.role || "Guest";
    const tile = document.createElement("div"); tile.className = "strip-tile"; tile.dataset.sid = m.socketId; if (isMe) tile.id = "my-strip-tile";
    tile.innerHTML = `<img src="${escapeHtml(m.img || FALLBACK_IMG)}" alt="" onerror="this.style.display='none';this.nextElementSibling.style.display='flex';"/><div class="strip-fallback" style="display:none;background:${color}">${escapeHtml(m.initials || "U")}</div>${m.status ? `<span class="strip-status">${escapeHtml(m.status)}</span>` : ""}${m.hand ? `<span class="strip-hand">✋</span>` : ""}${(isMe ? myYtVideo : m.ytVideo) ? `<span class="yt-live-badge">YT</span>` : ""}<span class="strip-role ${role === "Co-Owner" ? "co" : ""}" ${role === "Guest" ? 'style="display:none"' : ""}>${escapeHtml(role)}</span>${blocked ? `<span class="strip-blocked">Blocked</span>` : ""}<button type="button" class="strip-gear ${list.length === 1 ? "always" : ""}">⚙</button><span class="strip-muted" style="${micOn ? "display:none" : ""}">🔇</span><span class="strip-name">${escapeHtml(m.name)}${isMe ? " (You)" : ""}</span><div class="tile-bars"><i></i><i></i><i></i><i></i><i></i></div>`;
    tile.querySelector(".strip-gear").onclick = (ev) => { ev.stopPropagation(); openLearnerPopover(ev, m, tile); };
    tile.onclick = () => { if (isMe) openStatusPopover(tile); else spotlightMember(m, color, tile); };
    strip.appendChild(tile); tileEls[m.socketId] = tile;
  });
  const more = document.createElement("button"); more.type = "button"; more.className = "stage-more-btn"; more.textContent = "☰"; more.onclick = () => openLayoutModal(); strip.appendChild(more);
  updateStageLayout(); updateSignal();
}
function updateStageLayout() {
  const wrap = $("stageWrap"); if (!wrap) return;
  const pos = roomSettings.layoutPos === "auto" ? (window.innerWidth < 1100 ? "left" : "bottom") : roomSettings.layoutPos;
  const arr = roomSettings.layoutArr === "auto" ? (Object.keys(tileEls).length > 6 ? "multi" : "single") : roomSettings.layoutArr;
  wrap.className = `stage-wrap pos-${pos} arr-${arr}`; $("roomMainArea")?.classList.toggle("has-left-stage", pos === "left");
}
function openLayoutModal() { document.querySelectorAll('input[name="layoutPos"]').forEach(r => { r.checked = r.value === roomSettings.layoutPos; }); document.querySelectorAll('input[name="layoutArr"]').forEach(r => { r.checked = r.value === roomSettings.layoutArr; }); closeRoomPopovers(); $("layoutModal")?.classList.add("show"); }
function closeLayoutModal() { $("layoutModal")?.classList.remove("show"); }
function applyLayout() { roomSettings.layoutPos = document.querySelector('input[name="layoutPos"]:checked')?.value || "bottom"; roomSettings.layoutArr = document.querySelector('input[name="layoutArr"]:checked')?.value || "single"; saveRoomSettings(); updateStageLayout(); closeLayoutModal(); roomToast("Layout applied"); }
function openPmSession(peer, kind = "pm") {
  if (!peer || (kind === "pm" && peer.socketId && peer.socketId === socket?.id) || (peer.uid && peer.uid === currentUser.uid)) return;
  if (kind === "pm") { if (!pmSessions[peer.socketId]) pmSessions[peer.socketId] = { peer, msgs: [], unread: 0 }; pmSessions[peer.socketId].unread = 0; peer = pmSessions[peer.socketId].peer; } else lastReadDmAt = Date.now();
  privateSession = { kind, peer }; switchRoomSidebar("chat"); renderPmBar(); renderRoomChat(); renderRoomSocial();
}
function closePmSession() { privateSession = null; renderPmBar(); renderRoomChat(); renderRoomSocial(); }
function renderPmBar() { const bar = $("pmBar"), input = $("chatInput"); if (!bar) return; if (!privateSession) { bar.style.display = "none"; input?.classList.remove("pm-mode"); if (input) input.placeholder = "Type a message..."; return; } bar.style.display = "flex"; $("pmBarAvatar").src = privateSession.peer.img || FALLBACK_IMG; $("pmBarName").textContent = "@" + privateSession.peer.name; input?.classList.add("pm-mode"); if (input) input.placeholder = `Private message to ${privateSession.peer.name}…`; }
function pushRoomMsg(msg) { if (!msg.at) msg.at = Date.now(); roomChatMsgs.push(msg); if (roomChatMsgs.length > 300) roomChatMsgs.shift(); onNewChat("room"); }
function onNewChat(scope) { const chatVisible = Boolean(currentRoomId) && $("roomChatPane")?.style.display !== "none"; const active = privateSession ? (privateSession.kind === "pm" ? privateSession.peer.socketId : "dm:" + privateSession.peer.uid) : "room"; if (chatVisible && active === scope) { renderRoomChat(); return; } if (scope === "room") chatUnread++; else if (privateSession?.kind === "pm" && scope !== privateSession.peer.socketId && pmSessions[scope]) pmSessions[scope].unread++; updateUnreadBadges(); renderRoomChat(); }
function updateUnreadBadges() { const b = $("chatUnreadBadge"); if (b) { b.textContent = chatUnread > 99 ? "99+" : chatUnread; b.style.display = chatUnread ? "" : "none"; } const total = Object.values(pmSessions).reduce((a, s) => a + (s.unread || 0), 0); const p = $("pmUnreadBadge"); if (p) { p.textContent = total > 99 ? "99+" : total; p.style.display = total ? "" : "none"; } }
function fmtTime(ms) { return ms ? new Date(ms).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }) : ""; }
function linkify(s) { return s.replace(/(https?:\/\/[^\s<]+)/g, '<a href="$1" target="_blank" rel="noopener" style="color:#7dd3fc">$1</a>'); }
function userMsgHtml(m, mine, showReport) { const role = m.role || "Guest"; return `<div class="rc-msg user ${mine ? "me" : ""}"><img class="rc-avatar" src="${escapeHtml(m.img || FALLBACK_IMG)}" onerror="this.src='${FALLBACK_IMG}'" alt=""/><div class="rc-body"><div class="rc-head"><span class="rc-name">${escapeHtml(m.name || m.user || "")}${mine ? " (You)" : ""}</span><span class="rc-role ${role === "Owner" ? "owner" : role === "Guest" ? "guest" : ""}">${escapeHtml(role)}</span></div>${m.text ? `<div class="rc-text">${linkify(escapeHtml(m.text))}</div>` : ""}${m.image ? `<img class="rc-img" src="${m.image}" alt=""/>` : ""}</div><div class="rc-side">${showReport && !mine && m.uid ? `<button type="button" class="rc-report" data-report-uid="${escapeHtml(m.uid)}" data-report-name="${escapeHtml(m.name)}">⚑ Report</button>` : ""}<span class="rc-time">${fmtTime(m.at)}</span></div></div>`; }
function roomMsgHtml(m) {
  const time = fmtTime(m.at);
  if (m.type === "system") return `<div class="rc-msg sys ${m.kind === "leave" ? "leave" : ""}"><span class="rc-text">[${time}] ${escapeHtml(m.name)} ${m.kind === "leave" ? "left." : "joined."}</span><span class="rc-ico ${m.kind === "leave" ? "leave" : "join"}">${m.kind === "leave" ? "→" : "↳"}</span>${m.img ? `<img class="rc-mini" src="${escapeHtml(m.img)}" onerror="this.src='${FALLBACK_IMG}'" alt=""/>` : ""}</div>`;
  if (m.type === "mod" || m.type === "notice") return `<div class="rc-msg ${m.type}"><span class="rc-text">${escapeHtml(m.text)}</span>${m.at ? `<span class="rc-time">${time}</span>` : ""}</div>`;
  return userMsgHtml(m, m.socketId === socket?.id || (m.uid && m.uid === currentUser.uid), true);
}
function dmBubbleHtml(m) { const ms = m.createdAt?.toMillis ? m.createdAt.toMillis() : (typeof m.createdAt === "number" ? m.createdAt : 0); return `<div class="dm-bubble ${m.uid === currentUser.uid ? "outgoing" : "incoming"}"><span class="rc-name">${escapeHtml(m.user || m.name || "")}</span><span>${linkify(escapeHtml(m.text || ""))}</span><span class="dm-meta">${fmtTime(ms)}</span></div>`; }
function renderRoomChat() {
  const box = $("chatMessages"); if (!box) return; const nearBottom = box.scrollHeight - box.scrollTop - box.clientHeight < 80;
  let html = privateSession ? (privateSession.kind === "pm" ? (pmSessions[privateSession.peer.socketId]?.msgs || []).map(m => m.type === "sys" ? `<div class="rc-msg pm-sys">${escapeHtml(m.text)}</div>` : userMsgHtml(m, m.socketId === socket?.id, false)).join("") : friendsChatMsgs.filter(m => (m.uid === currentUser.uid && m.toUid === privateSession.peer.uid) || (m.uid === privateSession.peer.uid && m.toUid === currentUser.uid)).map(dmBubbleHtml).join("")) || `<div class="rc-msg pm-sys">Private chat with ${escapeHtml(privateSession.peer.name)}.</div>` : roomChatMsgs.filter(m => (m.at || 0) >= roomChatClearedAt && !(m.uid && isBlocked(m.uid))).map(roomMsgHtml).join("") || `<div class="rc-msg pm-sys">No messages yet.</div>`;
  box.innerHTML = html; if (nearBottom || privateSession) box.scrollTop = box.scrollHeight;
  box.querySelectorAll(".rc-img").forEach(img => { img.onclick = () => { const v = document.createElement("div"); v.className = "chat-img-viewer"; v.innerHTML = `<img src="${img.src}" alt=""/>`; v.onclick = () => v.remove(); document.body.appendChild(v); }; });
  box.querySelectorAll("[data-report-uid]").forEach(b => { b.onclick = () => { socket?.emit("report", { roomId: currentRoomId, targetUid: b.dataset.reportUid, targetName: b.dataset.reportName, text: "Reported from room chat" }); roomToast("Reported."); }; });
}
async function sendChat() {
  const input = $("chatInput"), t = (input?.value || "").trim(); if ((!t && !chatAttach) || !currentRoomId) return;
  if (privateSession) { if (privateSession.kind === "pm") socket?.emit("pm", { roomId: currentRoomId, targetSocketId: privateSession.peer.socketId, text: t, image: chatAttach }); else if (currentUser.uid && db) await db.collection("friendsChat").add({ uid: currentUser.uid, toUid: privateSession.peer.uid, user: currentUser.name, text: t, createdAt: firebase.firestore.FieldValue.serverTimestamp() }); }
  else socket?.emit("chat-message", { roomId: currentRoomId, user: currentUser.name, text: t, image: chatAttach });
  if (input) input.value = ""; chatAttach = null; renderAttachPreview(); input?.focus();
}
function renderAttachPreview() { const el = $("chatAttachPreview"); if (!el) return; if (!chatAttach) { el.style.display = "none"; el.innerHTML = ""; return; } el.style.display = "flex"; el.innerHTML = `<img src="${chatAttach}" alt=""/><span>Image attached</span><button type="button">✕</button>`; el.querySelector("button").onclick = () => { chatAttach = null; renderAttachPreview(); }; }
function resizeImage(file) { return new Promise((resolve) => { const img = new Image(), url = URL.createObjectURL(file); img.onload = () => { const max = 640, k = Math.min(1, max / Math.max(img.width, img.height)), c = document.createElement("canvas"); c.width = Math.round(img.width * k); c.height = Math.round(img.height * k); c.getContext("2d").drawImage(img, 0, 0, c.width, c.height); URL.revokeObjectURL(url); resolve(c.toDataURL("image/jpeg", 0.72)); }; img.onerror = () => { URL.revokeObjectURL(url); resolve(null); }; img.src = url; }); }
function buildEmojiPicker() { const box = $("emojiPicker"); if (!box || box.children.length) return; box.innerHTML = EMOJIS.map(e => `<button type="button" data-emoji="${e}">${e}</button>`).join(""); box.querySelectorAll("button").forEach(b => { b.onclick = () => { const i = $("chatInput"); if (i) { i.value += b.dataset.emoji; i.focus(); } }; }); }
function clearRoomChat() { roomChatClearedAt = Date.now(); roomChatMsgs = []; chatUnread = 0; updateUnreadBadges(); renderRoomChat(); roomToast("Chat cleared"); }
function renderRoomSocial() {
  const el = $("roomSocialList"); if (!el) return; const members = currentRoom()?.members || [];
  let list = roomSocialFilter === "friends" ? getMutualFriends().map(f => ({ ...f, here: Boolean(roomMemberByUid(f.uid)) })) : roomSocialFilter === "following" ? myFollowing.filter(f => !myFollowers.includes(f.uid)).map(f => ({ ...f, here: Boolean(roomMemberByUid(f.uid)) })) : members.map(m => ({ ...m, here: true }));
  if (roomSocialSearch) list = list.filter(u => (u.name || "").toLowerCase().includes(roomSocialSearch));
  el.innerHTML = list.length ? list.map(f => `<div class="social-item"><div class="social-item-left" data-room-pm="1" data-pm-sid="${escapeHtml(f.socketId || "")}" data-pm-uid="${escapeHtml(f.uid || "")}" data-pm-name="${escapeHtml(f.name || "")}" data-pm-img="${escapeHtml(f.img || "")}" data-pm-role="${escapeHtml(f.role || "Guest")}" data-pm-here="${f.here ? "1" : "0"}"><div class="avatar-status-wrap"><img src="${escapeHtml(f.img || FALLBACK_IMG)}" onerror="this.src='${FALLBACK_IMG}'"/></div><div class="social-item-text"><span class="social-item-name">${escapeHtml(f.name || f.uid)}</span></div></div></div>`).join("") : `<div class="chat-msg system">No users found.</div>`;
}
function renderRoomSocialChats() {
  const el = $("roomSocialChats"); if (!el) return;
  const items = Object.values(pmSessions).map(s => ({ kind: "pm", sid: s.peer.socketId, name: s.peer.name, img: s.peer.img, unread: s.unread || 0 }));
  el.innerHTML = items.length ? items.map(it => `<div class="social-item"><div class="social-item-left" data-room-open-chat="1" data-kind="pm" data-sid="${escapeHtml(it.sid)}"><img src="${escapeHtml(it.img || FALLBACK_IMG)}" style="width:34px;height:34px;border-radius:50%;"/><span>${escapeHtml(it.name)}</span></div>${it.unread ? `<span class="blue-unread-dot"></span>` : ""}</div>`).join("") : `<div class="chat-msg system">No private chats yet.</div>`;
}
function renderSettingsPane() {
  if (!$("rsAvatar")) return; $("rsAvatar").src = currentUser.img || FALLBACK_IMG; $("rsName").textContent = currentUser.name; $("rsUserId").textContent = currentUser.uid ? currentUser.uid.slice(0, 12).toUpperCase() : "—";
  $("rsFollowers").textContent = myFollowers.length; $("rsFriends").textContent = getMutualFriends().length; $("rsFollowing").textContent = myFollowing.length;
  const room = currentRoom(), owner = Boolean(room && currentUser.uid && room.ownerUid === currentUser.uid);
  $("rsOwnerControls").style.display = owner ? "" : "none"; $("rsRoomLang").textContent = room?.language || "—"; $("rsRoomLevel").textContent = room?.level || "—"; $("rsRoomCap").textContent = room ? (room.maxUsers || "Unlimited") : "—"; $("rsRoomMembers").textContent = room ? `${room.members.length}` : "—";
  $("myRoleBadge").textContent = myRoleInRoom(room); syncSettingsToggles();
}
function syncSettingsToggles() {
  const map = { setJoinMsg: "chatJoin", setLeaveMsg: "chatLeave", setSystemMsg: "chatSystem", setMyVoice: "myVoice", setPartVoice: "partVoice", setJoinSound: "joinSound", setLeaveSound: "leaveSound", setAec: "aec", setKrisp: "krisp", setAgc: "agc" };
  for (const id in map) { const el = $(id); if (el) el.checked = Boolean(roomSettings[map[id]]); }
  if ($("rsSampleRate")) $("rsSampleRate").value = roomSettings.sampleRate;
  document.querySelectorAll("#rsDeviceTab [data-mm-quality]").forEach(b => b.classList.toggle("active", b.dataset.mmQuality === roomSettings.quality));
  $("magicMicTile")?.classList.toggle("active", roomSettings.krisp); $("ipShieldTile")?.classList.toggle("active", ipShieldEnabled);
}
function switchSettingsTab(tab) { document.querySelectorAll(".rs-tab").forEach(b => b.classList.toggle("active", b.dataset.rsTab === tab)); ["group", "room", "device"].forEach(n => { const el = $("rs" + n[0].toUpperCase() + n.slice(1) + "Tab"); if (el) el.style.display = n === tab ? "flex" : "none"; }); if (tab === "device") enumerateDevices(); }
async function enumerateDevices() { try { if (!navigator.mediaDevices?.enumerateDevices) return; const devs = await navigator.mediaDevices.enumerateDevices(); const fill = (sel, kind, saved, label) => { const el = $(sel); if (!el) return; el.innerHTML = `<option value="">System default</option>` + devs.filter(d => d.kind === kind).map((d, i) => `<option value="${escapeHtml(d.deviceId)}" ${d.deviceId === saved ? "selected" : ""}>${escapeHtml(d.label || `${label} ${i + 1}`)}</option>`).join(""); }; fill("rsMicDevice", "audioinput", roomSettings.micDeviceId, "Microphone"); fill("rsSpkDevice", "audiooutput", roomSettings.spkDeviceId, "Speaker"); } catch (e) {} }
function showAppSubpanel() { $("appsGridMenu").style.display = "none"; $("ytSearchContainer").style.display = "none"; $("appSubpanel").style.display = "flex"; }
function openAppPanel(name, title, html, mount) { appPanelName = name; showAppSubpanel(); $("appSubpanelTitle").textContent = title; $("appSubpanelBody").innerHTML = html; if ($("roomAppsPane").style.display === "none") switchRoomSidebar("apps"); mount?.(); }
function openScreenSharePanel() { openAppPanel("screenshare", "Screen Share", `<button type="button" class="app-btn" id="ssStartBtn">${isScreenSharing ? "Stop Sharing" : "Start Sharing"}</button>`, () => { $("ssStartBtn").onclick = async () => { if (isScreenSharing) { stopScreenShare(); resetSpotlightHint(); } else await startScreenShare({ audio: true, quality: "720", fps: 30 }); }; }); }
function openMagicMicPanel(tab = "krisp") {
  const s = roomSettings;
  openAppPanel("magicmic", "Magic Mic", `<div class="mm-tabs">${[["krisp","Krisp"],["agc","AGC"],["aec","AEC"]].map(([k,n]) => `<button type="button" class="mm-tab ${k===tab?"active":""}" data-mm-tab="${k}">${n}</button>`).join("")}</div><button type="button" class="app-btn" id="mmToggleBtn">Toggle ${tab.toUpperCase()}</button><div class="mm-status" id="mmStatus"></div>`, () => {
    document.querySelectorAll("#appSubpanelBody [data-mm-tab]").forEach(b => { b.onclick = () => openMagicMicPanel(b.dataset.mmTab); });
    $("mmToggleBtn").onclick = () => { if (tab === "krisp") s.krisp = !s.krisp; else if (tab === "agc") s.agc = !s.agc; else s.aec = !s.aec; saveRoomSettings(); applyMicSettings(); syncSettingsToggles(); };
  });
}
function openMagicCamPanel() { openAppPanel("magiccam", "Magic Camera", `<button type="button" class="app-btn" id="mcBeautyBtn">${roomSettings.beauty ? "Turn OFF Beauty AR" : "Turn ON Beauty AR"}</button>`, () => { $("mcBeautyBtn").onclick = () => { if (!roomSettings.beauty && !isVerifiedUser()) { openVerifiedModal(); return; } roomSettings.beauty = !roomSettings.beauty; saveRoomSettings(); applyBeautyFilter(); openMagicCamPanel(); }; }); }
function applyBeautyFilter() { const v = $("spotlightLiveVideo"); if (v) v.style.filter = roomSettings.beauty ? "brightness(1.1) contrast(1.04) saturate(1.18) blur(0.4px)" : magicCamEnabled ? "contrast(1.12) saturate(1.2)" : "none"; }
function openModerationTab(mode) {
  const room = currentRoom(), members = room?.members || [], mod = ["Owner", "Co-Owner"].includes(myRoleInRoom(room));
  const body = mode === "mod" && mod ? members.map(m => `<div class="mod-row"><span>${escapeHtml(m.name)}</span><button type="button" data-mod-kick-sid="${escapeHtml(m.socketId)}" data-mod-kick-name="${escapeHtml(m.name)}">Kick</button></div>`).join("") : `<div class="chat-msg system">${mode} list</div>`;
  openAppPanel("mod-" + mode, mode.toUpperCase(), body, () => { $("appSubpanelBody").querySelectorAll("[data-mod-kick-sid]").forEach(b => { b.onclick = () => moderate("kick", { targetSocketId: b.dataset.modKickSid }); }); });
}
function bindRoomSockets() {
  if (!socket) return;
  socket.on("member-joined", ({ socketId, member }) => { if (!currentRoomId || (member?.uid && isBlocked(member.uid))) return; if (roomSettings.chatJoin) pushRoomMsg({ type: "system", kind: "join", name: member.name, img: member.img, uid: member.uid }); playRoomSound("join"); const r = currentRoom(); if (r && !r.members.some(m => m.socketId === socketId)) { r.members.push(member); renderRoomStage(r.members, true); renderRoomSocial(); renderSettingsPane(); } });
  socket.on("member-left", ({ socketId, name, img, uid }) => { if (!currentRoomId) return; if (roomSettings.chatLeave) pushRoomMsg({ type: "system", kind: "leave", name, img, uid }); playRoomSound("leave"); closePeer(socketId); const r = currentRoom(); if (r) { r.members = r.members.filter(m => m.socketId !== socketId); renderRoomStage(r.members, true); renderRoomSocial(); renderSettingsPane(); } });
  socket.on("user-joined", (id) => { if (id && currentRoomId) ensurePeer(id); });
  socket.on("user-left", (id) => { if (id) closePeer(id); });
  socket.on("webrtc-offer", async ({ senderId, offer }) => { if (!senderId || !offer) return; const isNew = !peers[senderId], p = isNew ? createPeerConnection(senderId, { answerer: true }) : peers[senderId]; try { const collision = p.makingOffer || p.pc.signalingState !== "stable"; p.ignoreOffer = !p.polite && collision; if (p.ignoreOffer) return; await p.pc.setRemoteDescription(offer); p.skipNextNegotiation = true; p.pc.getTransceivers().forEach(t => { if (t.direction === "recvonly") { try { t.direction = "sendrecv"; } catch (e) {} } }); if (isNew) bindAnswererTransceivers(p); const a = await p.pc.createAnswer(); await p.pc.setLocalDescription(a); tuneSenders(p.pc); socket.emit("webrtc-answer", { targetId: senderId, answer: p.pc.localDescription }); } catch (e) {} });
  socket.on("webrtc-answer", async ({ senderId, answer }) => { const p = peers[senderId]; if (!p || !answer) return; try { await p.pc.setRemoteDescription(answer); tuneSenders(p.pc); } catch (e) {} });
  socket.on("webrtc-ice-candidate", async ({ senderId, candidate }) => { const p = peers[senderId]; if (!p || !candidate) return; try { await p.pc.addIceCandidate(candidate); } catch (e) {} });
  socket.on("chat-message", (m) => { if (!currentRoomId || !m || String(m.roomId) !== String(currentRoomId) || (m.uid && isBlocked(m.uid))) return; pushRoomMsg({ ...m, type: "user" }); });
  socket.on("pm", ({ from, msg }) => { if (!from || !msg || (from.uid && isBlocked(from.uid))) return; const s = pmSessions[from.socketId] || (pmSessions[from.socketId] = { peer: from, msgs: [], unread: 0 }); s.msgs.push(msg); if (!(privateSession?.kind === "pm" && privateSession.peer.socketId === from.socketId)) s.unread = (s.unread || 0) + 1; onNewChat(from.socketId); renderRoomSocialChats(); });
  socket.on("pm-sent", ({ targetSocketId, msg }) => { const s = pmSessions[targetSocketId]; if (!s) return; s.msgs.push(msg); onNewChat(targetSocketId); renderRoomSocialChats(); });
  socket.on("typing", ({ socketId }) => { const m = memberBySocketId(socketId); if (!m || privateSession) return; const el = $("chatTyping"); if (el) { el.textContent = `${m.name} is typing…`; clearTimeout(chatTypingTimer); chatTypingTimer = setTimeout(() => { el.textContent = ""; }, 2200); } });
  socket.on("reaction", ({ socketId, emoji }) => showReaction(socketId, emoji));
  socket.on("force-muted", ({ by }) => { if (isMicOn) { isMicOn = false; syncMicUi(); emitMicState(); } roomToast(`Muted by ${by || "moderator"}`); });
  socket.on("room-notice", ({ text, kind }) => { if (text) pushRoomMsg({ type: kind === "mod" ? "mod" : "notice", text }); });
  socket.on("room-join-denied", ({ reason }) => { alert(reason || "Cannot join room."); leaveRoomCompletely(); });
  socket.on("kicked-from-room", ({ by }) => { alert(`Kicked by ${by || "moderator"}.`); leaveRoomCompletely(); });
  socket.on("room-moderated", ({ targetUid, role }) => { if (targetUid === currentUser.uid) { $("myRoleBadge").textContent = role; renderSettingsPane(); } });
  socket.on("rooms-updated", (sr) => { if (!sr?.length) return; rooms = sr; buildLanguageUI(); renderRooms(); renderSocialList(); const a = currentRoom(); if (a) { renderRoomStage(a.members); $("myRoleBadge").textContent = myRoleInRoom(a); renderSettingsPane(); } updateSignal(); });
}
function bindRoomUi() {
  $("chatForm")?.addEventListener("submit", e => { e.preventDefault(); sendChat(); });
  $("chatInput")?.addEventListener("input", () => { if (privateSession || !currentRoomId) return; const now = Date.now(); if (now - lastTypingSent > 1500) { lastTypingSent = now; socket?.emit("typing", { roomId: currentRoomId }); } });
  $("emojiBtn")?.addEventListener("click", e => { e.stopPropagation(); buildEmojiPicker(); const p = $("emojiPicker"); p.style.display = p.style.display === "none" ? "grid" : "none"; });
  $("attachBtn")?.addEventListener("click", () => $("chatFileInput")?.click());
  $("chatFileInput")?.addEventListener("change", async e => { const f = e.target.files?.[0]; if (!f) return; const d = await resizeImage(f); if (d) { chatAttach = d; renderAttachPreview(); } e.target.value = ""; });
  $("clearChatBtn")?.addEventListener("click", clearRoomChat);
  $("pmBarCloseBtn")?.addEventListener("click", closePmSession);
  document.addEventListener("click", e => { if (!e.target.closest("#learnerPopover") && !e.target.closest(".strip-gear")) $("learnerPopover")?.classList.remove("open"); if (!e.target.closest("#statusPopover") && !e.target.closest("#my-strip-tile")) $("statusPopover")?.classList.remove("open"); if (!e.target.closest("#emojiPicker") && !e.target.closest("#emojiBtn")) { if ($("emojiPicker")) $("emojiPicker").style.display = "none"; } });
  document.querySelectorAll("[data-room-social-tab]").forEach(b => b.addEventListener("click", () => { roomSocialTab = b.dataset.roomSocialTab; document.querySelectorAll("[data-room-social-tab]").forEach(x => x.classList.toggle("active", x === b)); $("roomSocialPeople").style.display = roomSocialTab === "people" ? "flex" : "none"; $("roomSocialChats").style.display = roomSocialTab === "chats" ? "flex" : "none"; renderRoomSocial(); }));
  document.querySelectorAll('input[name="roomSocialFilter"]').forEach(r => r.addEventListener("change", () => { roomSocialFilter = r.value; renderRoomSocial(); }));
  $("roomSocialSearch")?.addEventListener("input", e => { roomSocialSearch = e.target.value.toLowerCase(); renderRoomSocial(); });
  $("roomSocialList")?.addEventListener("click", e => { const row = e.target.closest("[data-room-pm]"); if (!row) return; if (row.dataset.pmHere === "1" && row.dataset.pmSid) openPmSession({ socketId: row.dataset.pmSid, uid: row.dataset.pmUid || null, name: row.dataset.pmName, img: row.dataset.pmImg, role: row.dataset.pmRole }); });
  $("roomSocialChats")?.addEventListener("click", e => { const row = e.target.closest("[data-room-open-chat]"); if (!row) return; const s = pmSessions[row.dataset.sid]; if (s) openPmSession(s.peer); });
  document.querySelectorAll(".rs-tab").forEach(b => b.addEventListener("click", () => switchSettingsTab(b.dataset.rsTab)));
  $("applyLayoutBtn")?.addEventListener("click", applyLayout);
  $("blockCancelBtn")?.addEventListener("click", () => { pendingBlock = null; $("blockConfirmModal").classList.remove("show"); });
  $("blockOkBtn")?.addEventListener("click", () => { if (pendingBlock) setBlocked(pendingBlock.uid, pendingBlock.name, true); pendingBlock = null; $("blockConfirmModal").classList.remove("show"); });
  $("verifiedUpgradeBtn")?.addEventListener("click", () => { closeModalById("verifiedModal"); openPremiumModal(); });
  $("roomConfirmCancelBtn")?.addEventListener("click", () => { roomConfirmCb = null; $("roomConfirmModal").classList.remove("show"); });
  $("roomConfirmOkBtn")?.addEventListener("click", () => { const cb = roomConfirmCb; roomConfirmCb = null; $("roomConfirmModal").classList.remove("show"); cb?.(); });
  window.addEventListener("resize", updateStageLayout);
  syncDeafenUi(); syncSettingsToggles(); renderPmBar();
}
