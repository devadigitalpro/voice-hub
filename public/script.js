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
const SVG_MAIL = `<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>`;
const SVG_UNFOLLOW = `<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2"><path d="M16 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="8.5" cy="7" r="4"/><line x1="18" y1="8" x2="23" y2="13"/><line x1="23" y1="8" x2="18" y2="13"/></svg>`;
const SVG_FOLLOW_HEART = `<svg viewBox="0 0 24 24" width="15" height="15" fill="currentColor" aria-hidden="true"><path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/></svg>`;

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

let socialView = "people", openDmTabs = [], activeDmPeer = null, showingFollowersMode = false, roomShowingFollowersMode = false;
let currentUser = { uid: null, name: "Guest", email: "", initials: "GU", img: "https://i.pravatar.cc/120?img=11" };
let myFollowing = [], myFollowers = [], allUsersCache = [], onlineUsersMap = {}, socialFilter = "all", socialSearch = "", socialChatSearch = "", friendsChatMsgs = [];
let friendsDmReadAt = {}, unsubscribeFriendsChat = null, unsubscribeUsersPresence = null;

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
let roomChatMsgs = [], roomChatClearedAt = 0, pmSessions = {}, chatUnread = 0, roomPmSeenIds = new Set();
let roomSocialFilter = "all", roomSocialSearch = "", roomSocialTab = "people", roomOpenDmTabs = [], activeRoomSocialPeer = null;
let roomDmTabClickTimer = null;
let myHandRaised = false, myStatus = "", isDeafened = false, chatAttach = null, chatTypingTimer = null, lastTypingSent = 0;
let tileEls = {}, levelRaf = 0, roomConfirmCb = null, pendingBlock = null, appPanelName = "", lastStageKey = "", toastTimer = null, openRoomPopId = null;
const FALLBACK_IMG = "https://i.pravatar.cc/120?img=11";
const EMOJIS = ["😍","🤩","🤣","😂","😮","😱","😭","😡","👏","❤️","🎉","👍","🙏","🔥","💪","😊","🤔","😴","🤝","🎤","❌","✅","⭐","🚀"];
const STATUS_LIST = ["", "AFK", "BRB", "Busy", "🎶", ".zZ"];
const SVG_FOLLOW_PLUS = `<svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M19 8v6m3-3h-6"/></svg>`;
const SVG_MIC_LIVE = `<svg viewBox="0 0 24 24" width="21" height="21" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3M9 21h6"/></svg>`;
const SVG_MIC_MUTED = `<svg viewBox="0 0 24 24" width="21" height="21" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3M3 3l18 18"/></svg>`;
const VH_DBLCLICK_DELAY = 350;
const $ = (id) => document.getElementById(id);

const VH_ROOM_HOLD_KEY = "vh_hold_room_id";
let vhExplicitLeave = false;

function saveRoomHold(roomId) {
  if (!roomId) return;
  vhExplicitLeave = false;
  try { sessionStorage.setItem(VH_ROOM_HOLD_KEY, String(roomId)); } catch (e) {}
  const url = new URL(window.location.href);
  url.searchParams.set("room", String(roomId));
  history.replaceState(null, "", url.toString());
}

function clearRoomHold() {
  vhExplicitLeave = true;
  try { sessionStorage.removeItem(VH_ROOM_HOLD_KEY); } catch (e) {}
  const url = new URL(window.location.href);
  url.searchParams.delete("room");
  history.replaceState(null, "", url.toString());
}

function getHeldRoomId() {
  if (vhExplicitLeave) return "";
  const qRoom = new URLSearchParams(window.location.search).get("room");
  if (qRoom) return qRoom;
  try { return sessionStorage.getItem(VH_ROOM_HOLD_KEY) || ""; } catch (e) { return ""; }
}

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

function openLeaveConfirm() { $("leaveConfirmModal")?.classList.add("show"); }
function closeLeaveConfirm() { $("leaveConfirmModal")?.classList.remove("show"); }
function closeMinimizedLeavePopover() {
  const popover = $("vhLeaveConfirmPopover");
  if (popover) popover.style.display = "none";
  $("minimizedRoomLeaveBtn")?.setAttribute("aria-expanded", "false");
}
function openMinimizedLeavePopover(anchor) {
  const popover = $("vhLeaveConfirmPopover");
  if (!popover || !anchor) return;
  popover.style.display = "block";
  anchor.setAttribute("aria-expanded", "true");
  const rect = anchor.getBoundingClientRect();
  const width = popover.offsetWidth;
  const height = popover.offsetHeight;
  const left = Math.max(12, Math.min(window.innerWidth - width - 12, rect.right - width));
  const below = rect.bottom + 8;
  const top = below + height <= window.innerHeight - 12 ? below : Math.max(12, rect.top - height - 8);
  popover.style.left = `${left}px`;
  popover.style.top = `${top}px`;
}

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
  btn.classList.toggle("mic-live", isMicOn); btn.classList.toggle("muted", !isMicOn);
  btn.classList.toggle("is-live", isMicOn); btn.classList.toggle("is-muted", !isMicOn);
  btn.innerHTML = isMicOn ? SVG_MIC_LIVE : SVG_MIC_MUTED;
  btn.setAttribute("aria-label", isMicOn ? "Mute microphone" : "Unmute microphone");
  const chatBtn = $("chatMicBtn");
  if (chatBtn) {
    chatBtn.innerHTML = isMicOn ? SVG_MIC_LIVE : SVG_MIC_MUTED;
    chatBtn.title = isMicOn ? "Mute microphone" : "Unmute microphone";
    chatBtn.setAttribute("aria-label", chatBtn.title);
    chatBtn.classList.toggle("mic-live", isMicOn);
    chatBtn.classList.toggle("muted", !isMicOn);
  }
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
  $("inlinePermAllowBtn").onclick = async () => { hidePermBar(); if (kind === "camera") await toggleCamera(); else await startScreenShare({ audio: true }); };
}
function hidePermBar() { const b = $("inlinePermBar"); if (b) b.style.display = "none"; }
async function toggleCamera() {
  const room = currentRoom();
  if (!isCamOn) {
    if (room && !canUseCam(room)) { alert("Camera is restricted to Owner / Co-Owner."); return; }
    try { localVideoStream = await navigator.mediaDevices.getUserMedia({ video: { width: { ideal: 1280 }, height: { ideal: 720 } } }); } catch (e) { roomToast("Camera blocked."); return; }
    isCamOn = true; $("camBtn")?.classList.add("active"); showVideoInSpotlight(localVideoStream, `${currentUser.name} (Camera)`, true);
    const track = localVideoStream.getVideoTracks()[0]; Object.values(peers).forEach(p => p.videoTx?.sender.replaceTrack(track).catch(() => {})); applyBeautyFilter();
    emitMediaState(); syncVideoCallStopBtn();
  } else { stopCamera(); resetSpotlightHint(); }
}
function stopCamera() { localVideoStream?.getTracks().forEach(t => t.stop()); localVideoStream = null; isCamOn = false; $("camBtn")?.classList.remove("active"); emitMediaState(); syncVideoCallStopBtn(); }
async function startScreenShare(opts = {}) {
  if (isScreenSharing) return true;
  try { screenStream = await navigator.mediaDevices.getDisplayMedia({ video: true, audio: Boolean(opts.audio) }); } catch (e) { roomToast("Screen share cancelled."); return false; }
  isScreenSharing = true; $("shareBtn")?.classList.add("active"); showVideoInSpotlight(screenStream, `${currentUser.name} (Screen)`, true);
  const vTrack = screenStream.getVideoTracks()[0]; Object.values(peers).forEach(p => p.videoTx?.sender.replaceTrack(vTrack).catch(() => {}));
  emitMediaState(); syncVideoCallStopBtn();
  vTrack.onended = () => { stopScreenShare(); resetSpotlightHint(); }; return true;
}
function stopScreenShare() { screenStream?.getTracks().forEach(t => t.stop()); screenStream = null; isScreenSharing = false; $("shareBtn")?.classList.remove("active"); emitMediaState(); syncVideoCallStopBtn(); }
function syncVideoCallStopBtn() {
  const btn = $("stopVideoCallBtn");
  const camBtn = $("camBtn"), shareBtn = $("shareBtn");
  camBtn?.classList.toggle("is-live", isCamOn);
  shareBtn?.classList.toggle("is-live", isScreenSharing);
  camBtn?.setAttribute("aria-pressed", String(isCamOn));
  camBtn?.setAttribute("aria-label", isCamOn ? "Camera on" : "Camera off");
  shareBtn?.setAttribute("aria-pressed", String(isScreenSharing));
  shareBtn?.setAttribute("aria-label", isScreenSharing ? "Screen sharing on" : "Screen sharing off");
  if (btn) {
    const show = isScreenSharing || isCamOn;
    btn.style.display = show ? "inline-flex" : "none";
    btn.title = isScreenSharing ? (isCamOn ? "Stop Screen Share and Camera" : "Stop Screen Share") : "Stop Camera";
    btn.setAttribute("aria-label", btn.title);
  }
}
function stopMediaFromControl() {
  if (!isScreenSharing && !isCamOn) return;
  if (isScreenSharing) stopScreenShare();
  if (isCamOn) stopCamera();
  resetSpotlightHint();
  renderRoomStage(currentRoom()?.members, true);
  syncVideoCallStopBtn();
}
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
  const stats = getUserSocialStats(m);
  pop.innerHTML = `<div class="rip-header"><img src="${escapeHtml(m.img)}" class="rip-avatar" onerror="this.src='${FALLBACK_IMG}'"/><div><strong>${escapeHtml(m.name)}</strong><div style="font-size:11px;color:#7dd3fc;">ID: ${escapeHtml((m.uid || "GUEST").slice(0, 10))}</div><div class="profile-social-stats">Followers: ${stats.followers} · Friends: ${stats.friends} · Following: ${stats.following}</div></div></div><div class="pop-actions-row"><button type="button" class="btn-report-sm" id="popReportBtn">Report</button><button type="button" class="btn-follow-green" id="popFBtn">${isF ? "Following" : `${SVG_FOLLOW_HEART} Follow`}</button></div>`;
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

function showUnfollowConfirm(uid, name) { pendingUnfollowUid = uid; $("unfollowConfirmText").textContent = `Unfollow ${name || "this user"}?`; $("unfollowConfirmBar").style.display = "flex"; renderSocialList(); }
function hideUnfollowConfirm() { pendingUnfollowUid = null; $("unfollowConfirmBar").style.display = "none"; renderSocialList(); }
function isUserOnline(uid) { const t = onlineUsersMap[uid]; return typeof t === "number" && (Date.now() - t) < 120000; }
function getMutualFriends() { return myFollowing.filter(f => myFollowers.includes(f.uid)); }
function getUserSocialStats(user) {
  const cached = allUsersCache.find(u => String(u.uid) === String(user?.uid)) || user || {};
  const followers = Number.isFinite(cached.followersCount) ? cached.followersCount : (Array.isArray(cached.followers) ? cached.followers.length : "—");
  const following = Number.isFinite(cached.followingCount) ? cached.followingCount : (Array.isArray(cached.following) ? cached.following.length : "—");
  const friends = Number.isFinite(cached.friendsCount)
    ? cached.friendsCount
    : Array.isArray(cached.followers) && Array.isArray(cached.following)
      ? cached.followers.map(x => String(x?.uid || x)).filter(uid => cached.following.some(y => String(y?.uid || y) === uid)).length
      : "—";
  return { followers, friends, following };
}
function updateProfileStats() { $("pdFollowers").textContent = myFollowers.length; $("pdFriends").textContent = getMutualFriends().length; $("pdFollowing").textContent = myFollowing.length; }
function toggleFollowersMode() { showingFollowersMode = !showingFollowersMode; document.querySelector(".btn-followers-pill")?.classList.toggle("active", showingFollowersMode); renderSocialList(); }
function toggleRoomFollowersMode() {
  roomShowingFollowersMode = !roomShowingFollowersMode;
  $("roomFollowersBtn")?.classList.toggle("active", roomShowingFollowersMode);
  renderRoomSocial();
}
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
function dmMessageTime(m) { return m.createdAt?.toMillis ? m.createdAt.toMillis() : (typeof m.createdAt === "number" ? m.createdAt : 0); }
function isFriendDmOpen(uid) { return (socialView === "dm" && String(activeDmPeer?.uid || "") === String(uid)) || (activeRoomSocialPeer?.kind === "dm" && roomSocialTab === "dm" && String(activeRoomSocialPeer.peer?.uid || "") === String(uid)); }
function markFriendDmRead(uid) { if (uid) friendsDmReadAt[String(uid)] = Date.now(); }
function hasUnreadFriendDm(uid) {
  const peerUid = String(uid || "");
  if (!peerUid || !currentUser.uid || isFriendDmOpen(peerUid)) return false;
  const readAt = friendsDmReadAt[peerUid] || 0;
  return friendsChatMsgs.some(m => String(m.uid || "") === peerUid && m.uid !== currentUser.uid && (!m.toUid || m.toUid === currentUser.uid) && dmMessageTime(m) > readAt);
}
function updateSocialUnreadDot() {
  if (!currentUser.uid) { $("socialUnreadDot").style.display = "none"; return; }
  const unread = friendsChatMsgs.some(m => m.uid !== currentUser.uid && (!m.toUid || m.toUid === currentUser.uid) && hasUnreadFriendDm(m.uid));
  $("socialUnreadDot").style.display = unread ? "block" : "none";
}
function markAllDmsRead() {
  friendsChatMsgs.forEach(m => { if (m.uid !== currentUser.uid && (!m.toUid || m.toUid === currentUser.uid)) markFriendDmRead(m.uid); });
  updateSocialUnreadDot(); renderSocialChatList(); renderSocialList(); renderRoomSocial(); renderOpenDmTabs();
}
function renderOpenDmTabs() {
  const wrap = $("socialOpenAvatars"); if (!wrap) return;
  const signature = JSON.stringify(openDmTabs.map(p => String(p.uid)));
  if (wrap.dataset.tabSignature === signature && wrap.children.length === openDmTabs.length) {
    Array.from(wrap.children).forEach((tab, i) => {
      const peer = openDmTabs[i];
      tab.classList.toggle("active", socialView === "dm" && activeDmPeer?.uid === peer.uid);
      tab.title = `${peer.name} (Double-click to close)`;
      const img = tab.querySelector("img");
      if (img) img.src = peer.img || FALLBACK_IMG;
    });
    return;
  }
  wrap.dataset.tabSignature = signature;
  wrap.innerHTML = openDmTabs.map(p => `<button type="button" class="social-open-tab ${socialView === "dm" && activeDmPeer?.uid === p.uid ? "active" : ""}" data-open-tab-uid="${escapeHtml(p.uid)}" title="${escapeHtml(p.name)} (Double-click to close)"><img src="${escapeHtml(p.img || FALLBACK_IMG)}" onerror="this.src='${FALLBACK_IMG}'"/></button>`).join("");
}
function isMutualFriend(uid) { return Boolean(uid && getMutualFriends().some(f => String(f.uid) === String(uid))); }
function bindDmDoubleClickClose() {
  const lobbyStrip = $("socialOpenAvatars");
  if (lobbyStrip && !lobbyStrip.dataset.dblBound) {
    lobbyStrip.dataset.dblBound = "1";
    lobbyStrip.addEventListener("dblclick", e => {
      const tab = e.target.closest("[data-open-tab-uid]");
      if (tab) closeDmTab(tab.dataset.openTabUid);
    });
  }

  const roomStrip = $("roomSocialOpenAvatars");
  if (roomStrip && !roomStrip.dataset.dblBound) {
    roomStrip.dataset.dblBound = "1";
    roomStrip.addEventListener("dblclick", e => {
      clearTimeout(roomDmTabClickTimer);
      roomDmTabClickTimer = null;
      const tab = e.target.closest("[data-rs-open-sid], [data-rs-open-uid]");
      if (!tab) return;
      const uid = tab.dataset.rsOpenUid;
      const sid = tab.dataset.rsOpenSid;
      const wasActive = uid
        ? activeRoomSocialPeer?.kind === "dm" && String(activeRoomSocialPeer.peer.uid) === String(uid)
        : activeRoomSocialPeer?.kind === "pm" && activeRoomSocialPeer.peer.socketId === sid;
      roomOpenDmTabs = roomOpenDmTabs.filter(x => uid
        ? !(x.kind === "dm" && String(x.uid) === String(uid))
        : x.socketId !== sid);
      if (wasActive) {
        const next = roomOpenDmTabs[roomOpenDmTabs.length - 1];
        if (!next) {
          activeRoomSocialPeer = null;
          setRoomSocialView("chats");
        } else {
          openPmSession(next.kind === "dm" ? next : (pmSessions[next.socketId]?.peer || next), next.kind === "dm" ? "dm" : "pm");
        }
      } else renderRoomOpenAvatars();
    });
  }

  const lobbyList = $("socialListContainer");
  if (lobbyList && !lobbyList.dataset.mutualDblBound) {
    lobbyList.dataset.mutualDblBound = "1";
    lobbyList.addEventListener("dblclick", e => {
      if (e.target.closest("[data-follow-uid], [data-pin-uid], [data-unfollow], [data-preview-room]")) return;
      const row = e.target.closest("[data-open-dm]");
      if (!row || !isMutualFriend(row.dataset.openDm)) return;
      e.preventDefault();
      openFriendDm(row.dataset.openDm, row.dataset.openName, row.dataset.openImg);
    });
  }

}
function filterDmMessagesLast7Days(msgs) {
  const cutoffMs = Date.now() - 7 * 24 * 60 * 60 * 1000;
  return (msgs || []).filter(m => {
    const ms = m.createdAt?.toMillis ? m.createdAt.toMillis() : (typeof m.createdAt === "number" ? m.createdAt : Date.now());
    return ms >= cutoffMs;
  });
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
  activeDmPeer = peer; markFriendDmRead(uid); updateSocialUnreadDot(); renderSocialChatList(); renderRoomSocial(); setSocialView("dm");
}
function closeDmTab(uid) {
  openDmTabs = openDmTabs.filter(x => x.uid !== uid);
  if (activeDmPeer?.uid === uid) {
    activeDmPeer = openDmTabs[openDmTabs.length - 1] || null;
    if (activeDmPeer) markFriendDmRead(activeDmPeer.uid);
    updateSocialUnreadDot();
    setSocialView(activeDmPeer ? "dm" : "chat-list");
  } else renderOpenDmTabs();
}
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
    const isFollowing = myFollowing.some(x => x.uid === f.uid);
    const hasUnread = hasUnreadFriendDm(f.uid);
    return `<div class="social-item ${isTarget ? "unfollow-target" : ""}"><button type="button" class="btn-star-pin ${pinned ? "pinned" : ""}" data-pin-uid="${escapeHtml(f.uid)}">${pinned ? "★" : "☆"}</button><div class="social-item-left" data-open-dm="${escapeHtml(f.uid)}" data-open-name="${escapeHtml(f.name || "")}" data-open-img="${escapeHtml(f.img || "")}"><div class="avatar-status-wrap"><img src="${escapeHtml(f.img || FALLBACK_IMG)}" onerror="this.src='${FALLBACK_IMG}'"/>${isUserOnline(f.uid) ? `<span class="online-dot"></span>` : ""}${hasUnread ? `<span class="dm-unread-dot" aria-label="Unread message"></span>` : ""}</div><div class="social-item-text"><span class="social-item-name">${escapeHtml(f.name || f.uid)}</span>${uRoom ? `<span class="social-item-sub">In: ${escapeHtml(uRoom.topic)}</span>` : ""}</div></div><div class="social-actions vh-social-actions"><button type="button" class="vh-social-mail-btn ${hasUnread ? "has-unread" : ""}" data-social-mail-uid="${escapeHtml(f.uid)}" title="Open Chat" aria-label="Open chat with ${escapeHtml(f.name || "user")}">${SVG_MAIL}</button>${uRoom && !inMyRoom ? `<button type="button" class="vh-social-call-btn" data-preview-room="${escapeHtml(f.uid)}" title="Join Room" aria-label="Preview ${escapeHtml(f.name || "user")}'s room">${SVG_PHONE}</button>` : ""}${showingFollowersMode && !isFollowing ? `<button type="button" class="btn-follow-green" data-follow-uid="${escapeHtml(f.uid)}" data-follow-name="${escapeHtml(f.name || "")}" data-follow-img="${escapeHtml(f.img || "")}" aria-label="Follow ${escapeHtml(f.name || "user")}" title="Follow">${SVG_FOLLOW_HEART}<span>Follow</span></button>` : !showingFollowersMode ? `<button type="button" class="btn-icon-clean unfollow" data-unfollow="${escapeHtml(f.uid)}" data-unfollow-name="${escapeHtml(f.name || "")}" aria-label="Unfollow ${escapeHtml(f.name || "user")}" title="Unfollow">${SVG_UNFOLLOW}</button>` : ""}</div></div>`;
  }).join("") : `<div class="chat-msg system">No users found.</div>`;
}
function renderSocialChatList() {
  const el = $("socialChatListContainer"); if (!el) return;
  let list = sortPinnedFirst(getMutualFriends());
  if (socialChatSearch) list = list.filter(u => (u.name || "").toLowerCase().includes(socialChatSearch));
  el.innerHTML = list.length ? list.map(f => {
    const last = getLastMsgWith(f.uid), ms = last ? dmMessageTime(last) : 0, hasUnread = hasUnreadFriendDm(f.uid);
    const openData = `data-open-dm="${escapeHtml(f.uid)}" data-open-name="${escapeHtml(f.name || "")}" data-open-img="${escapeHtml(f.img || "")}"`;
    return `<div class="social-item"><div class="social-item-left" ${openData}><div class="avatar-status-wrap"><img src="${escapeHtml(f.img || FALLBACK_IMG)}" onerror="this.src='${FALLBACK_IMG}'"/>${isUserOnline(f.uid) ? `<span class="online-dot"></span>` : ""}${hasUnread ? `<span class="dm-unread-dot" aria-label="Unread message"></span>` : ""}</div><div class="social-item-text"><span class="social-item-name">${escapeHtml(f.name)}</span>${last ? `<span class="social-item-sub">${escapeHtml(last.text)} · ${formatRelativeTime(ms)}</span>` : ""}</div></div>${hasUnread ? `<button type="button" class="vh-chat-mail-badge is-unread" ${openData} title="Open unread messages" aria-label="Open unread messages from ${escapeHtml(f.name || "friend")}">${SVG_MAIL}</button>` : ""}</div>`;
  }).join("") : `<div class="chat-msg system">No conversations yet.</div>`;
}
function renderSocialDm() {
  const box = $("socialChatContent"); if (!box || !activeDmPeer) return;
  const msgs = filterDmMessagesLast7Days(friendsChatMsgs.filter(m =>
    (m.uid === currentUser.uid && m.toUid === activeDmPeer.uid) ||
    (m.uid === activeDmPeer.uid && m.toUid === currentUser.uid)
  ));
  if (!msgs.length) {
    box.innerHTML = `<div class="chat-msg system">Say hi to ${escapeHtml(activeDmPeer.name)}</div>`;
    return;
  }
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

function applyLangBarHeight() {
  const t = $("filterTabs"); if (!t) return;
  t.classList.toggle("collapsed", !isLangExpanded);
  t.style.maxHeight = isLangExpanded ? `${t.scrollHeight}px` : "32px";
}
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

function resetSpotlightHint() { activeSpotlightKey = null; if ($("spotlightArea")) $("spotlightArea").innerHTML = ""; }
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
function openTilePhotoPreview(member, tile) {
  const modal = $("tilePhotoPreview"), image = $("tilePhotoPreviewImage"), caption = $("tilePhotoCaption");
  if (!modal || !image || !tile) return;
  const img = tile.querySelector("img");
  image.src = member?.img || img?.src || FALLBACK_IMG;
  image.alt = `${member?.name || "Member"} photo`;
  caption.textContent = [member?.name || "Member", member?.role || "Guest"].join(" · ");
  modal.style.display = "flex";
  $("tilePhotoPreviewClose")?.focus();
}
function closeTilePhotoPreview(event) {
  if (event && event.target !== $("tilePhotoPreview")) return;
  const modal = $("tilePhotoPreview");
  if (modal) modal.style.display = "none";
}

async function joinRoom(id) {
  const r = rooms.find(x => String(x.id) === String(id)); if (!r) return;
  if (r.locked && currentUser.uid !== r.ownerUid) { alert("Room is locked."); return; }
  if (currentRoomId && String(currentRoomId) !== String(id)) { socket?.emit("leave-room", currentRoomId); teardownPeerConnections(); stopCamera(); stopScreenShare(); stopMyYoutubeStream(); }
  saveRoomHold(id);
  pushSessionRecentRoom(id);
  currentRoomId = String(id); isRoomMinimized = false; isMicOn = false; myHandRaised = false; myStatus = "";
  document.body.classList.add("room-active");
  clearTimeout(roomDmTabClickTimer); roomDmTabClickTimer = null;
  roomChatMsgs = []; roomChatClearedAt = 0; chatUnread = 0; pmSessions = {}; activeRoomSocialPeer = null; roomSocialTab = "people"; roomOpenDmTabs = []; roomPmSeenIds = new Set(); lastStageKey = "";
  closeRoomPopovers(); syncMicUi(); syncRaiseHandUi(); syncDeafenUi(); syncVideoCallStopBtn(); updateUnreadBadges(); ensureAudio();
  $("socialPanel")?.classList.remove("open"); syncBodyScrollLock();
  $("minimizedRoomBar").style.display = "none"; $("lobbyView").style.display = "none"; $("roomView").style.display = "flex"; $("lobbyFabs").style.display = "none";
  $("myRoleBadge").textContent = myRoleInRoom(r); $("activeRoomTitle").textContent = r.topic; $("activeRoomMeta").textContent = `${r.language} • ${r.level}`;
  switchRoomSidebar("chat"); renderSettingsPane(); renderRoomStage(r.members, true); renderRoomSocial(); renderRoomChat(); updateSignal(); startLevelLoop();
  socket?.emit("join-room", { roomId: id, user: currentUser }); socket?.emit("mic-state", { on: false }); emitMediaState();
}
function minimizeToLobby() { if (!currentRoomId) return; closeMinimizedLeavePopover(); isRoomMinimized = true; document.body.classList.remove("room-active"); $("roomView").style.display = "none"; $("lobbyView").style.display = "block"; $("lobbyFabs").style.display = "flex"; $("minimizedRoomBar").style.display = "flex"; syncBodyScrollLock(); buildLanguageUI(); }
function restoreRoomView() { if (!currentRoomId) return; closeMinimizedLeavePopover(); isRoomMinimized = false; document.body.classList.add("room-active"); $("minimizedRoomBar").style.display = "none"; $("lobbyView").style.display = "none"; $("roomView").style.display = "flex"; $("lobbyFabs").style.display = "none"; $("socialPanel")?.classList.remove("open"); syncBodyScrollLock(); }
function leaveRoomCompletely() {
  closeMinimizedLeavePopover();
  clearRoomHold();
  if (currentRoomId) socket?.emit("leave-room", currentRoomId);
  stopCamera(); stopScreenShare(); stopMyYoutubeStream(); teardownPeerConnections();
  if (localStream) { localStream.getTracks().forEach(t => t.stop()); localStream = null; } isMicOn = false;
  try { localSrc?.disconnect(); } catch (e) {} localSrc = null; localAnalyser = null; localAnalyserData = null;
  if (monitorGain) monitorGain.gain.value = 0; if (meterAnim) cancelAnimationFrame(meterAnim); if (levelRaf) cancelAnimationFrame(levelRaf); levelRaf = 0;
  currentRoomId = null; isRoomMinimized = false; myHandRaised = false; myStatus = ""; lastStageKey = ""; document.body.classList.remove("room-active"); syncMicUi(); syncRaiseHandUi(); syncVideoCallStopBtn(); closePmSession(); closeRoomPopovers(); resetSpotlightHint();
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
  $("socialOpenAvatars")?.addEventListener("click", e => { const b = e.target.closest("[data-open-tab-uid]"); if (!b) return; const p = openDmTabs.find(x => x.uid === b.dataset.openTabUid); if (p) { activeDmPeer = p; markFriendDmRead(p.uid); updateSocialUnreadDot(); setSocialView("dm"); } });
  $("socialSignInBtn")?.addEventListener("click", () => auth?.signInWithPopup(provider));
  const handleSocialRowClick = async (e) => {
    const mail = e.target.closest("[data-social-mail-uid]");
    if (mail) { openFriendDm(mail.dataset.socialMailUid); return; }
    const follow = e.target.closest("[data-follow-uid]");
    if (follow) {
      await followUser({ uid: follow.dataset.followUid, name: follow.dataset.followName, img: follow.dataset.followImg });
      return;
    }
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
    if (activeSpotlightKey && !e.target.closest(".strip-tile") && !e.target.closest("#spotlightArea") && !e.target.closest("#learnerPopover") && !e.target.closest("#statusPopover")) resetSpotlightHint();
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
          unsubscribeFriendsChat?.();
          let skipInitialFriendsChatSnapshot = true;
          unsubscribeFriendsChat = db.collection("friendsChat").orderBy("createdAt", "asc").limitToLast(80).onSnapshot(s => {
            if (!skipInitialFriendsChatSnapshot) {
              s.docChanges().forEach(change => {
                if (change.type !== "added") return;
                const message = change.doc.data();
                if (message.uid !== currentUser.uid && message.toUid === currentUser.uid) vhNotifyIncomingMessage({ uid: message.uid, text: message.text });
              });
            }
            skipInitialFriendsChatSnapshot = false;
            friendsChatMsgs = s.docs.map(x => x.data());
            const activeUid = activeRoomSocialPeer?.kind === "dm" && roomSocialTab === "dm" ? activeRoomSocialPeer.peer.uid : socialView === "dm" ? activeDmPeer?.uid : null;
            if (activeUid) markFriendDmRead(activeUid);
            updateSocialUnreadDot(); renderSocialList(); renderSocialChatList(); renderSocialDm(); renderOpenDmTabs(); renderRoomSocial();
            if (activeRoomSocialPeer?.kind === "dm") renderRoomSocialDm();
            renderRoomSocialChats();
          });
          unsubscribeUsersPresence?.(); unsubscribeUsersPresence = db.collection("users").limit(100).onSnapshot(s => { allUsersCache = []; onlineUsersMap = {}; s.forEach(x => { const v = x.data(), followers = Array.isArray(v.followers) ? v.followers : [], following = Array.isArray(v.following) ? v.following : []; allUsersCache.push({ uid: x.id, name: v.name || "User", img: v.img || FALLBACK_IMG, followersCount: followers.length, followingCount: following.length, friendsCount: followers.filter(uid => following.some(other => String(other?.uid || other) === String(uid?.uid || uid))).length }); if (v.lastSeen?.toMillis) onlineUsersMap[x.id] = v.lastSeen.toMillis(); }); renderSocialList(); renderRoomSocial(); renderSocialChatList(); renderOpenDmTabs(); });
        }
      } catch (e) {}
    } else {
      currentUser = { uid: null, name: "Guest", email: "", initials: "GU", img: FALLBACK_IMG };
      $("loginBtn").style.display = "inline-block"; $("userPill").style.display = "none"; myFollowing = []; myFollowers = []; supporterUntil = 0;
      friendsDmReadAt = {};
      updateSocialUnreadDot();
      renderSocialList();
      renderRoomSocial();
      renderSocialChatList();
    }
    renderRooms(); renderSettingsPane();
  });

  if (socket) setConnStatus(socket.connected ? "online" : "connecting");
  socket?.on("connect", () => {
    setConnStatus("online"); updateSignal();
    const heldRoomId = currentRoomId || getHeldRoomId();
    const heldRoom = rooms.find(r => String(r.id) === String(heldRoomId));
    if (currentRoomId && heldRoom && !heldRoom.members?.some(m => m.socketId === socket.id)) joinRoom(heldRoomId);
  });
  socket?.on("disconnect", () => { setConnStatus("offline"); updateSignal(); });
  bindRoomUi(); bindDmDoubleClickClose(); bindRoomSockets(); loadIceServers();
  const heldRoomId = getHeldRoomId();
  if (heldRoomId && rooms.some(r => String(r.id) === String(heldRoomId))) {
    setTimeout(() => joinRoom(heldRoomId), 350);
  }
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
      audioCtx = new (window.AudioContext || window.webkitAudioContext)();
      masterGain = audioCtx.createGain(); masterGain.gain.value = (roomSettings.partVoice && !isDeafened) ? 1 : 0; masterGain.connect(audioCtx.destination);
      monitorGain = audioCtx.createGain(); monitorGain.gain.value = 0; monitorGain.connect(audioCtx.destination);
    } catch (e) { return null; }
  }
  if (audioCtx.state === "suspended") audioCtx.resume().catch(() => {}); return audioCtx;
}
function playRoomSound(kind) { const key = kind === "join" ? "joinSound" : kind === "leave" ? "leaveSound" : null; if (key && !roomSettings[key]) return; const ctx = ensureAudio(); if (!ctx) return; const o = ctx.createOscillator(), g = ctx.createGain(); o.frequency.value = kind === "join" ? 660 : 420; g.gain.value = 0.08; o.connect(g); g.connect(ctx.destination); o.start(); o.stop(ctx.currentTime + 0.14); }
function getAudioConstraints() { return { echoCancellation: Boolean(roomSettings.aec), noiseSuppression: Boolean(roomSettings.krisp), autoGainControl: Boolean(roomSettings.agc), sampleRate: Number(roomSettings.sampleRate) || 48000, ...(roomSettings.micDeviceId ? { deviceId: { exact: roomSettings.micDeviceId } } : {}) }; }
function tuneSenders(pc) { pc.getSenders().forEach(s => { if (s.track?.kind !== "audio") return; try { const p = s.getParameters(); if (p.encodings?.length) { p.encodings.forEach(e => { e.maxBitrate = roomSettings.quality === "low" ? 48000 : roomSettings.quality === "high" ? 128000 : 96000; e.dtx = false; }); s.setParameters(p).catch(() => {}); } } catch (e) {} }); }
function setupLocalAnalyser() {
  ensureAudio(); if (!audioCtx || !localStream) return;
  try { localSrc?.disconnect(); } catch (e) {}
  localSrc = audioCtx.createMediaStreamSource(localStream); analyser = audioCtx.createAnalyser(); analyser.fftSize = 256; localAnalyser = analyser; localAnalyserData = new Uint8Array(analyser.frequencyBinCount);
  localSrc.connect(localAnalyser); localSrc.connect(monitorGain); monitorGain.gain.value = roomSettings.myVoice ? 0.9 : 0; startLevelLoop();
}
async function acquireMic() { const stream = await navigator.mediaDevices.getUserMedia({ audio: getAudioConstraints(), video: false }); localStream = stream; setupLocalAnalyser(); Object.values(peers).forEach(p => { p.audioTx?.sender.replaceTrack(stream.getAudioTracks()[0]).catch(() => {}); tuneSenders(p.pc); }); return stream; }
async function applyMicSettings() { if (!localStream) return; const wasOn = isMicOn; localStream.getTracks().forEach(t => t.stop()); try { await acquireMic(); localStream.getAudioTracks()[0].enabled = wasOn; isMicOn = wasOn; syncMicUi(); } catch (e) { localStream = null; isMicOn = false; syncMicUi(); } }
async function toggleDeafen() { isDeafened = !isDeafened; roomSettings.partVoice = !isDeafened; saveRoomSettings(); if (masterGain) masterGain.gain.value = isDeafened ? 0 : 1; syncDeafenUi(); }
function emitMicState() { socket?.emit("mic-state", { on: isMicOn }); }
function emitMediaState() { socket?.emit("media-state", { camOn: isCamOn, screenOn: isScreenSharing }); }
function syncRaiseHandUi() {
  const btn = $("raiseHandBtn");
  btn?.classList.toggle("active", myHandRaised);
  btn?.setAttribute("aria-pressed", String(myHandRaised));
  if (btn) btn.title = "Raise hand options";
}
function setMyHandRaised(raised) {
  myHandRaised = Boolean(raised);
  syncRaiseHandUi();
  socket?.emit("raise-hand", { raised: myHandRaised });
  closeRoomPopovers();
  roomToast(myHandRaised ? "Hand raised" : "Hand lowered");
}
function toggleHand() { setMyHandRaised(!myHandRaised); }
function toggleMyHandFromMenu() { setMyHandRaised(!myHandRaised); }
function lowerAllHands() {
  if (!["Owner", "Co-Owner"].includes(myRoleInRoom())) {
    roomToast("Only room moderators can lower all hands.");
    closeRoomPopovers();
    return;
  }
  moderate("lower-all-hands");
  closeRoomPopovers();
  roomToast("All hands lowered");
}
function openHandPopover() {
  const pop = $("vhHandPopover");
  if (!pop) return;
  const action = $("vhRaiseHandAction");
  const lowerAll = $("vhLowerAllHandsAction");
  if (action) action.textContent = myHandRaised ? "✋ Lower Your Hand" : "✋ Raise Your Hand";
  if (lowerAll) lowerAll.style.display = ["Owner", "Co-Owner"].includes(myRoleInRoom()) ? "" : "none";
  anchorPopover(pop, $("raiseHandBtn"));
}
function toggleRaiseHand() {
  const pop = $("vhHandPopover");
  if (pop?.classList.contains("open")) closeRoomPopovers();
  else {
    closeRoomPopovers();
    openHandPopover();
  }
}
function toggleMobileSidebar() {
  const sidebar = $("roomSidebar");
  if (!sidebar) return;
  const collapsed = sidebar.classList.toggle("collapsed");
  const btn = $("mobileSidebarToggle");
  btn?.setAttribute("aria-expanded", String(!collapsed));
  if (btn) {
    btn.setAttribute("aria-label", collapsed ? "Expand room panel" : "Collapse room panel");
    btn.textContent = collapsed ? "▴" : "▾";
  }
}
function setStatus(st) { myStatus = STATUS_LIST.includes(st) ? st : ""; socket?.emit("set-status", { status: myStatus }); closeRoomPopovers(); }
function sendReaction(emoji) { socket?.emit("reaction", { emoji }); showReaction(socket?.id, emoji); closeRoomPopovers(); }
function showReaction(socketId, emoji) { const tile = tileEls[socketId] || $("my-strip-tile"); if (!tile) return; const el = document.createElement("span"); el.className = "strip-reaction"; el.textContent = emoji; tile.appendChild(el); setTimeout(() => el.remove(), 3000); }
function toggleRoomFullscreen() { if (document.fullscreenElement) document.exitFullscreen?.().catch(() => {}); else document.documentElement.requestFullscreen?.().catch(() => roomToast("Fullscreen unavailable")); }
function anchorPopover(pop, anchor) { if (!pop) return; pop.style.visibility = "hidden"; pop.classList.add("open"); const pr = pop.getBoundingClientRect(), r = (anchor || $("my-strip-tile") || $("spotlightArea")).getBoundingClientRect(); pop.style.top = `${Math.max(12, Math.min(window.innerHeight - pr.height - 12, r.top - pr.height - 8))}px`; pop.style.left = `${Math.max(12, Math.min(window.innerWidth - pr.width - 12, r.left + r.width / 2 - pr.width / 2))}px`; pop.style.visibility = "visible"; }
function closeRoomPopovers() { $("learnerPopover")?.classList.remove("open"); $("statusPopover")?.classList.remove("open"); $("vhHandPopover")?.classList.remove("open"); if ($("emojiPicker")) $("emojiPicker").style.display = "none"; }
function openStatusPopover(tile) { const pop = $("statusPopover"); if (!pop) return; $("learnerPopover")?.classList.remove("open"); $("vhHandPopover")?.classList.remove("open"); pop.innerHTML = `<div class="sp-title">Status</div><div class="sp-status-row">${STATUS_LIST.map(s => `<button type="button" data-status="${s}" class="${myStatus === s ? "active" : ""}">${s || "None"}</button>`).join("")}</div><div class="sp-title">Reactions</div><div class="sp-emoji-grid">${EMOJIS.map(e => `<button type="button" data-emoji="${e}">${e}</button>`).join("")}</div>`; anchorPopover(pop, tile); pop.querySelectorAll("[data-status]").forEach(b => { b.onclick = () => setStatus(b.dataset.status); }); pop.querySelectorAll("[data-emoji]").forEach(b => { b.onclick = () => sendReaction(b.dataset.emoji); }); }
function toggleEmojiPicker() {
  const pop = $("statusPopover");
  if (pop?.classList.contains("open")) closeRoomPopovers();
  else openStatusPopover($("emojiDockBtn"));
}
function toggleReactionPopover() { toggleEmojiPicker(); }
function openLearnerPopover(e, m, tile) {
  if (e?.stopPropagation) e.stopPropagation(); const pop = $("learnerPopover"); if (!pop || !m) return; $("statusPopover")?.classList.remove("open"); $("vhHandPopover")?.classList.remove("open");
  const isMe = isMeMember(m), room = currentRoom(), canMod = ["Owner", "Co-Owner"].includes(myRoleInRoom(room)) && !isMe && !(room && m.uid && room.ownerUid === m.uid);
  const isF = Boolean(m.uid) && myFollowing.some(f => f.uid === m.uid), blocked = isBlocked(m.uid), stats = getUserSocialStats(m);
  pop.innerHTML = `<div class="lp-head"><img src="${escapeHtml(m.img || FALLBACK_IMG)}" class="lp-avatar" onerror="this.src='${FALLBACK_IMG}'"/><div class="lp-head-info"><div>ID: <strong>${escapeHtml((m.uid || m.socketId || "GUEST").slice(0, 14))}</strong> <button type="button" class="link-btn" id="lpCopyId">Copy ID</button></div><div>Name: <strong>${escapeHtml(m.name)}</strong> <span class="rc-role">${escapeHtml(m.role || "Guest")}</span></div><div class="profile-social-stats">Followers: ${stats.followers} · Friends: ${stats.friends} · Following: ${stats.following}</div></div></div><div class="lp-grid"><button type="button" class="lp-btn danger" id="lpBlock">${blocked ? "Unblock" : "⊘ Block"}</button><button type="button" class="lp-btn" id="lpReport">🔔 Report</button>${isMe ? `<button type="button" class="lp-btn" id="lpStatus">😀 Status</button><button type="button" class="lp-btn" id="lpMyHand">${myHandRaised ? "✋ Lower Hand" : "✋ Raise Hand"}</button>` : `<button type="button" class="lp-btn" id="lpPm">✉ PM</button>`}${isMe || !m.uid ? "" : `<button type="button" class="lp-btn btn-follow-green ${isF ? "on" : ""}" id="lpFollow">${isF ? "♥ Following" : `${SVG_FOLLOW_HEART} Follow`}</button><button type="button" class="lp-btn" id="lpReconnect">↻ Reconnect</button>`}${canMod ? `${m.uid && m.uid !== room?.ownerUid && m.role !== "Co-Owner" ? `<button type="button" class="lp-btn" id="lpCoOwner">⭐ Set Co-Owner</button>` : ""}<button type="button" class="lp-btn" id="lpMute">🔇 Mute</button><button type="button" class="lp-btn danger" id="lpKick">👟 Kick</button>` : ""}<button type="button" class="lp-btn" id="lpClear">🗑 Clear Chat</button></div>${isMe ? "" : `<div class="lp-volume"><label for="lpVolume">🔊 Volume</label><input type="range" id="lpVolume" min="0" max="200" value="${Math.round((peers[m.socketId]?.volume ?? 1) * 100)}" aria-label="Member volume" /></div>`}`;
  anchorPopover(pop, tile || tileEls[m.socketId]);
  $("lpCopyId").onclick = () => copyText(m.uid || m.socketId || "");
  $("lpBlock").onclick = () => { if (blocked) { setBlocked(m.uid, m.name, false); closeRoomPopovers(); return; } pendingBlock = { uid: m.uid, name: m.name }; $("blockConfirmName").textContent = m.name; closeRoomPopovers(); $("blockConfirmModal").classList.add("show"); };
  $("lpReport").onclick = () => { socket?.emit("report", { roomId: currentRoomId, targetUid: m.uid || null, targetName: m.name, text: "Reported from room profile" }); roomToast(`Reported ${m.name}.`); };
  $("lpStatus")?.addEventListener("click", () => openStatusPopover(tile));
  $("lpMyHand")?.addEventListener("click", () => { toggleHand(); closeRoomPopovers(); });
  $("lpPm")?.addEventListener("click", () => { openPmSession(peerFromMember(m)); closeRoomPopovers(); });
  $("lpFollow")?.addEventListener("click", () => { if (isF) confirmRoomAction("Unfollow?", `Stop following ${m.name}?`, "Unfollow", () => unfollowUser(m.uid)); else followUser({ uid: m.uid, name: m.name, img: m.img }); closeRoomPopovers(); });
  $("lpReconnect")?.addEventListener("click", () => reconnectPeer(m.socketId));
  $("lpCoOwner")?.addEventListener("click", () => { moderate("role", { targetUid: m.uid, role: "Co-Owner" }); closeRoomPopovers(); });
  $("lpMute")?.addEventListener("click", () => { moderate("mute", { targetSocketId: m.socketId, targetUid: m.uid }); closeRoomPopovers(); });
  $("lpKick")?.addEventListener("click", () => confirmRoomAction("Kick?", `Kick ${m.name}?`, "Kick", () => moderate("kick", { targetSocketId: m.socketId, targetUid: m.uid })));
  $("lpClear")?.addEventListener("click", () => { if (pmSessions[m.socketId]) { pmSessions[m.socketId].msgs = []; renderRoomChat(); } });
  $("lpVolume")?.addEventListener("input", ev => setPeerVolume(m.socketId, Number(ev.target.value) / 100));
}
function moderate(action, extra = {}) { socket?.emit("moderate-room", { roomId: currentRoomId, action, ...extra }); }
function confirmRoomAction(title, body, label, cb) { if (!$("roomConfirmModal")) return; closeRoomPopovers(); $("roomConfirmTitle").textContent = title; $("roomConfirmBody").textContent = body; $("roomConfirmOkBtn").textContent = label || "Confirm"; roomConfirmCb = cb; $("roomConfirmModal").classList.add("show"); }

async function loadIceServers() { try { const cfg = await (await fetch("/api/config")).json(); if (cfg?.turn?.urls?.length) iceServers = [{ urls: "stun:stun.l.google.com:19302" }, { urls: cfg.turn.urls, username: cfg.turn.username, credential: cfg.turn.credential }]; } catch (e) {} }
function ensurePeer(id) { return peers[id] || createPeerConnection(id); }
function attachLocalTracks(p) { const a = localStream?.getAudioTracks()[0]; if (a && p.audioTx) p.audioTx.sender.replaceTrack(a).catch(() => {}); const v = isScreenSharing && screenStream ? screenStream.getVideoTracks()[0] : (isCamOn && localVideoStream ? localVideoStream.getVideoTracks()[0] : null); if (v && p.videoTx) p.videoTx.sender.replaceTrack(v).catch(() => {}); }
function createPeerConnection(id, opts = {}) {
  if (peers[id]) { try { peers[id].pc.close(); } catch (e) {} delete peers[id]; }
  const pc = new RTCPeerConnection({ iceServers, ...(ipShieldEnabled && iceServers.length > 1 ? { iceTransportPolicy: "relay" } : {}) });
  const p = peers[id] = { id, pc, polite: (socket?.id || "") < id, makingOffer: false, ignoreOffer: false, skipNextNegotiation: false, volume: 1, audio: null, audioTx: null, videoTx: null, screenAudioTx: null };
  pc.onicecandidate = e => e.candidate && socket?.emit("webrtc-ice-candidate", { targetId: id, candidate: e.candidate });
  pc.onnegotiationneeded = async () => { if (p.skipNextNegotiation) { p.skipNextNegotiation = false; return; } if (p.makingOffer || pc.signalingState !== "stable") return; try { p.makingOffer = true; const o = await pc.createOffer(); await pc.setLocalDescription(o); tuneSenders(pc); socket?.emit("webrtc-offer", { targetId: id, offer: pc.localDescription }); } catch (e) {} finally { p.makingOffer = false; } };
  pc.ontrack = e => { if (e.track.kind === "audio") attachRemoteAudio(id, e.streams[0], e.track); else { remoteVideoStreams[id] = e.streams[0] || new MediaStream([e.track]); e.track.onunmute = () => onRemoteVideo(id); } };
  pc.onconnectionstatechange = updateSignal;
  if (!opts.answerer) { p.audioTx = pc.addTransceiver("audio", { direction: "sendrecv" }); p.videoTx = pc.addTransceiver("video", { direction: "sendrecv" }); attachLocalTracks(p); }
  updateSignal(); return p;
}
function bindAnswererTransceivers(p) { const txs = p.pc.getTransceivers(); p.audioTx = txs.find(t => t.receiver.track.kind === "audio") || null; p.videoTx = txs.find(t => t.receiver.track.kind === "video") || null; attachLocalTracks(p); }
function reconnectPeer(id) { if (peers[id]) createPeerConnection(id); }
function closePeer(id) { const p = peers[id]; if (!p) return; try { p.audio?.src.disconnect(); p.audioEl?.remove(); p.pc.close(); } catch (e) {} delete peers[id]; delete remoteVideoStreams[id]; updateSignal(); }
function teardownPeerConnections() { Object.keys(peers).forEach(closePeer); }
function attachRemoteAudio(id, stream, track) {
  ensureAudio(); const p = peers[id]; if (!p || !audioCtx) return; stream = stream || (track ? new MediaStream([track]) : null); if (!stream) return;
  try { let el = p.audioEl || document.createElement("audio"); el.id = `audio-${id}`; el.autoplay = true; el.muted = true; el.srcObject = stream; document.body.appendChild(el); p.audioEl = el; } catch (e) {}
  try { p.audio?.src.disconnect(); } catch (e) {}
  const src = audioCtx.createMediaStreamSource(stream), gain = audioCtx.createGain(), an = audioCtx.createAnalyser();
  an.fftSize = 256; src.connect(gain); gain.connect(an); an.connect(masterGain);
  const m = memberBySocketId(id); gain.gain.value = (m && isBlocked(m.uid)) ? 0 : p.volume;
  p.audio = { src, gain, an, data: new Uint8Array(an.frequencyBinCount) }; startLevelLoop();
}
function setPeerVolume(id, v) { const p = peers[id]; if (!p) return; p.volume = Math.max(0, Math.min(2, v)); if (p.audio) p.audio.gain.gain.value = p.volume; }
function hasRemoteVideo(id) { const s = remoteVideoStreams[id]; return Boolean(s && s.getVideoTracks().some(t => !t.muted && t.readyState === "live")); }
function onRemoteVideo(id) { const m = memberBySocketId(id); if (m && activeSpotlightKey === m.socketId && !(m.uid && isBlocked(m.uid)) && hasRemoteVideo(id)) showVideoInSpotlight(remoteVideoStreams[id], m.name, false); }
function updateSignal() { const el = $("signalInd"); if (!el) return; const list = Object.values(peers), ok = list.filter(p => p.pc.connectionState === "connected").length; el.className = "signal-ind s" + (!socket?.connected ? 0 : list.length && ok === 0 ? 1 : list.length && ok < list.length ? 2 : 3); }
function startLevelLoop() { if (levelRaf) return; const tick = () => { levelRaf = requestAnimationFrame(tick); updateLevels(); }; tick(); }
function updateLevels() {
  if (!currentRoomId) return;
  if (localAnalyser && localAnalyserData && isMicOn) { localAnalyser.getByteFrequencyData(localAnalyserData); drawBars($("my-strip-tile"), localAnalyserData); } else drawBars($("my-strip-tile"), null);
  for (const id in peers) { const p = peers[id]; if (!p.audio) continue; p.audio.an.getByteFrequencyData(p.audio.data); drawBars(tileEls[id], p.audio.data); }
}
function drawBars(tile, data) {
  if (!tile) return;
  const fill = tile.querySelector(".vh-meter-fill");
  if (!data) {
    if (fill) fill.style.height = "0%";
    tile.classList.remove("speaking");
    return;
  }
  const bandCount = 5;
  const limit = Math.max(1, Math.floor(data.length * 0.65));
  const step = Math.max(1, Math.floor(limit / bandCount));
  let sum = 0;
  for (let band = 0; band < bandCount; band++) {
    let peak = 0;
    for (let i = band * step; i < (band + 1) * step && i < limit; i++) peak = Math.max(peak, data[i]);
    sum += peak;
  }
  const average = sum / bandCount;
  const speaking = average > 14;
  tile.classList.toggle("speaking", speaking);
  if (fill) fill.style.height = `${speaking ? Math.min(100, Math.round((average - 8) * 100 / 110)) : 0}%`;
}
function renderRoomStage(members, force) {
  const strip = $("stageMembers"); if (!strip) return; const room = currentRoom();
  const list = members?.length ? members : [{ socketId: socket?.id || "me", uid: currentUser.uid, name: currentUser.name, initials: currentUser.initials, img: currentUser.img, role: myRoleInRoom(room) }];
  const key = list.map(m => [m.socketId, m.name, m.role, m.status, m.hand, m.uid, m.micOn, m.muted, m.camOn, m.screenOn].join("|")).join("~");
  if (!force && key === lastStageKey && strip.children.length) { updateStageLayout(); return; }
  lastStageKey = key; strip.innerHTML = ""; tileEls = {};
  list.forEach((m, i) => {
    const isMe = isMeMember(m), color = avatarColors[i % 6], blocked = Boolean(m.uid) && isBlocked(m.uid), micOn = isMe ? isMicOn : Boolean(m.micOn), role = m.role || "Guest";
    const mediaBadge = ((isMe && isScreenSharing) || m.screenOn) ? "SCR" : ((isMe && isCamOn) || m.camOn) ? "CAM" : ((isMe ? myYtVideo : m.ytVideo) ? "YT" : "");
    const tile = document.createElement("div"); tile.className = "strip-tile"; tile.dataset.sid = m.socketId; if (isMe) tile.id = "my-strip-tile";
    tile.innerHTML = `<img src="${escapeHtml(m.img || FALLBACK_IMG)}" alt="" onerror="this.style.display='none';this.nextElementSibling.style.display='flex';"/><div class="strip-fallback" style="display:none;background:${color}">${escapeHtml(m.initials || "U")}</div>${m.status ? `<span class="strip-status">${escapeHtml(m.status)}</span>` : ""}${m.hand ? `<span class="strip-hand">✋</span>` : ""}${mediaBadge ? `<span class="strip-media-tag">${mediaBadge}</span>` : ""}<span class="strip-role ${role === "Co-Owner" ? "co" : ""}" ${role === "Guest" ? 'style="display:none"' : ""}>${escapeHtml(role)}</span>${blocked ? `<span class="strip-blocked">Blocked</span>` : ""}<button type="button" class="strip-gear ${list.length === 1 ? "always" : ""}">⚙</button><span class="strip-muted" style="${micOn ? "display:none" : ""}">🔇</span><span class="strip-name">${escapeHtml(m.name)}${isMe ? " (You)" : ""}</span><div class="vh-meter-track" aria-hidden="true"><span class="vh-meter-fill"></span></div>`;
    tile.querySelector(".strip-gear").onclick = ev => { ev.stopPropagation(); openLearnerPopover(ev, m, tile); };
    tile.onclick = ev => { ev.stopPropagation(); openTilePhotoPreview(m, tile); };
    strip.appendChild(tile); tileEls[m.socketId] = tile;
  });
  const more = document.createElement("button"); more.type = "button"; more.className = "stage-more-btn"; more.textContent = "☰"; more.onclick = openLayoutModal; strip.appendChild(more);
  updateStageLayout(); updateSignal();
}
function updateStageLayout() {
  const wrap = $("stageWrap"); if (!wrap) return;
  const pos = roomSettings.layoutPos === "auto" ? (window.innerWidth < 1100 ? "left" : "bottom") : roomSettings.layoutPos;
  const arr = roomSettings.layoutArr === "auto" ? (Object.keys(tileEls).length > 6 ? "multi" : "single") : roomSettings.layoutArr;
  wrap.className = `stage-wrap pos-${pos} arr-${arr}`; $("roomMainArea")?.classList.toggle("has-left-stage", pos === "left");
}
function cycleRoomLayout() {
  const layouts = [
    { layoutPos: "bottom", layoutArr: "single" },
    { layoutPos: "bottom", layoutArr: "multi" },
    { layoutPos: "left", layoutArr: "single" },
    { layoutPos: "left", layoutArr: "multi" }
  ];
  const current = layouts.findIndex(x => x.layoutPos === roomSettings.layoutPos && x.layoutArr === roomSettings.layoutArr);
  const next = layouts[(current + 1) % layouts.length];
  roomSettings.layoutPos = next.layoutPos;
  roomSettings.layoutArr = next.layoutArr;
  saveRoomSettings();
  updateStageLayout();
}
function openLayoutModal() { document.querySelectorAll('input[name="layoutPos"]').forEach(r => { r.checked = r.value === roomSettings.layoutPos; }); document.querySelectorAll('input[name="layoutArr"]').forEach(r => { r.checked = r.value === roomSettings.layoutArr; }); closeRoomPopovers(); $("layoutModal")?.classList.add("show"); }
function closeLayoutModal() { $("layoutModal")?.classList.remove("show"); }
function applyLayout() { roomSettings.layoutPos = document.querySelector('input[name="layoutPos"]:checked')?.value || "bottom"; roomSettings.layoutArr = document.querySelector('input[name="layoutArr"]:checked')?.value || "single"; saveRoomSettings(); updateStageLayout(); closeLayoutModal(); roomToast("Layout applied"); }

function openPmSession(peer, kind = "pm") {
  if (!peer || (kind === "pm" && peer.socketId && peer.socketId === socket?.id) || (peer.uid && peer.uid === currentUser.uid)) return;
  if (kind === "pm") {
    if (!peer.socketId) return;
    if (!pmSessions[peer.socketId]) pmSessions[peer.socketId] = { peer, msgs: [], unread: 0 };
    pmSessions[peer.socketId].unread = 0;
    peer = pmSessions[peer.socketId].peer;
    if (!roomOpenDmTabs.some(x => x.kind !== "dm" && x.socketId === peer.socketId)) roomOpenDmTabs.push(peer);
  } else {
    if (!peer.uid) return;
    peer = { ...peer, kind: "dm" };
    markFriendDmRead(peer.uid);
    if (!roomOpenDmTabs.some(x => x.kind === "dm" && String(x.uid) === String(peer.uid))) roomOpenDmTabs.push(peer);
  }
  activeRoomSocialPeer = { kind, peer };
  switchRoomSidebar("friends");
  setRoomSocialView("dm");
  renderRoomSocial();
  renderRoomSocialChats();
  updateUnreadBadges();
  updateSocialUnreadDot();
}
function closePmSession() { activeRoomSocialPeer = null; renderRoomOpenAvatars(); setRoomSocialView("people"); }
function setRoomSocialView(view) {
  roomSocialTab = view;
  document.querySelectorAll("[data-room-social-tab]").forEach(button => button.classList.toggle("active", button.dataset.roomSocialTab === view));
  if ($("roomSocialPeople")) $("roomSocialPeople").style.display = view === "people" ? "flex" : "none";
  if ($("roomSocialChats")) $("roomSocialChats").style.display = view === "chats" ? "flex" : "none";
  if ($("roomSocialDmView")) $("roomSocialDmView").style.display = view === "dm" ? "flex" : "none";
  renderRoomOpenAvatars();
  if (view === "people") renderRoomSocial();
  else if (view === "chats") renderRoomSocialChats();
  else if (view === "dm") renderRoomSocialDm();
}
function renderRoomSocialDm() {
  const box = $("roomSocialDmContent"), active = activeRoomSocialPeer;
  if (!box || !active) return;
  const msgs = active.kind === "pm"
    ? (pmSessions[active.peer.socketId]?.msgs || [])
    : filterDmMessagesLast7Days(friendsChatMsgs.filter(m =>
      (String(m.uid || "") === String(currentUser.uid) && String(m.toUid || "") === String(active.peer.uid)) ||
      (String(m.uid || "") === String(active.peer.uid) && String(m.toUid || "") === String(currentUser.uid))
    ));
  if (!msgs.length) {
    box.innerHTML = `<div class="chat-msg system">Say hi to ${escapeHtml(active.peer.name)}</div>`;
    return;
  }
  box.innerHTML = active.kind === "pm"
    ? msgs.map(roomPmMsgHtml).join("")
    : msgs.map(dmBubbleHtml).join("");
  box.scrollTop = box.scrollHeight;
}
async function sendRoomSocialDm(event) {
  event.preventDefault();
  const input = $("roomSocialDmInput");
  const text = (input?.value || "").trim();
  const active = activeRoomSocialPeer;
  if (!text || !active) return;
  if (active.kind === "pm") {
    if (!currentRoomId || !active.peer.socketId) return;
    socket?.emit("room-pm", {
      roomId: currentRoomId,
      toSocketId: active.peer.socketId,
      toUid: active.peer.uid || "",
      toName: active.peer.name || "",
      text,
      image: null
    });
  } else {
    if (!currentUser.uid || !db || !active.peer.uid) return;
    await db.collection("friendsChat").add({
      uid: currentUser.uid,
      toUid: active.peer.uid,
      user: currentUser.name,
      text,
      createdAt: firebase.firestore.FieldValue.serverTimestamp()
    });
  }
  if (input) input.value = "";
}
function pushRoomMsg(msg) { if (!msg.at) msg.at = Date.now(); roomChatMsgs.push(msg); if (roomChatMsgs.length > 300) roomChatMsgs.shift(); onNewChat(); }
function onNewChat() { const chatVisible = Boolean(currentRoomId) && $("roomChatPane")?.style.display !== "none"; if (chatVisible) { renderRoomChat(); return; } chatUnread++; updateUnreadBadges(); renderRoomChat(); }
function updateUnreadBadges() { const b = $("chatUnreadBadge"); if (b) { b.textContent = chatUnread > 99 ? "99+" : chatUnread; b.style.display = chatUnread ? "" : "none"; } const friendUnread = new Set(friendsChatMsgs.filter(m => m.uid !== currentUser.uid && (!m.toUid || m.toUid === currentUser.uid) && hasUnreadFriendDm(m.uid)).map(m => String(m.uid))); const total = Object.values(pmSessions).reduce((a, s) => a + (s.unread || 0), friendUnread.size); const p = $("pmUnreadBadge"); if (p) { p.textContent = total > 99 ? "99+" : total; p.style.display = total ? "" : "none"; } }
function fmtTime(ms) { return ms ? new Date(ms).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }) : ""; }
function linkify(s) { return s.replace(/(https?:\/\/[^\s<]+)/g, '<a href="$1" target="_blank" rel="noopener" style="color:#7dd3fc">$1</a>'); }
function userMsgHtml(m, mine, showReport) { const role = m.role || "Guest"; return `<div class="rc-msg user ${mine ? "me" : ""}"><img class="rc-avatar" src="${escapeHtml(m.img || FALLBACK_IMG)}" onerror="this.src='${FALLBACK_IMG}'" alt=""/><div class="rc-body"><div class="rc-head"><span class="rc-name">${escapeHtml(m.name || m.user || "")}${mine ? " (You)" : ""}</span><span class="rc-role ${role === "Owner" ? "owner" : role === "Guest" ? "guest" : ""}">${escapeHtml(role)}</span></div>${m.text ? `<div class="rc-text">${linkify(escapeHtml(m.text))}</div>` : ""}${m.image ? `<img class="rc-img" src="${m.image}" alt=""/>` : ""}</div><div class="rc-side">${showReport && !mine && m.uid ? `<button type="button" class="rc-report" data-report-uid="${escapeHtml(m.uid)}" data-report-name="${escapeHtml(m.name)}">⚑ Report</button>` : ""}<span class="rc-time">${fmtTime(m.at)}</span></div></div>`; }
function roomMsgHtml(m) {
  const time = fmtTime(m.at);
  if (m.type === "system") return `<div class="rc-msg sys ${m.kind === "leave" ? "leave" : ""}"><span class="rc-text">[${time}] ${escapeHtml(m.name)} ${m.kind === "leave" ? "left." : "joined."}</span></div>`;
  if (m.type === "mod" || m.type === "notice") return `<div class="rc-msg ${m.type}"><span class="rc-text">${escapeHtml(m.text)}</span></div>`;
  return userMsgHtml(m, m.socketId === socket?.id || (m.uid && m.uid === currentUser.uid), true);
}
function roomPmMsgHtml(m) {
  const mine = m.socketId === socket?.id;
  return `<div class="vh-pm-row"><img class="rc-avatar" src="${escapeHtml(m.img || FALLBACK_IMG)}" onerror="this.src='${FALLBACK_IMG}'" alt=""/><div class="rc-body"><div class="rc-head"><span class="rc-name">${escapeHtml(m.name || "Member")}${mine ? " (You)" : ""}</span><span class="vh-pm-tag">${mine ? `PM to @${escapeHtml(m.toName || "Member")}` : "Private message"}</span><span class="rc-role ${m.role === "Owner" ? "owner" : m.role === "Guest" ? "guest" : ""}">${escapeHtml(m.role || "Guest")}</span></div>${m.text ? `<div class="rc-text">${linkify(escapeHtml(m.text))}</div>` : ""}${m.image ? `<img class="rc-img" src="${escapeHtml(m.image)}" alt=""/>` : ""}</div><span class="rc-time">${fmtTime(m.at)}</span></div>`;
}
function dmBubbleHtml(m) { const ms = m.createdAt?.toMillis ? m.createdAt.toMillis() : (typeof m.createdAt === "number" ? m.createdAt : 0); return `<div class="dm-bubble ${m.uid === currentUser.uid ? "outgoing" : "incoming"}"><span>${escapeHtml(m.text)}</span><span class="dm-meta">${fmtTime(ms)}</span></div>`; }
function renderRoomChat() {
  const box = $("chatMessages"); if (!box) return;
  box.innerHTML = roomChatMsgs.filter(m => (m.at || 0) >= roomChatClearedAt && !(m.uid && isBlocked(m.uid))).map(roomMsgHtml).join("");
  box.scrollTop = box.scrollHeight;
  box.querySelectorAll(".rc-img").forEach(img => { img.onclick = () => { const v = document.createElement("div"); v.className = "chat-img-viewer"; v.innerHTML = `<img src="${img.src}" alt=""/>`; v.onclick = () => v.remove(); document.body.appendChild(v); }; });
}
function handleRoomPmMessage(message) {
  if (!message || !currentRoomId || String(message.roomId) !== String(currentRoomId)) return;
  if (message.scope && message.scope !== "room-only") return;
  const mySocketId = String(socket?.id || "");
  const myUid = String(currentUser?.uid || "");
  const fromSocketId = String(message.fromSocketId || "");
  const toSocketId = String(message.toSocketId || "");
  const fromUid = String(message.fromUid || "");
  const toUid = String(message.toUid || "");
  const isParticipant = Boolean(
    (mySocketId && (fromSocketId === mySocketId || toSocketId === mySocketId)) ||
    (myUid && (fromUid === myUid || toUid === myUid))
  );
  if (!isParticipant) return;
  if (message.id) {
    const messageId = String(message.id);
    if (roomPmSeenIds.has(messageId)) return;
    roomPmSeenIds.add(messageId);
    if (roomPmSeenIds.size > 500) roomPmSeenIds.delete(roomPmSeenIds.values().next().value);
  }
  const sentByMe = Boolean(
    (mySocketId && fromSocketId === mySocketId) ||
    (myUid && fromUid === myUid)
  );
  if (!sentByMe && message.fromUid && isBlocked(message.fromUid)) return;
  if (!sentByMe) vhNotifyIncomingMessage({ uid: message.fromUid, socketId: message.fromSocketId, text: message.text });
  const peer = sentByMe
    ? { socketId: message.toSocketId, uid: message.toUid || null, name: message.toName || "Member", img: message.toImg || FALLBACK_IMG, role: message.toRole || "Guest" }
    : { socketId: message.fromSocketId, uid: message.fromUid || null, name: message.fromName || "Member", img: message.fromImg || FALLBACK_IMG, role: message.fromRole || "Guest" };
  if (!peer.socketId || peer.socketId === mySocketId) return;
  const activePeer = activeRoomSocialPeer?.kind === "pm" ? activeRoomSocialPeer.peer : null;
  const activePeerMatches = sentByMe && activePeer && (
    (activePeer.uid && String(activePeer.uid) === String(peer.uid || "")) ||
    String(activePeer.socketId || "") === String(message.toSocketId || "")
  );
  if (activePeerMatches) {
    const oldKey = String(activePeer.socketId || "");
    if (oldKey && oldKey !== String(peer.socketId)) {
      const previousSession = pmSessions[oldKey];
      const canonicalSession = pmSessions[peer.socketId];
      if (previousSession && canonicalSession && previousSession !== canonicalSession) {
        const existingIds = new Set(canonicalSession.msgs.map(msg => msg.id).filter(Boolean));
        canonicalSession.msgs.push(...previousSession.msgs.filter(msg => !msg.id || !existingIds.has(msg.id)));
        canonicalSession.msgs.sort((a, b) => (a.at || 0) - (b.at || 0));
        canonicalSession.unread = Math.max(canonicalSession.unread || 0, previousSession.unread || 0);
      } else if (previousSession) {
        pmSessions[peer.socketId] = previousSession;
      }
      delete pmSessions[oldKey];
    }
    activeRoomSocialPeer.peer = peer;
    const tab = roomOpenDmTabs.find(item => item.kind !== "dm" && (
      String(item.socketId || "") === String(activePeer.socketId || "") ||
      (peer.uid && String(item.uid || "") === String(peer.uid))
    ));
    if (tab) Object.assign(tab, peer);
  }
  const session = pmSessions[peer.socketId] || (pmSessions[peer.socketId] = { peer, msgs: [], unread: 0 });
  session.peer = peer;
  const pmMessage = {
    id: message.id,
    roomId: String(message.roomId),
    socketId: message.fromSocketId,
    uid: message.fromUid || null,
    name: message.fromName || "Member",
    img: message.fromImg || FALLBACK_IMG,
    role: message.fromRole || "Guest",
    text: message.text || "",
    image: message.image || null,
    toName: message.toName || peer.name,
    at: Number(message.ts) || Date.now(),
    isPm: true
  };
  if (!session.msgs.some(existing => existing.id && existing.id === pmMessage.id)) session.msgs.push(pmMessage);
  const isActive = activeRoomSocialPeer?.kind === "pm" && roomSocialTab === "dm" && String(activeRoomSocialPeer.peer.socketId) === String(peer.socketId);
  if (sentByMe || isActive) {
    if (isActive) session.unread = 0;
  } else {
    session.unread = (session.unread || 0) + 1;
  }
  updateUnreadBadges();
  renderRoomSocial();
  renderRoomSocialChats();
  renderRoomOpenAvatars();
  if (isActive) renderRoomSocialDm();
}
async function sendChat() {
  const input = $("chatInput"), t = (input?.value || "").trim(); if ((!t && !chatAttach) || !currentRoomId) return;
  socket?.emit("chat-message", { roomId: currentRoomId, user: currentUser.name, text: t, image: chatAttach });
  if (input) input.value = ""; chatAttach = null; renderAttachPreview();
}
function renderAttachPreview() { const el = $("chatAttachPreview"); if (!el) return; if (!chatAttach) { el.style.display = "none"; el.innerHTML = ""; return; } const label = chatAttach.startsWith("data:image/gif") ? "GIF attached" : "Image attached"; el.style.display = "flex"; el.innerHTML = `<img src="${chatAttach}" alt=""/><span>${label}</span><button type="button">✕</button>`; el.querySelector("button").onclick = () => { chatAttach = null; renderAttachPreview(); }; }
function resizeImage(file) { return new Promise(resolve => { const img = new Image(), url = URL.createObjectURL(file); img.onload = () => { const k = Math.min(1, 640 / Math.max(img.width, img.height)), c = document.createElement("canvas"); c.width = Math.round(img.width * k); c.height = Math.round(img.height * k); c.getContext("2d").drawImage(img, 0, 0, c.width, c.height); URL.revokeObjectURL(url); resolve(c.toDataURL("image/jpeg", 0.72)); }; img.onerror = () => { URL.revokeObjectURL(url); resolve(null); }; img.src = url; }); }
function buildEmojiPicker() { const box = $("emojiPicker"); if (!box || box.children.length) return; box.innerHTML = EMOJIS.map(e => `<button type="button" data-emoji="${e}">${e}</button>`).join(""); box.querySelectorAll("button").forEach(b => { b.onclick = () => { const i = $("chatInput"); if (i) { i.value += b.dataset.emoji; i.focus(); } }; }); }
function vhPositionChatPopover(pop, anchor) {
  const rect = anchor?.getBoundingClientRect();
  if (!pop || !rect) return;
  const width = pop.offsetWidth || 250, height = pop.offsetHeight || 180;
  const left = Math.max(12, Math.min(window.innerWidth - width - 12, rect.left + rect.width / 2 - width / 2));
  const above = rect.top - height - 10;
  const top = above >= 12 ? above : Math.min(window.innerHeight - height - 12, rect.bottom + 10);
  pop.style.left = `${left}px`;
  pop.style.top = `${Math.max(12, top)}px`;
}
function vhCloseComposerPopovers() {
  ["chatStickerPicker", "vhAiBotPopover", "vhAlarmPopover"].forEach(id => { const pop = $(id); if (pop) pop.style.display = "none"; });
  ["chatStickerBtn", "chatAiBtn", "chatAlarmBtn"].forEach(id => $(id)?.classList.remove("is-active"));
  if ($("emojiPicker")) $("emojiPicker").style.display = "none";
}
function vhToggleComposerPopover(id, button) {
  const pop = $(id);
  if (!pop) return;
  const shouldOpen = pop.style.display !== "block";
  vhCloseComposerPopovers();
  if (!shouldOpen) return;
  pop.style.display = "block";
  button?.classList.add("is-active");
  vhPositionChatPopover(pop, button);
}
function vhInsertSticker(sticker) {
  const input = $("chatInput");
  if (!input || !sticker) return;
  const start = Number.isInteger(input.selectionStart) ? input.selectionStart : input.value.length;
  const end = Number.isInteger(input.selectionEnd) ? input.selectionEnd : input.value.length;
  input.setRangeText(sticker, start, end, "end");
  input.focus();
}
async function vhAttachGif(file) {
  if (!file || file.type !== "image/gif") {
    roomToast("Choose a GIF image.");
    return;
  }
  const data = await new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result);
    reader.onerror = () => reject(reader.error || new Error("Could not read GIF file."));
    reader.readAsDataURL(file);
  });
  if (typeof data !== "string") throw new Error("Could not read GIF file.");
  if (data.length > 300000) {
    roomToast("GIF is too large to attach.");
    return;
  }
  chatAttach = data;
  renderAttachPreview();
}
const VH_NOTIFY_STORAGE_KEY = "vh_room_notify_prefs_v1";
function vhLoadNotifyPrefs() {
  try {
    const prefs = JSON.parse(localStorage.getItem(VH_NOTIFY_STORAGE_KEY) || "{}");
    return prefs && typeof prefs === "object" && !Array.isArray(prefs) ? prefs : {};
  } catch (error) {
    return {};
  }
}
function vhSaveNotifyPrefs() {
  const prefs = {};
  document.querySelectorAll("[data-vh-notify]").forEach(el => { prefs[el.dataset.vhNotify] = Boolean(el.checked); });
  try {
    localStorage.setItem(VH_NOTIFY_STORAGE_KEY, JSON.stringify(prefs));
  } catch (error) {
    roomToast("Notification preferences could not be saved in this browser.");
  }
}
function vhInitNotifyPrefs() {
  const prefs = vhLoadNotifyPrefs();
  document.querySelectorAll("[data-vh-notify]").forEach(el => {
    const key = el.dataset.vhNotify;
    if (typeof prefs[key] === "boolean") el.checked = prefs[key];
    el.addEventListener("change", vhSaveNotifyPrefs);
  });
}
function vhNotifySetting(name) { return Boolean(document.querySelector(`[data-vh-notify="${name}"]`)?.checked); }
function vhTriggerAlarmSound(showToast = false, frequency = 880, duration = 0.28) {
  if (!$("vhSoundNotifyToggle")?.checked) {
    if (showToast) roomToast("Sound notifications are turned off.");
    return false;
  }
  const ctx = ensureAudio();
  if (!ctx) {
    roomToast("Alarm sound is unavailable in this browser.");
    return false;
  }
  try {
    const now = ctx.currentTime;
    const oscillator = ctx.createOscillator(), gain = ctx.createGain();
    oscillator.type = "triangle";
    oscillator.frequency.setValueAtTime(frequency, now);
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(0.12, now + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);
    oscillator.connect(gain);
    gain.connect(ctx.destination);
    oscillator.start(now);
    oscillator.stop(now + duration + 0.01);
  } catch (error) {
    roomToast("Could not play the notification sound.");
    return false;
  }
  if (showToast) roomToast("Notification sound played.");
  return true;
}
function vhNotifyIncomingMessage(message = {}) {
  if ((message.uid && String(message.uid) === String(currentUser.uid)) || (message.socketId && message.socketId === socket?.id)) return;
  const text = String(message.text || "").toLowerCase();
  const mentionsMe = [currentUser.name, currentUser.uid].some(value => value && text.includes(`@${String(value).toLowerCase()}`));
  if (!vhNotifySetting("msg") || (vhNotifySetting("mention") && !mentionsMe)) return;
  vhNotifyRoomEvent(mentionsMe ? "mention" : "msg", mentionsMe ? "A message mentions you." : "New chat message.");
}
function vhNotifyRoomEvent(kind, text = "") {
  if (!vhNotifySetting(kind)) return false;
  const toneMap = { joined: 740, left: 520, requested: 960, system: 660, msg: 880, mention: 1046 };
  const played = vhTriggerAlarmSound(false, toneMap[kind] || 880, 0.22);
  if (text && typeof showToastMsg === "function") showToastMsg(text);
  if ("Notification" in window && Notification.permission === "granted") {
    try {
      new Notification("VoiceHub", { body: text || "You have a room notification." });
    } catch (error) {
      roomToast("Browser notification could not be displayed.");
    }
  }
  return played;
}
function vhUseAiBotAction() {
  const input = $("chatInput");
  if (!input) return;
  const raw = input.value.trim();
  vhCloseComposerPopovers();
  if (!raw || /^\/ai\s*$/i.test(raw)) {
    input.value = "/ai ";
    input.focus();
    return;
  }
  if (!/^\/ai(?:\s|$)/i.test(raw)) input.value = `/ai ${raw}`;
  void sendChat();
}
function vhTestAllNotifications() {
  const played = vhTriggerAlarmSound(true);
  if (!("Notification" in window) || Notification.permission !== "granted") return;
  try {
    new Notification("VoiceHub", { body: played ? "Notification sound test succeeded." : "Browser notification test." });
  } catch (error) {
    roomToast("Browser notification could not be displayed.");
  }
}
async function vhRequestBrowserNotifyPermission() {
  if (!("Notification" in window)) {
    roomToast("Browser notifications are not supported here.");
    return;
  }
  if (Notification.permission === "granted") {
    roomToast("Browser notifications are already enabled.");
    return;
  }
  if (Notification.permission === "denied") {
    roomToast("Allow notifications for this site in your browser settings.");
    return;
  }
  try {
    const permission = await Notification.requestPermission();
    roomToast(permission === "granted" ? "Browser notifications enabled." : "Browser notification permission was not granted.");
  } catch (error) {
    roomToast("Could not request browser notification permission.");
  }
}
function clearRoomChat() { roomChatClearedAt = Date.now(); roomChatMsgs = []; chatUnread = 0; updateUnreadBadges(); renderRoomChat(); roomToast("Chat cleared"); }

function renderRoomOpenAvatars() {
  const wrap = $("roomSocialOpenAvatars"); if (!wrap) return;
  const signature = JSON.stringify(roomOpenDmTabs.map(p => p.kind === "dm" ? `uid:${p.uid}` : `sid:${p.socketId}`));
  if (wrap.dataset.tabSignature === signature && wrap.children.length === roomOpenDmTabs.length) {
    Array.from(wrap.children).forEach((tab, i) => {
      const peer = roomOpenDmTabs[i];
      const active = roomSocialTab === "dm" && activeRoomSocialPeer?.kind === (peer.kind === "dm" ? "dm" : "pm") &&
        (peer.kind === "dm" ? String(activeRoomSocialPeer.peer.uid) === String(peer.uid) : activeRoomSocialPeer.peer.socketId === peer.socketId);
      tab.classList.toggle("active", Boolean(active));
      tab.title = `${peer.name} (Double-click to close)`;
      const img = tab.querySelector("img");
      if (img) img.src = peer.img || FALLBACK_IMG;
    });
    return;
  }
  wrap.dataset.tabSignature = signature;
  wrap.innerHTML = roomOpenDmTabs.map(p => {
    const isFriendDm = p.kind === "dm";
    const active = roomSocialTab === "dm" && activeRoomSocialPeer?.kind === (isFriendDm ? "dm" : "pm") &&
      (isFriendDm ? String(activeRoomSocialPeer.peer.uid) === String(p.uid) : activeRoomSocialPeer.peer.socketId === p.socketId);
    const targetAttr = isFriendDm ? `data-rs-open-uid="${escapeHtml(p.uid)}"` : `data-rs-open-sid="${escapeHtml(p.socketId)}"`;
    return `<button type="button" class="social-open-tab ${active ? "active" : ""}" ${targetAttr} title="${escapeHtml(p.name)} (Double-click to close)"><img src="${escapeHtml(p.img || FALLBACK_IMG)}" onerror="this.src='${FALLBACK_IMG}'"/></button>`;
  }).join("");
}
function seatRoomSocialDm(row) {
  const uid = row.dataset.pmUid || "";
  const socketId = row.dataset.pmSid || "";
  if (row.dataset.pmHere === "1" && socketId) {
    const peer = pmSessions[socketId]?.peer || {
      socketId,
      uid: uid || null,
      name: row.dataset.pmName || "Member",
      img: row.dataset.pmImg || FALLBACK_IMG,
      role: row.dataset.pmRole || "Guest"
    };
    openPmSession(peer, "pm");
    return true;
  }
  if (!uid) return false;
  openPmSession({
    uid,
    name: row.dataset.pmName || "Friend",
    img: row.dataset.pmImg || FALLBACK_IMG
  }, "dm");
  return true;
}
function renderRoomSocial() {
  const el = $("roomSocialList"); if (!el) return;
  const members = (currentRoom()?.members || []).filter(m => !isMeMember(m));
  let list;
  if (roomShowingFollowersMode) {
    list = allUsersCache.filter(u => String(u.uid) !== String(currentUser.uid) && myFollowers.includes(u.uid))
      .map(u => ({ ...u, here: Boolean(roomMemberByUid(u.uid)) }));
  } else if (roomSocialFilter === "friends") {
    list = getMutualFriends().filter(f => String(f.uid) !== String(currentUser.uid))
      .map(f => ({ ...f, here: Boolean(roomMemberByUid(f.uid)) }));
  } else if (roomSocialFilter === "following") {
    list = myFollowing.filter(f => String(f.uid) !== String(currentUser.uid) && !myFollowers.includes(f.uid))
      .map(f => ({ ...f, here: Boolean(roomMemberByUid(f.uid)) }));
  } else {
    const merged = new Map();
    members.forEach(member => merged.set(String(member.uid || member.socketId || `member-${merged.size}`), { ...member, here: true }));
    myFollowing.forEach(friend => {
      const uid = String(friend.uid || "");
      if (uid && uid !== String(currentUser.uid) && !merged.has(uid)) merged.set(uid, { ...friend, here: Boolean(roomMemberByUid(uid)) });
    });
    list = Array.from(merged.values());
  }
  if (roomSocialSearch) list = list.filter(u => (u.name || "").toLowerCase().includes(roomSocialSearch));
  list = sortPinnedFirst(list);
  el.innerHTML = list.length ? list.map(f => {
    const pinned = Boolean(f.uid) && pinnedFriendUids.includes(String(f.uid));
    const isTarget = roomPendingUnfollowUid === f.uid;
    const isFollowing = Boolean(f.uid) && myFollowing.some(x => x.uid === f.uid);
    const peerObj = roomMemberByUid(f.uid) || f;
    const hasUnread = hasUnreadFriendDm(f.uid) || Boolean(peerObj.socketId && pmSessions[peerObj.socketId]?.unread);
    const userRoom = f.uid ? findUserRoom(f.uid) : null;
    const canJoinRoom = userRoom && String(userRoom.id) !== String(currentRoomId);
    return `<div class="social-item ${isTarget ? "unfollow-target" : ""}">${f.uid ? `<button type="button" class="btn-star-pin ${pinned ? "pinned" : ""}" data-room-pin="${escapeHtml(f.uid)}">${pinned ? "★" : "☆"}</button>` : ""}<div class="social-item-left" data-room-pm="1" data-pm-sid="${escapeHtml(peerObj.socketId || "")}" data-pm-uid="${escapeHtml(f.uid || "")}" data-pm-name="${escapeHtml(f.name || "")}" data-pm-img="${escapeHtml(f.img || "")}" data-pm-role="${escapeHtml(peerObj.role || "Guest")}" data-pm-here="${f.here ? "1" : "0"}"><div class="avatar-status-wrap"><img src="${escapeHtml(f.img || FALLBACK_IMG)}" onerror="this.src='${FALLBACK_IMG}'"/>${f.here || isUserOnline(f.uid) ? `<span class="online-dot"></span>` : ""}${hasUnread ? `<span class="dm-unread-dot" aria-label="Unread message"></span>` : ""}</div><div class="social-item-text"><span class="social-item-name">${escapeHtml(f.name || f.uid)}</span>${f.here ? `<span class="social-item-sub">In this room</span>` : ""}</div></div><div class="social-actions vh-social-actions">${f.uid ? `<button type="button" class="vh-social-mail-btn ${hasUnread ? "has-unread" : ""}" data-room-mail-sid="${escapeHtml(peerObj.socketId || "")}" data-room-mail-uid="${escapeHtml(f.uid)}" data-room-mail-name="${escapeHtml(f.name || "")}" data-room-mail-img="${escapeHtml(f.img || "")}" data-room-mail-role="${escapeHtml(peerObj.role || "Guest")}" title="Open Chat" aria-label="Message ${escapeHtml(f.name || "user")}">${SVG_MAIL}</button>` : ""}${canJoinRoom ? `<button type="button" class="vh-social-call-btn" data-preview-room="${escapeHtml(f.uid)}" title="Join Room" aria-label="Preview ${escapeHtml(f.name || "user")}'s room">${SVG_PHONE}</button>` : ""}${f.uid ? (isFollowing ? `<button type="button" class="btn-icon-clean unfollow" data-room-unfollow="${escapeHtml(f.uid)}" data-room-unfollow-name="${escapeHtml(f.name || "")}" aria-label="Unfollow ${escapeHtml(f.name || "user")}" title="Unfollow">${SVG_UNFOLLOW}</button>` : `<button type="button" class="btn-follow-green" data-follow-uid="${escapeHtml(f.uid)}" data-follow-name="${escapeHtml(f.name || "")}" data-follow-img="${escapeHtml(f.img || "")}" aria-label="Follow ${escapeHtml(f.name || "user")}" title="Follow">${SVG_FOLLOW_HEART}<span>Follow</span></button>`) : ""}</div></div>`;
  }).join("") : `<div class="chat-msg system">No users found.</div>`;
}
function renderRoomSocialChats() {
  const el = $("roomSocialChats"); if (!el) return;
  const items = Object.values(pmSessions).map(s => {
    const last = s.msgs?.length ? s.msgs[s.msgs.length - 1] : null;
    return { kind: "pm", sid: s.peer.socketId, uid: s.peer.uid || "", name: s.peer.name, img: s.peer.img, unread: s.unread || 0, lastText: last ? (last.text || "Image") : "", lastAt: last?.at || 0 };
  });
  getMutualFriends().forEach(friend => {
    const last = getLastMsgWith(friend.uid);
    if (!last && !hasUnreadFriendDm(friend.uid)) return;
    items.push({ kind: "dm", uid: friend.uid, name: friend.name, img: friend.img, unread: hasUnreadFriendDm(friend.uid) ? 1 : 0, lastText: last?.text || "", lastAt: last ? dmMessageTime(last) : 0 });
  });
  items.sort((a, b) => {
    const ai = pinnedFriendUids.indexOf(String(a.uid)), bi = pinnedFriendUids.indexOf(String(b.uid));
    return (ai === -1 ? 999 : ai) - (bi === -1 ? 999 : bi) || (b.lastAt - a.lastAt);
  });
  el.innerHTML = items.length
    ? items.map(it => `<div class="social-item"><div class="social-item-left" data-room-open-chat="1" data-kind="${it.kind}" data-sid="${escapeHtml(it.sid || "")}" data-uid="${escapeHtml(it.uid)}"><div class="avatar-status-wrap"><img src="${escapeHtml(it.img || FALLBACK_IMG)}" onerror="this.src='${FALLBACK_IMG}'"/>${isUserOnline(it.uid) ? `<span class="online-dot"></span>` : ""}${it.unread ? `<span class="dm-unread-dot" aria-label="Unread message"></span>` : ""}</div><div class="social-item-text"><span class="social-item-name">${escapeHtml(it.name)}</span>${it.lastText ? `<span class="social-item-sub">${escapeHtml(it.lastText)} · ${formatRelativeTime(it.lastAt)}</span>` : ""}</div></div></div>`).join("")
    : `<div class="chat-msg system">No conversations yet.</div>`;
}
function renderSettingsPane() {
  if (!$("rsAvatar")) return; $("rsAvatar").src = currentUser.img || FALLBACK_IMG; $("rsName").textContent = currentUser.name; $("rsUserId").textContent = currentUser.uid ? currentUser.uid.slice(0, 12).toUpperCase() : "—";
  $("rsFollowers").textContent = myFollowers.length; $("rsFriends").textContent = getMutualFriends().length; $("rsFollowing").textContent = myFollowing.length;
  const room = currentRoom(), owner = Boolean(room && currentUser.uid && room.ownerUid === currentUser.uid);
  $("rsOwnerControls").style.display = owner ? "" : "none"; $("myRoleBadge").textContent = myRoleInRoom(room); syncSettingsToggles();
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
function openScreenSharePanel() { openAppPanel("screenshare", "Screen Share", `<button type="button" class="app-btn" id="ssStartBtn">${isScreenSharing ? "Stop Sharing" : "Start Sharing"}</button>`, () => { $("ssStartBtn").onclick = async () => { if (isScreenSharing) { stopScreenShare(); resetSpotlightHint(); } else await startScreenShare({ audio: true }); }; }); }
function openSpotifyPanel() {
  openAppPanel("spotify", "Spotify", `<form id="spotifyEmbedForm" style="display:flex;gap:6px;"><input type="url" id="spotifyUrlInput" placeholder="Paste a Spotify track, album, or playlist link" required style="min-width:0;flex:1;background:#070d18;border:1px solid rgba(56,189,248,.3);border-radius:8px;padding:7px 10px;color:#fff;" /><button type="submit" class="app-btn">Open</button></form><div id="spotifyEmbedMessage" role="status" style="font-size:12px;color:#fca5a5;"></div><div id="spotifyEmbedContainer"></div>`, () => {
    $("spotifyEmbedForm").addEventListener("submit", event => {
      event.preventDefault();
      const message = $("spotifyEmbedMessage");
      let embedUrl;
      try {
        const url = new URL($("spotifyUrlInput").value.trim());
        const match = url.protocol === "https:" && url.hostname === "open.spotify.com"
          ? url.pathname.match(/^\/(track|album|playlist|episode|show)\/([A-Za-z0-9]+)\/?$/)
          : null;
        if (!match) throw new Error("Enter a supported Spotify link.");
        embedUrl = `https://open.spotify.com/embed/${match[1]}/${match[2]}`;
      } catch {
        message.textContent = "Enter a valid Spotify track, album, playlist, episode, or show link.";
        $("spotifyEmbedContainer").replaceChildren();
        return;
      }
      message.textContent = "";
      $("spotifyEmbedContainer").innerHTML = `<iframe class="spotify-embed-frame" src="${embedUrl}" title="Spotify player" loading="lazy" allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture" allowfullscreen></iframe>`;
    });
  });
}
function openMagicMicPanel(tab = "krisp") {
  const s = roomSettings;
  openAppPanel("magicmic", "Magic Mic", `<div class="mm-tabs">${[["krisp","Krisp"],["agc","AGC"],["aec","AEC"]].map(([k,n]) => `<button type="button" class="mm-tab ${k===tab?"active":""}" data-mm-tab="${k}">${n}</button>`).join("")}</div><button type="button" class="app-btn" id="mmToggleBtn">Toggle ${tab.toUpperCase()}</button>`, () => {
    document.querySelectorAll("#appSubpanelBody [data-mm-tab]").forEach(b => { b.onclick = () => openMagicMicPanel(b.dataset.mmTab); });
    $("mmToggleBtn").onclick = () => { if (tab === "krisp") s.krisp = !s.krisp; else if (tab === "agc") s.agc = !s.agc; else s.aec = !s.aec; saveRoomSettings(); applyMicSettings(); syncSettingsToggles(); };
  });
}
function openMagicCamPanel() { openAppPanel("magiccam", "Magic Camera", `<button type="button" class="app-btn" id="mcBeautyBtn">${roomSettings.beauty ? "Turn OFF Beauty AR" : "Turn ON Beauty AR"}</button>`, () => { $("mcBeautyBtn").onclick = () => { if (!roomSettings.beauty && !isVerifiedUser()) { openVerifiedModal(); return; } roomSettings.beauty = !roomSettings.beauty; saveRoomSettings(); applyBeautyFilter(); openMagicCamPanel(); }; }); }
function applyBeautyFilter() { const v = $("spotlightLiveVideo"); if (v) v.style.filter = roomSettings.beauty ? "brightness(1.1) contrast(1.04) saturate(1.18) blur(0.4px)" : magicCamEnabled ? "contrast(1.12) saturate(1.2)" : "none"; }
function openModerationTab(mode) {
  const room = currentRoom(), members = room?.members || [], mod = ["Owner", "Co-Owner"].includes(myRoleInRoom(room));
  const body = mode === "mod" && mod ? members.map(m => `<div class="mod-row"><span>${escapeHtml(m.name)}</span><button type="button" data-mod-kick-sid="${escapeHtml(m.socketId)}">Kick</button></div>`).join("") : `<div class="chat-msg system">${mode} list</div>`;
  openAppPanel("mod-" + mode, mode.toUpperCase(), body, () => { $("appSubpanelBody").querySelectorAll("[data-mod-kick-sid]").forEach(b => { b.onclick = () => moderate("kick", { targetSocketId: b.dataset.modKickSid }); }); });
}
function bindRoomSockets() {
  if (!socket) return;
  socket.on("member-joined", ({ socketId, member }) => { if (!currentRoomId || (member?.uid && isBlocked(member.uid))) return; if (roomSettings.chatJoin) pushRoomMsg({ type: "system", kind: "join", name: member.name, img: member.img, uid: member.uid }); vhNotifyRoomEvent("joined"); playRoomSound("join"); const r = currentRoom(); if (r && !r.members.some(m => m.socketId === socketId)) { r.members.push(member); renderRoomStage(r.members, true); renderRoomSocial(); renderSettingsPane(); } });
  socket.on("member-left", ({ socketId, name, img, uid }) => { if (!currentRoomId) return; if (roomSettings.chatLeave) pushRoomMsg({ type: "system", kind: "leave", name, img, uid }); vhNotifyRoomEvent("left"); playRoomSound("leave"); closePeer(socketId); const r = currentRoom(); if (r) { r.members = r.members.filter(m => m.socketId !== socketId); renderRoomStage(r.members, true); renderRoomSocial(); renderSettingsPane(); } });
  socket.on("user-joined", id => { if (id && currentRoomId) ensurePeer(id); });
  socket.on("user-left", id => { if (id) closePeer(id); });
  socket.on("webrtc-offer", async ({ senderId, offer }) => { if (!senderId || !offer) return; const isNew = !peers[senderId], p = isNew ? createPeerConnection(senderId, { answerer: true }) : peers[senderId]; try { const collision = p.makingOffer || p.pc.signalingState !== "stable"; p.ignoreOffer = !p.polite && collision; if (p.ignoreOffer) return; await p.pc.setRemoteDescription(offer); p.skipNextNegotiation = true; p.pc.getTransceivers().forEach(t => { if (t.direction === "recvonly") { try { t.direction = "sendrecv"; } catch (e) {} } }); if (isNew) bindAnswererTransceivers(p); const a = await p.pc.createAnswer(); await p.pc.setLocalDescription(a); tuneSenders(p.pc); socket.emit("webrtc-answer", { targetId: senderId, answer: p.pc.localDescription }); } catch (e) {} });
  socket.on("webrtc-answer", async ({ senderId, answer }) => { const p = peers[senderId]; if (!p || !answer) return; try { await p.pc.setRemoteDescription(answer); tuneSenders(p.pc); } catch (e) {} });
  socket.on("webrtc-ice-candidate", async ({ senderId, candidate }) => { const p = peers[senderId]; if (!p || !candidate) return; try { await p.pc.addIceCandidate(candidate); } catch (e) {} });
  socket.on("chat-message", m => { if (!currentRoomId || !m || String(m.roomId) !== String(currentRoomId) || (m.uid && isBlocked(m.uid))) return; vhNotifyIncomingMessage({ uid: m.uid, socketId: m.socketId, text: m.text }); pushRoomMsg({ ...m, type: "user" }); });
  socket.on("room-pm", handleRoomPmMessage);
  socket.on("pm", ({ from, msg }) => {
    if (!from || !msg || (from.uid && isBlocked(from.uid))) return;
    vhNotifyIncomingMessage({ uid: from.uid, socketId: from.socketId, text: msg.text });
    const session = pmSessions[from.socketId] || (pmSessions[from.socketId] = { peer: from, msgs: [], unread: 0 });
    session.msgs.push(msg);
    const active = activeRoomSocialPeer?.kind === "pm" && roomSocialTab === "dm" && activeRoomSocialPeer.peer.socketId === from.socketId;
    if (active) session.unread = 0;
    else session.unread = (session.unread || 0) + 1;
    updateUnreadBadges();
    renderRoomSocial();
    renderRoomSocialChats();
    if (active) renderRoomSocialDm();
  });
  socket.on("pm-sent", ({ targetSocketId, msg }) => {
    const session = pmSessions[targetSocketId];
    if (!session) return;
    session.msgs.push(msg);
    renderRoomSocialChats();
    if (activeRoomSocialPeer?.kind === "pm" && roomSocialTab === "dm" && activeRoomSocialPeer.peer.socketId === targetSocketId) renderRoomSocialDm();
  });
  socket.on("typing", ({ socketId }) => { const m = memberBySocketId(socketId); if (!m) return; const el = $("chatTyping"); if (el) { el.textContent = `${m.name} is typing…`; clearTimeout(chatTypingTimer); chatTypingTimer = setTimeout(() => { el.textContent = ""; }, 2200); } });
  socket.on("reaction", ({ socketId, emoji }) => showReaction(socketId, emoji));
  socket.on("force-muted", ({ by }) => { if (isMicOn) { isMicOn = false; syncMicUi(); emitMicState(); } roomToast(`Muted by ${by || "moderator"}`); });
  socket.on("room-notice", ({ text, kind }) => { if (text) { if (kind === "system") vhNotifyRoomEvent("system"); pushRoomMsg({ type: kind === "mod" ? "mod" : "notice", text }); } });
  socket.on("room-join-denied", ({ reason }) => { alert(reason || "Cannot join room."); leaveRoomCompletely(); });
  socket.on("kicked-from-room", ({ by }) => { alert(`Kicked by ${by || "moderator"}.`); leaveRoomCompletely(); });
  socket.on("room-moderated", ({ targetUid, role }) => { if (targetUid === currentUser.uid) { $("myRoleBadge").textContent = role; renderSettingsPane(); } });
  socket.on("rooms-updated", sr => {
    if (!sr?.length) return;
    rooms = sr; buildLanguageUI(); renderRooms(); renderSocialList();
    if (!currentRoomId && !vhExplicitLeave) {
      const heldRoomId = getHeldRoomId();
      if (heldRoomId && rooms.some(r => String(r.id) === String(heldRoomId))) joinRoom(heldRoomId);
    }
    const a = currentRoom(); if (a) { const me = a.members.find(isMeMember); if (me && myHandRaised !== Boolean(me.hand)) { myHandRaised = Boolean(me.hand); syncRaiseHandUi(); } renderRoomStage(a.members); $("myRoleBadge").textContent = myRoleInRoom(a); renderSettingsPane(); }
    updateSignal();
  });
}
function bindRoomUi() {
  $("chatForm")?.addEventListener("submit", e => { e.preventDefault(); sendChat(); });
  vhInitNotifyPrefs();
  $("tilePhotoPreviewClose")?.addEventListener("click", () => closeTilePhotoPreview());
  $("tilePhotoPreview")?.addEventListener("click", closeTilePhotoPreview);
  document.addEventListener("keydown", e => { if (e.key === "Escape" && $("tilePhotoPreview")?.style.display === "flex") closeTilePhotoPreview(); });
  $("chatInput")?.addEventListener("input", () => { if (!currentRoomId) return; const now = Date.now(); if (now - lastTypingSent > 1500) { lastTypingSent = now; socket?.emit("typing", { roomId: currentRoomId }); } });
  $("emojiBtn")?.addEventListener("click", e => { e.stopPropagation(); buildEmojiPicker(); const p = $("emojiPicker"), open = p.style.display === "none"; vhCloseComposerPopovers(); p.style.display = open ? "grid" : "none"; });
  $("chatStickerBtn")?.addEventListener("click", e => { e.stopPropagation(); vhToggleComposerPopover("chatStickerPicker", e.currentTarget); });
  $("chatStickerPicker")?.addEventListener("click", e => { const button = e.target.closest("[data-sticker]"); if (!button) return; vhInsertSticker(button.dataset.sticker); vhCloseComposerPopovers(); });
  $("chatGifBtn")?.addEventListener("click", () => $("chatGifFileInput")?.click());
  $("chatPhotoBtn")?.addEventListener("click", () => $("chatFileInput")?.click());
  $("chatAiBtn")?.addEventListener("click", e => { e.stopPropagation(); vhToggleComposerPopover("vhAiBotPopover", e.currentTarget); });
  $("chatAlarmBtn")?.addEventListener("click", e => { e.stopPropagation(); vhToggleComposerPopover("vhAlarmPopover", e.currentTarget); });
  $("vhAiSyntaxBtn")?.addEventListener("click", vhUseAiBotAction);
  $("vhAlarmTestBtn")?.addEventListener("click", vhTestAllNotifications);
  $("vhAlarmHelpBtn")?.addEventListener("click", vhRequestBrowserNotifyPermission);
  $("chatGifFileInput")?.addEventListener("change", async e => {
    const file = e.target.files?.[0];
    if (!file) return;
    try { await vhAttachGif(file); }
    catch (error) { roomToast("Could not read the selected GIF."); }
    finally { e.target.value = ""; }
  });
  $("chatFileInput")?.addEventListener("change", async e => { const f = e.target.files?.[0]; if (!f) return; const d = await resizeImage(f); if (d) { chatAttach = d; renderAttachPreview(); } e.target.value = ""; });
  $("clearChatBtn")?.addEventListener("click", clearRoomChat);
  $("pmBarCloseBtn")?.addEventListener("click", closePmSession);
  $("minimizedRoomLeaveBtn")?.addEventListener("click", e => {
    e.preventDefault();
    e.stopPropagation();
    const popover = $("vhLeaveConfirmPopover");
    if (popover?.style.display === "block") closeMinimizedLeavePopover();
    else openMinimizedLeavePopover(e.currentTarget);
  });
  $("vhStayInGroupBtn")?.addEventListener("click", closeMinimizedLeavePopover);
  $("vhConfirmLeaveGroupBtn")?.addEventListener("click", leaveRoomCompletely);
  document.addEventListener("click", e => {
    if (!e.target.closest("#vhLeaveConfirmPopover, #minimizedRoomLeaveBtn")) closeMinimizedLeavePopover();
    if (!e.target.closest("#learnerPopover") && !e.target.closest(".strip-gear")) $("learnerPopover")?.classList.remove("open");
    if (!e.target.closest("#statusPopover") && !e.target.closest("#my-strip-tile") && !e.target.closest("#emojiDockBtn") && !e.target.closest("#learnerPopover")) $("statusPopover")?.classList.remove("open");
    if (!e.target.closest("#vhHandPopover") && !e.target.closest("#raiseHandBtn")) $("vhHandPopover")?.classList.remove("open");
    if (!e.target.closest("#emojiPicker") && !e.target.closest("#emojiBtn")) { if ($("emojiPicker")) $("emojiPicker").style.display = "none"; }
    if (!e.target.closest("#chatStickerPicker, #chatStickerBtn, #vhAiBotPopover, #chatAiBtn, #vhAlarmPopover, #chatAlarmBtn")) vhCloseComposerPopovers();
  });
  document.addEventListener("keydown", e => { if (e.key === "Escape") { closeMinimizedLeavePopover(); vhCloseComposerPopovers(); } });
  $("chatMessages")?.addEventListener("click", e => {
    const report = e.target.closest("[data-report-uid]");
    if (!report) return;
    socket?.emit("report", {
      roomId: currentRoomId,
      targetUid: report.dataset.reportUid,
      targetName: report.dataset.reportName,
      text: "Reported from room chat"
    });
    roomToast(`Reported ${report.dataset.reportName || "member"}.`);
  });
  document.querySelectorAll("[data-room-social-tab]").forEach(b => b.addEventListener("click", () => setRoomSocialView(b.dataset.roomSocialTab)));
  document.querySelectorAll('input[name="roomSocialFilter"]').forEach(r => r.addEventListener("change", () => { roomShowingFollowersMode = false; $("roomFollowersBtn")?.classList.remove("active"); roomSocialFilter = r.value; renderRoomSocial(); }));
  $("roomSocialSearch")?.addEventListener("input", e => { roomSocialSearch = e.target.value.toLowerCase(); renderRoomSocial(); });
  $("roomSocialOpenAvatars")?.addEventListener("click", e => {
    const b = e.target.closest("[data-rs-open-sid], [data-rs-open-uid]");
    if (!b) return;
    clearTimeout(roomDmTabClickTimer);
    roomDmTabClickTimer = setTimeout(() => {
      roomDmTabClickTimer = null;
      if (b.dataset.rsOpenUid) {
        const peer = roomOpenDmTabs.find(x => x.kind === "dm" && String(x.uid) === String(b.dataset.rsOpenUid));
        if (peer) openPmSession(peer, "dm");
        return;
      }
      const s = pmSessions[b.dataset.rsOpenSid];
      if (s) openPmSession(s.peer);
    }, VH_DBLCLICK_DELAY);
  });
  $("roomSocialDmForm")?.addEventListener("submit", sendRoomSocialDm);
  $("roomUnfollowYes")?.addEventListener("click", async () => { const uid = roomPendingUnfollowUid; roomPendingUnfollowUid = null; $("roomUnfollowBar").style.display = "none"; if (uid) await unfollowUser(uid); });
  $("roomUnfollowNo")?.addEventListener("click", () => { roomPendingUnfollowUid = null; $("roomUnfollowBar").style.display = "none"; renderRoomSocial(); });
  $("roomSocialList")?.addEventListener("click", e => {
    const mail = e.target.closest("[data-room-mail-uid]");
    if (mail) {
      const row = mail.closest(".social-item")?.querySelector("[data-room-pm]");
      if (row) seatRoomSocialDm(row);
      return;
    }
    const follow = e.target.closest("[data-follow-uid]");
    if (follow) {
      followUser({ uid: follow.dataset.followUid, name: follow.dataset.followName, img: follow.dataset.followImg });
      return;
    }
    const pin = e.target.closest("[data-room-pin]"); if (pin) { togglePinFriend(pin.dataset.roomPin); return; }
    const preview = e.target.closest("[data-preview-room]"); if (preview) { openRoomPreviewModal(preview.dataset.previewRoom); return; }
    const unf = e.target.closest("[data-room-unfollow]"); if (unf) { roomPendingUnfollowUid = unf.dataset.roomUnfollow; $("roomUnfollowText").textContent = `Unfollow ${unf.dataset.roomUnfollowName || "user"}?`; $("roomUnfollowBar").style.display = "flex"; renderRoomSocial(); return; }
    const person = e.target.closest("[data-room-pm]"); if (person) { seatRoomSocialDm(person); return; }
  });
  $("roomSocialChats")?.addEventListener("click", e => {
    const row = e.target.closest("[data-room-open-chat]");
    if (!row) return;
    if (row.dataset.kind === "dm") {
      const peer = allUsersCache.find(user => String(user.uid) === String(row.dataset.uid)) || getMutualFriends().find(friend => String(friend.uid) === String(row.dataset.uid));
      if (peer) openPmSession(peer, "dm");
      return;
    }
    const session = pmSessions[row.dataset.sid];
    if (session) openPmSession(session.peer);
  });
  document.querySelectorAll(".rs-tab").forEach(b => b.addEventListener("click", () => switchSettingsTab(b.dataset.rsTab)));
  $("applyLayoutBtn")?.addEventListener("click", applyLayout);
  $("blockCancelBtn")?.addEventListener("click", () => { pendingBlock = null; $("blockConfirmModal").classList.remove("show"); });
  $("blockOkBtn")?.addEventListener("click", () => { if (pendingBlock) setBlocked(pendingBlock.uid, pendingBlock.name, true); pendingBlock = null; $("blockConfirmModal").classList.remove("show"); });
  $("verifiedUpgradeBtn")?.addEventListener("click", () => { closeModalById("verifiedModal"); openPremiumModal(); });
  $("roomConfirmCancelBtn")?.addEventListener("click", () => { roomConfirmCb = null; $("roomConfirmModal").classList.remove("show"); });
  $("roomConfirmOkBtn")?.addEventListener("click", () => { const cb = roomConfirmCb; roomConfirmCb = null; $("roomConfirmModal").classList.remove("show"); cb?.(); });
  window.addEventListener("resize", () => { closeMinimizedLeavePopover(); updateStageLayout(); });
  syncDeafenUi(); syncSettingsToggles();
}
