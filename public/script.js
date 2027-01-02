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
let pendingUnfollowUid = null, roomPendingUnfollowUid = null, pendingFollowUser = null, roomPendingFollowUser = null, isRoomMinimized = false;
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
let myHandRaised = false, myStatus = "", isDeafened = false, chatAttach = null, chatTypingTimer = null, lastTypingSent = 0, handOrderSeq = 0, handOrderMap = {};
let tileEls = {}, levelRaf = 0, roomConfirmCb = null, pendingBlock = null, appPanelName = "", lastStageKey = "", toastTimer = null, openRoomPopId = null;
const FALLBACK_IMG = "https://i.pravatar.cc/120?img=11";
const EMOJIS = ["😍","🤩","🤣","😂","😮","😱","😭","😡","👏","❤️","🎉","👍","🙏","🔥","💪","😊","🤔","😴","🤝","🎤","❌","✅","⭐","🚀"];
const STATUS_LIST = ["", "AFK", "BRB", "Busy", ".zZ"];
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
function buildRoomCardInnerHtml(r, opts = {}) {
  const full = r.maxUsers > 0 && r.members.length >= r.maxUsers;
  const mine = Boolean(currentUser.uid && r.ownerUid === currentUser.uid);
  const locked = Boolean(r.locked);
  const overflow = Math.max(0, r.members.length - 10);
  let av = r.members.slice(0, 10).map(m => `<div class="member-slot" onclick='openMemberProfilePopover(event,${JSON.stringify(m).replace(/'/g, "&#39;")})'><div class="member-hover-tip"><strong>${escapeHtml(m.name)}</strong><span>Click for more details</span></div><img src="${escapeHtml(m.img)}" class="avatar-img-circle" onerror="this.src='${FALLBACK_IMG}'"/><span class="likes-count">♥ ${m.likes || 0}</span></div>`).join("");
  if (!r.maxUsers && !r.members.length) av = `<div class="unlimited-pill">Unlimited spots open</div>`;
  else if (r.maxUsers > 0) for (let i = r.members.slice(0, 10).length; i < Math.min(r.maxUsers, 10); i++) av += `<div class="avatar-empty"></div>`;
  const micBadge = r.micPerm === "owner" ? `<span class="badge-mic-svg muted">${SVG_STUDIO_MIC_OFF}</span>` : r.micPerm === "roles" ? `<span class="badge-mic-svg roles">${SVG_STUDIO_MIC}</span><span class="badge-bars"><i></i><i></i><i class="off"></i></span>` : `<span class="badge-mic-svg all">${SVG_STUDIO_MIC}</span>`;
  const actionBtn = opts.context === "inside"
    ? `<button type="button" class="btn-join-dashed" disabled>${full ? "This group is full." : `${r.members.length}${r.maxUsers ? ` / ${r.maxUsers}` : ""} active in room`}</button>`
    : `<button type="button" class="btn-join-dashed" data-rc-join="${escapeHtml(r.id)}" ${(locked && !mine) || full ? "disabled" : ""}>${locked && !mine ? "Room locked" : full ? "This group is full." : (r.micPerm === "owner" ? "Join and chat now" : "Join and talk now")}</button>`;
  return `<div><div class="card-header"><div class="card-title-group"><span class="card-logo-wrap">${VH_LOGO_SVG}</span><div><span class="card-lang">${escapeHtml(r.language)}</span><span class="card-level">${escapeHtml(r.level)}</span><span class="card-status-icons">${micBadge}${overflow > 0 ? `<button type="button" class="badge-overflow" onclick="event.stopPropagation();alert('${r.members.length} users inside.');">+${overflow}</button>` : ""}</span>${mine ? `<span class="card-badge-you">Yours</span>` : ""}</div></div><div class="card-actions-right">${mine ? `<button type="button" class="card-edit-btn" data-rc-edit="${escapeHtml(r.id)}" title="Edit Group">${SVG_EDIT}</button>` : ""}<button type="button" class="card-gear-btn" data-rc-gear="${escapeHtml(r.id)}" title="Room Info">${SVG_GEAR}</button></div></div><div class="card-topic">${escapeHtml(r.topic)}</div><div class="avatars-row">${av}</div></div>${actionBtn}`;
}
function openRoomPreviewModal(uid) {
  const room = findUserRoom(uid); if (!room) { alert("User is not in an active room."); return; }
  const card = $("roomPreviewModal")?.querySelector(".preview-room-modal");
  if (!card) return;
  card.innerHTML = `<button type="button" class="btn-close-sm upp-close" aria-label="Close" onclick="closeRoomPreviewModal()">✕</button>${buildRoomCardInnerHtml(room, { context: "preview" })}`;
  card.querySelector("[data-rc-edit]")?.addEventListener("click", () => { closeRoomPreviewModal(); openEditGroupModal(room.id); });
  card.querySelector("[data-rc-gear]")?.addEventListener("click", e => openRoomPopover(e, room.id));
  card.querySelector("[data-rc-join]")?.addEventListener("click", () => { closeRoomPreviewModal(); $("socialPanel")?.classList.remove("open"); syncBodyScrollLock(); joinRoom(room.id); });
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
let sbSelectedDays = 1;
function syncSelfBanDaysUi() {
  sbSelectedDays = Math.max(1, Math.min(7, Number(sbSelectedDays) || 1));
  const fill = $("sbLiquidFill"), label = $("sbDaysLabel"), bar = $("sbLiquidBar"), count = $("sbDaysCount");
  if (fill) fill.style.width = `${(sbSelectedDays / 7) * 100}%`;
  if (label) label.textContent = `${sbSelectedDays} day${sbSelectedDays > 1 ? "s" : ""}`;
  if (count) count.textContent = String(sbSelectedDays);
  if (bar) bar.setAttribute("aria-valuenow", String(sbSelectedDays));
  if ($("sbDaysMinusBtn")) $("sbDaysMinusBtn").disabled = sbSelectedDays <= 1;
  if ($("sbDaysPlusBtn")) $("sbDaysPlusBtn").disabled = sbSelectedDays >= 7;
}
function openSelfBanModal() {
  syncProfileDropdownState(false);
  if (!currentUser.uid) { alert("Please sign in first."); return; }
  generatedSelfBanOtp = null;
  if ($("sbAgreeCheck")) $("sbAgreeCheck").checked = false;
  sbSelectedDays = 1;
  syncSelfBanDaysUi();
  if ($("sbCodeInput")) $("sbCodeInput").value = "";
  if ($("sbCodeStatus")) $("sbCodeStatus").textContent = "";
  if ($("sbSendCodeBtn")) $("sbSendCodeBtn").textContent = "Click here to send the code";
  $("selfBanModal")?.classList.add("show");
}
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
  const tile = $("my-strip-tile"); tile?.classList.toggle("is-muted", !isMicOn); const mi = tile?.querySelector(".strip-muted"); if (mi) mi.style.display = isMicOn ? "none" : "";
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
  const allowBtn = $("inlinePermAllowBtn");
  if (kind === "camera" && isCamOn) {
    $("inlinePermText").textContent = "Stop Camera?";
    if (allowBtn) { allowBtn.textContent = "Turn Off"; allowBtn.className = "btn-danger"; }
    bar.style.display = "flex";
    allowBtn.onclick = () => { hidePermBar(); stopCamera(); resetSpotlightHint(); renderRoomStage(currentRoom()?.members, true); };
    return;
  }
  if (kind === "screen" && isScreenSharing) {
    $("inlinePermText").textContent = "Stop Screen Share?";
    if (allowBtn) { allowBtn.textContent = "Turn Off"; allowBtn.className = "btn-danger"; }
    bar.style.display = "flex";
    allowBtn.onclick = () => { hidePermBar(); stopScreenShare(); resetSpotlightHint(); renderRoomStage(currentRoom()?.members, true); };
    return;
  }
  $("inlinePermText").textContent = kind === "camera" ? "Allow Camera?" : "Share screen and audio?";
  if (allowBtn) { allowBtn.textContent = "Allow"; allowBtn.className = "btn-primary"; }
  bar.style.display = "flex";
  allowBtn.onclick = async () => { hidePermBar(); if (kind === "camera") await toggleCamera(); else await startScreenShare({ audio: true }); };
}
function hidePermBar() { const b = $("inlinePermBar"); if (b) b.style.display = "none"; }
async function toggleCamera() {
  const room = currentRoom();
  if (!isCamOn) {
    if (room && !canUseCam(room)) { alert("Camera is restricted to Owner / Co-Owner."); return; }
    try { localVideoStream = await navigator.mediaDevices.getUserMedia({ video: { width: { ideal: 1280 }, height: { ideal: 720 } } }); } catch (e) { roomToast("Camera blocked."); return; }
    if (isScreenSharing) stopScreenShare();
    isCamOn = true; $("camBtn")?.classList.add("active"); showVideoInSpotlight(localVideoStream, `${currentUser.name} (Camera)`, true);
    const track = localVideoStream.getVideoTracks()[0]; Object.values(peers).forEach(p => p.videoTx?.sender.replaceTrack(track).catch(() => {})); applyBeautyFilter();
    emitMediaState(); syncVideoCallStopBtn(); renderRoomStage(currentRoom()?.members, true);
  } else { stopCamera(); resetSpotlightHint(); }
}
function stopCamera() { hidePermBar(); localVideoStream?.getTracks().forEach(t => t.stop()); localVideoStream = null; isCamOn = false; $("camBtn")?.classList.remove("active"); emitMediaState(); syncVideoCallStopBtn(); renderRoomStage(currentRoom()?.members, true); }
async function startScreenShare(opts = {}) {
  if (isScreenSharing) return true;
  try { screenStream = await navigator.mediaDevices.getDisplayMedia({ video: true, audio: Boolean(opts.audio) }); } catch (e) { roomToast("Screen share cancelled."); return false; }
  if (isCamOn) stopCamera();
  isScreenSharing = true; $("shareBtn")?.classList.add("active"); showVideoInSpotlight(screenStream, `${currentUser.name} (Screen)`, true);
  const vTrack = screenStream.getVideoTracks()[0]; Object.values(peers).forEach(p => p.videoTx?.sender.replaceTrack(vTrack).catch(() => {}));
  emitMediaState(); syncVideoCallStopBtn(); renderRoomStage(currentRoom()?.members, true);
  vTrack.onended = () => { stopScreenShare(); resetSpotlightHint(); }; return true;
}
function stopScreenShare() { hidePermBar(); screenStream?.getTracks().forEach(t => t.stop()); screenStream = null; isScreenSharing = false; $("shareBtn")?.classList.remove("active"); emitMediaState(); syncVideoCallStopBtn(); renderRoomStage(currentRoom()?.members, true); }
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
  hidePermBar();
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

function closeMemberProfileOverlays() {
  document.querySelectorAll(".upp-card-overlay").forEach(el => el.remove());
  $("userProfilePopover")?.classList.remove("open");
}
function openMemberProfilePopover(e, m) {
  e.stopPropagation();
  closeMemberProfileOverlays();
  const isF = myFollowing.some(f => f.uid === m.uid);
  const stats = getUserSocialStats(m);
  const uidVal = m.uid || "GUEST";
  const reportSvg = `<svg viewBox="0 0 24 24" width="10" height="10" fill="none" stroke="currentColor" stroke-width="2.1" aria-hidden="true"><path d="M4 15s1-1 4-1 5 2 8 2 4-1 4-1V3s-1 1-4 1-5-2-8-2-4 1-4 1z"/><line x1="4" y1="22" x2="4" y2="15"/></svg>`;
  const innerHtml = `<button type="button" class="upp-close" id="popCloseBtn" aria-label="Close">✕</button><div class="upp-card-body"><img src="${escapeHtml(m.img || FALLBACK_IMG)}" class="upp-photo" onerror="this.src='${FALLBACK_IMG}'"/><div class="upp-info"><div class="upp-id-row"><span>ID: <strong>${escapeHtml(uidVal.slice(0, 12))}</strong></span><button type="button" class="link-btn" id="popCopyIdBtn">Copy ID</button></div><div class="profile-social-stats">Followers: ${stats.followers} · Friends: ${stats.friends} · Following: ${stats.following}</div><div class="upp-name">${escapeHtml(m.name)}</div><div class="pop-actions-row"><button type="button" class="btn-report-sm" id="popReportBtn">${reportSvg}<span>Report</span></button><button type="button" class="btn-follow-blue ${isF ? "following" : ""}" id="popFBtn">${isF ? "♥ Following" : `${SVG_FOLLOW_HEART}<span>Follow</span>`}</button></div></div></div>`;

  const card = e.currentTarget.closest(".room-card, .preview-room-modal");
  let container;
  if (card) {
    const overlay = document.createElement("div");
    overlay.className = "upp-card-overlay";
    overlay.innerHTML = `<div class="upp-inner-card">${innerHtml}</div>`;
    overlay.addEventListener("click", ev => {
      ev.stopPropagation();
      if (ev.target === overlay) closeMemberProfileOverlays();
    });
    card.appendChild(overlay);
    container = overlay;
  } else {
    const pop = $("userProfilePopover");
    if (!pop) return;
    pop.innerHTML = innerHtml;
    pop.style.transform = "none";
    pop.style.visibility = "hidden";
    pop.classList.add("open");
    const pr = pop.getBoundingClientRect();
    const rect = e.currentTarget.getBoundingClientRect();
    pop.style.top = `${Math.max(12, Math.min(window.innerHeight - pr.height - 12, rect.bottom + 8))}px`;
    pop.style.left = `${Math.max(12, Math.min(window.innerWidth - pr.width - 12, rect.left + rect.width / 2 - pr.width / 2))}px`;
    pop.style.visibility = "visible";
    container = pop;
  }

  container.querySelector("#popCloseBtn")?.addEventListener("click", closeMemberProfileOverlays);
  container.querySelector("#popCopyIdBtn")?.addEventListener("click", () => copyText(uidVal));
  container.querySelector("#popReportBtn")?.addEventListener("click", () => { closeMemberProfileOverlays(); roomToast(`Reported ${m.name}.`); });
  const fBtn = container.querySelector("#popFBtn");
  fBtn?.addEventListener("click", async () => {
    if (!currentUser.uid) { roomToast("Please sign in to follow users."); return; }
    if (!m.uid) { roomToast("Guest users cannot be followed."); return; }
    if (m.uid === currentUser.uid) { roomToast("You cannot follow yourself."); return; }
    const already = myFollowing.some(f => f.uid === m.uid);
    if (already) {
      await unfollowUser(m.uid);
      fBtn.innerHTML = `${SVG_FOLLOW_HEART}<span>Follow</span>`;
      fBtn.classList.remove("following");
    } else {
      await followUser(m);
      if (myFollowing.some(f => f.uid === m.uid)) {
        fBtn.textContent = "♥ Following";
        fBtn.classList.add("following");
      }
    }
  });
}
function openRoomPopover(e, id) {
  e.stopPropagation(); const pop = $("roomInfoPopover");
  if (pop.classList.contains("open") && openRoomPopId === String(id)) { pop.classList.remove("open"); openRoomPopId = null; return; }
  const r = rooms.find(x => String(x.id) === String(id)); if (!r) return; openRoomPopId = String(id);
  pop.innerHTML = `<div class="rip-header"><img src="${escapeHtml(r.ownerImg)}" class="rip-avatar" onerror="this.src='${FALLBACK_IMG}'"/><div><strong>${escapeHtml(r.owner)}</strong><div style="font-size:11px;color:#7dd3fc;">Owner</div></div></div><div class="rip-row"><span>Language:</span><strong>${escapeHtml(r.language)}</strong></div><div class="rip-row"><span>Level:</span><strong>${escapeHtml(r.level)}</strong></div><div class="rip-row"><span>Capacity:</span><strong>${r.maxUsers || "Unlimited"}</strong></div><div class="rip-row"><span>Members:</span><strong>${r.members.length}</strong></div>`;
  pop.style.visibility = "hidden"; pop.classList.add("open"); const pr = pop.getBoundingClientRect(); pop.style.visibility = "visible";
  const rect = e.currentTarget.getBoundingClientRect(); pop.style.top = `${Math.max(12, Math.min(window.innerHeight - pr.height - 12, rect.bottom + 8))}px`; pop.style.left = `${Math.max(12, Math.min(window.innerWidth - pr.width - 12, rect.right - pr.width))}px`;
}

function closeRoomAppSubpanel() {
  $("appSubpanel").style.display = "none";
  $("ytSearchContainer").style.display = "none";
  if ($("appStorePanel")) $("appStorePanel").style.display = "none";
  $("appsGridMenu").style.display = "block";
  appPanelName = "";
}
const ytFilters = { noShorts: true, eduOnly: false, noEnt: false, safe18: true, noGaming: false, noMusic: false, lectureMode: false, cleanMode: true };
const YT_FILTER_META = [
  { key: "noShorts", label: "Block Shorts", sub: "Hide #shorts & vertical clips" },
  { key: "eduOnly", label: "Education Only", sub: "Prioritize tutorials & lessons" },
  { key: "noEnt", label: "Block Entertainment", sub: "Hide vlogs, pranks & comedy" },
  { key: "safe18", label: "Block 18+ Content", sub: "Strict safe-search filter" },
  { key: "noGaming", label: "Block Gaming", sub: "Hide gameplay & stream clips" },
  { key: "noMusic", label: "Block Music Videos", sub: "Keep focus on spoken content" },
  { key: "lectureMode", label: "Lecture / Study Mode", sub: "Boost courses & explanations" },
  { key: "cleanMode", label: "Clean Player", sub: "Hide distracting suggestions" }
];
const ytSearchCache = new Map();
let ytCurrentQuery = "";
let ytActiveVideo = null;

function extractYoutubeVideoId(input) {
  const s = String(input || "").trim();
  const m = s.match(/(?:youtube\.com\/(?:watch\?v=|embed\/|shorts\/|live\/)|youtu\.be\/)([A-Za-z0-9_-]{11})/);
  return m ? m[1] : null;
}

function filterYtResults(list) {
  const entWords = /\b(prank|tiktok|roast|meme|comedy|trailer|vlog)\b/i;
  const gamingWords = /\b(gaming|fortnite|pubg|minecraft|gta|valorant|gameplay|walkthrough)\b/i;
  const musicWords = /\b(official video|mv|song|jukebox|lofi|remix|audio|lyrical|unplugged)\b/i;
  const adultWords = /\b(18\+|nsfw|sexy|hot|uncensored|explicit|xxx)\b/i;
  return (list || []).filter(v => {
    const t = String(v.title || "");
    if (ytFilters.noShorts && /#?shorts?\b/i.test(t)) return false;
    if (ytFilters.noEnt && entWords.test(t)) return false;
    if (ytFilters.noGaming && gamingWords.test(t)) return false;
    if (ytFilters.noMusic && musicWords.test(t)) return false;
    if (ytFilters.safe18 && adultWords.test(t)) return false;
    return true;
  });
}

function renderYtSidebarFilters() {
  const box = $("ytSidebarFilters");
  if (!box) return;
  box.innerHTML = YT_FILTER_META.map(f => `
    <div class="yt-filter-row">
      <div>
        <div style="font-weight:500;">${f.label}</div>
        <div class="yt-filter-sub">${f.sub}</div>
      </div>
      <label class="tgl"><input type="checkbox" data-ytsf="${f.key}" ${ytFilters[f.key] ? "checked" : ""}/><span class="tgl-slider"></span></label>
    </div>`).join("");
  box.querySelectorAll("[data-ytsf]").forEach(inp => {
    inp.onchange = () => {
      ytFilters[inp.dataset.ytsf] = Boolean(inp.checked);
      if (ytCurrentQuery) runCenterYoutubeSearch(ytCurrentQuery);
      else renderCenterYoutubeStage();
    };
  });
}

async function runCenterYoutubeSearch(rawQuery) {
  const q = String(rawQuery || "").trim();
  if (!q) return;
  const directId = extractYoutubeVideoId(q);
  if (directId) {
    ytActiveVideo = { videoId: directId, title: "YouTube Video" };
    myYtVideo = ytActiveVideo;
    if ($("stopYtBtn")) $("stopYtBtn").style.display = "flex";
    socket?.emit("yt-stream-update", { roomId: currentRoomId, video: ytActiveVideo });
    renderCenterYoutubeStage();
    return;
  }
  let effective = q;
  if (ytFilters.eduOnly) effective += " education tutorial";
  if (ytFilters.lectureMode) effective += " lecture course";
  if (ytFilters.noShorts) effective += " -shorts";
  ytCurrentQuery = q;
  const cacheKey = effective.toLowerCase();
  let vids = ytSearchCache.get(cacheKey);
  if (!vids) {
    vids = await (await fetch(`/api/yt-search?q=${encodeURIComponent(effective)}`)).json().catch(() => []);
    if (Array.isArray(vids)) ytSearchCache.set(cacheKey, vids);
  }
  ytSearchResults = filterYtResults(Array.isArray(vids) ? vids : []);
  renderCenterYoutubeStage();
}

function renderCenterYoutubeStage() {
  if (!$("spotlightArea")) return;
  closeTilePhotoPreview(); chessGame = null; isGameActive = true; syncGameStopBtn();
  const v = ytActiveVideo;
  const playerHtml = v
    ? `<div class="vh-yt-player-wrap"><iframe style="width:100%;height:100%;border:none;" src="https://www.youtube-nocookie.com/embed/${encodeURIComponent(v.videoId)}?autoplay=1&rel=0" allow="autoplay; encrypted-media" allowfullscreen></iframe></div>`
    : "";
  const gridHtml = (v && ytFilters.cleanMode && !ytSearchResults.length) ? "" : ytSearchResults.length
    ? `<div class="vh-yt-grid">${ytSearchResults.map((item, idx) => `<button type="button" class="vh-yt-card" data-cy-idx="${idx}"><img src="${escapeHtml(item.thumbnail || "")}" alt="" loading="lazy"/><div class="vh-yt-card-title">${escapeHtml(item.title || "Video")}</div></button>`).join("")}</div>`
    : `<div style="text-align:center;color:#94a3b8;padding:24px;font-size:13px;">Search any topic or paste a YouTube link above to watch anonymously without distractions.</div>`;

  $("spotlightArea").innerHTML = `
    <div class="vh-yt-stage">
      <div class="vh-yt-header">
        <div class="vh-yt-brand">
          <svg viewBox="0 0 28 20" width="26" height="18" aria-hidden="true"><rect x="0.5" y="0.5" width="27" height="19" rx="5" fill="#FF0000"/><polygon points="11,5.5 20,10 11,14.5" fill="#FFFFFF"/></svg>
          <span>YouTube</span>
        </div>
        <form class="vh-yt-search-form" id="centerYtForm">
          <input type="text" id="centerYtInput" value="${escapeHtml(ytCurrentQuery)}" placeholder="Search YouTube or paste YouTube URL..." autocomplete="off" />
          <button type="submit" aria-label="Search">🔍</button>
        </form>
        <button type="button" class="btn-close-sm" onclick="stopMyYoutubeStream();stopActiveGame()">✕</button>
      </div>
      <div class="vh-yt-body thin-scroll">
        ${playerHtml}
        ${gridHtml}
      </div>
    </div>`;

  $("centerYtForm").onsubmit = e => { e.preventDefault(); runCenterYoutubeSearch($("centerYtInput")?.value || ""); };
  document.querySelectorAll("[data-cy-idx]").forEach(b => {
    b.onclick = () => {
      const item = ytSearchResults[Number(b.dataset.cyIdx)];
      if (!item) return;
      ytActiveVideo = item;
      myYtVideo = item;
      if ($("stopYtBtn")) $("stopYtBtn").style.display = "flex";
      socket?.emit("yt-stream-update", { roomId: currentRoomId, video: item });
      renderCenterYoutubeStage();
    };
  });
}

function openYoutubeSearch() {
  $("appsGridMenu").style.display = "none";
  $("appSubpanel").style.display = "none";
  if ($("appStorePanel")) $("appStorePanel").style.display = "none";
  $("ytSearchContainer").style.display = "flex";
  appPanelName = "youtube";
  renderYtSidebarFilters();
  renderCenterYoutubeStage();
}

/* ==========================================================================
   APP STORE CATALOG (ALL 60+ GAMES — Ludo, Rummy, Cricket, Chess at Top)
   ========================================================================== */
const APP_STORE_GAMES = [
  // Top Priority Games
  { id: "subway-surfers", name: "Subway Surfers", icon: "🏃", bg: "linear-gradient(135deg,#0ea5e9,#facc15)", engine: "subway", isNew: true },
  { id: "ludo-pro", name: "Ludo Pro", icon: "🎲", bg: "linear-gradient(135deg,#ef4444,#eab308)", engine: "ludo", isNew: true },
  { id: "ludo-arena", name: "Ludo Arena", icon: "🎯", bg: "linear-gradient(135deg,#3b82f6,#ef4444)", engine: "ludo", isNew: true },
  { id: "lud-0", name: "LUD-0", icon: "♟️", bg: "linear-gradient(135deg,#1e293b,#dc2626)", engine: "ludo" },
  { id: "rummy", name: "Rummy", icon: "🃏", bg: "linear-gradient(135deg,#0f766e,#10b981)", engine: "rummy", isNew: true },
  { id: "cricket", name: "Cricket", icon: "🏏", bg: "linear-gradient(135deg,#16a34a,#15803d)", engine: "cricket", isNew: true },
  { id: "chess", name: "Chess", icon: "♞", bg: "linear-gradient(135deg,#629924,#3d6e12)", engine: "chess" },
  { id: "card-s", name: "Card-s", icon: "♠️", bg: "linear-gradient(135deg,#2563eb,#1d4ed8)", engine: "rummy", isNew: true },
  { id: "uno", name: "UNO", icon: "🎴", bg: "linear-gradient(135deg,#dc2626,#f59e0b)", engine: "uno" },
  { id: "blackjack", name: "Xì Dách - Blackjack", icon: "🂡", bg: "linear-gradient(135deg,#065f46,#047857)", engine: "blackjack", isNew: true },
  { id: "pixel-poker", name: "Pixel Poker", icon: "♥️", bg: "linear-gradient(135deg,#15803d,#0f172a)", engine: "blackjack", isNew: true },
  { id: "tien-len", name: "Tiến Lên", icon: "♦️", bg: "linear-gradient(135deg,#991b1b,#dc2626)", engine: "uno", isNew: true },
  { id: "carrom", name: "Carrom Board", icon: "🎯", bg: "linear-gradient(135deg,#b45309,#78350f)", engine: "carrom", isNew: true },
  { id: "8-ball-pool", name: "8 Ball Pool", icon: "🎱", bg: "linear-gradient(135deg,#0369a1,#1e3a8a)", engine: "carrom", isNew: true },
  // Board, Strategy & Party Games from App Store
  { id: "16-guti", name: "16 Guti", icon: "⚫", bg: "linear-gradient(135deg,#b91c1c,#1f2937)", engine: "ttt", isNew: true },
  { id: "3-guti", name: "3 Guti", icon: "🔴", bg: "linear-gradient(135deg,#dc2626,#0f172a)", engine: "ttt", isNew: true },
  { id: "neon-ttt", name: "Neon Tic Tac Toe", icon: "✕○", bg: "linear-gradient(135deg,#0ea5e9,#ec4899)", engine: "ttt" },
  { id: "pixel-caro", name: "Pixel Caro - Gomoku", icon: "✖", bg: "linear-gradient(135deg,#3b82f6,#1e293b)", engine: "ttt", isNew: true },
  { id: "pixel-mines", name: "Pixel Mines", icon: "💣", bg: "linear-gradient(135deg,#475569,#dc2626)", engine: "mines", isNew: true },
  { id: "pixel-snake", name: "Pixel Snake", icon: "🐍", bg: "linear-gradient(135deg,#16a34a,#064e3b)", engine: "snake", isNew: true },
  { id: "truth-dare", name: "Truth or Dare Wheel", icon: "🎡", bg: "linear-gradient(135deg,#ef4444,#22c55e)", engine: "wheel" },
  { id: "topic-roulette", name: "Topic Roulette", icon: "🧭", bg: "linear-gradient(135deg,#4f46e5,#6366f1)", engine: "wheel" },
  { id: "talk-topics", name: "Talk Topics", icon: "💬", bg: "linear-gradient(135deg,#6366f1,#8b5cf6)", engine: "wheel" },
  { id: "who-am-i", name: "Who Am I?", icon: "❓", bg: "linear-gradient(135deg,#111827,#374151)", engine: "quiz" },
  { id: "knowledge-kombat", name: "Knowledge Kombat", icon: "⚡", bg: "linear-gradient(135deg,#7c3aed,#2563eb)", engine: "quiz", isNew: true },
  { id: "odd-one-out", name: "Odd One Out", icon: "🧩", bg: "linear-gradient(135deg,#0284c7,#f97316)", engine: "quiz", isNew: true },
  { id: "sketch-guess", name: "Sketch & Guess", icon: "✏️", bg: "linear-gradient(135deg,#6366f1,#ec4899)", engine: "sketch", isNew: true },
  { id: "word-chain", name: "Nối Từ - Word Chain", icon: "🔗", bg: "linear-gradient(135deg,#0ea5e9,#f97316)", engine: "word" },
  { id: "scrabble-0", name: "Scrabble-0", icon: "🔤", bg: "linear-gradient(135deg,#065f46,#d97706)", engine: "word" },
  { id: "buzzword", name: "BuzzWord Cipher", icon: "⚡", bg: "linear-gradient(135deg,#ec4899,#eab308)", engine: "word", isNew: true },
  { id: "jklm", name: "JKLM", icon: "💣", bg: "linear-gradient(135deg,#1e1b4b,#4338ca)", engine: "word", isNew: true },
  { id: "pixel-link", name: "Pixel Link", icon: "🐱", bg: "linear-gradient(135deg,#f59e0b,#ef4444)", engine: "memory", isNew: true },
  { id: "mind-match", name: "Mind-Match", icon: "🧠", bg: "linear-gradient(135deg,#8b5cf6,#6366f1)", engine: "memory" },
  { id: "spot-diff", name: "Spot the Difference", icon: "🏠", bg: "linear-gradient(135deg,#38bdf8,#10b981)", engine: "memory", isNew: true },
  { id: "dice-tycoon", name: "Dice Tycoon", icon: "🎲", bg: "linear-gradient(135deg,#1d4ed8,#475569)", engine: "dice", isNew: true },
  { id: "bau-cua", name: "Bầu Cua Tôm Cá", icon: "🦀", bg: "linear-gradient(135deg,#b91c1c,#f59e0b)", engine: "dice", isNew: true },
  { id: "serpent-cliff", name: "Serpent and Cliff", icon: "🪜", bg: "linear-gradient(135deg,#064e3b,#eab308)", engine: "dice", isNew: true },
  { id: "monopoly", name: "Monopoly Game", icon: "🎩", bg: "linear-gradient(135deg,#dc2626,#1e293b)", engine: "dice", isNew: true },
  { id: "moonbase-mole", name: "Moonbase Mole", icon: "🤖", bg: "linear-gradient(135deg,#dc2626,#1e293b)", engine: "mines", isNew: true },
  { id: "werewolf", name: "Werewolf", icon: "🐺", bg: "linear-gradient(135deg,#1e293b,#f59e0b)", engine: "quiz", isNew: true },
  { id: "among-v", name: "Among V", icon: "🛸", bg: "linear-gradient(135deg,#2563eb,#0f172a)", engine: "quiz", isNew: true },
  { id: "moto-rush", name: "Moto Rush: 4 Lane", icon: "🏍️", bg: "linear-gradient(135deg,#dc2626,#111827)", engine: "dice" },
  { id: "pixel-loto", name: "Pixel Lô Tô", icon: "🎱", bg: "linear-gradient(135deg,#7e22ce,#ec4899)", engine: "dice", isNew: true },
  { id: "o-an-quan", name: "Ô Ăn Quan", icon: "🪨", bg: "linear-gradient(135deg,#581c87,#b45309)", engine: "dice", isNew: true },
  { id: "pixel-fishing", name: "Pixel Fishing", icon: "🐟", bg: "linear-gradient(135deg,#0284c7,#f97316)", engine: "dice", isNew: true },
  { id: "say-it-not", name: "Say It Not", icon: "🗣️", bg: "linear-gradient(135deg,#f97316,#1e293b)", engine: "wheel" },
  { id: "prop-hunt", name: "Prop Hunt", icon: "🔍", bg: "linear-gradient(135deg,#0369a1,#b45309)", engine: "quiz" },
  { id: "heart-parade", name: "Heart Parade", icon: "💕", bg: "linear-gradient(135deg,#ec4899,#f43f5e)", engine: "memory", isNew: true },
  { id: "bouncy-heads", name: "Bouncy Heads", icon: "⚽", bg: "linear-gradient(135deg,#dc2626,#16a34a)", engine: "cricket", isNew: true },
  { id: "pixel-football", name: "Pixel Football", icon: "🥅", bg: "linear-gradient(135deg,#15803d,#064e3b)", engine: "cricket", isNew: true },
  { id: "clue-grid", name: "Clue Grid Live", icon: "🟩", bg: "linear-gradient(135deg,#10b981,#ef4444)", engine: "mines" },
  { id: "pixel-turf", name: "Pixel Turf", icon: "🏃", bg: "linear-gradient(135deg,#f97316,#3b82f6)", engine: "ttt", isNew: true },
  { id: "pixel-blast", name: "Pixel Blast", icon: "💥", bg: "linear-gradient(135deg,#f59e0b,#1e293b)", engine: "mines", isNew: true },
  { id: "super-dash", name: "Super Dash Bros", icon: "🍄", bg: "linear-gradient(135deg,#2563eb,#ef4444)", engine: "dice" },
  { id: "co-ca-ngua", name: "Cờ Cá Ngựa - Ludo", icon: "🐴", bg: "linear-gradient(135deg,#dc2626,#f43f5e)", engine: "ludo", isNew: true },
  { id: "pixel-farm", name: "Pixel Farm", icon: "🌾", bg: "linear-gradient(135deg,#16a34a,#0ea5e9)", engine: "memory", isNew: true },
  { id: "co-vay", name: "Cờ Vây - Go", icon: "⚪", bg: "linear-gradient(135deg,#d97706,#1e293b)", engine: "ttt", isNew: true },
  { id: "xiangqi", name: "Cờ Tướng - Xiangqi", icon: "帥", bg: "linear-gradient(135deg,#b45309,#fef3c7)", engine: "chess", isNew: true },
  { id: "pomodoro", name: "Pomodoro", icon: "🍅", bg: "linear-gradient(135deg,#dc2626,#991b1b)", engine: "wheel" },
  { id: "rota-gravity", name: "ROTA: Bend Gravity", icon: "🌀", bg: "linear-gradient(135deg,#0ea5e9,#10b981)", engine: "mines" },
  { id: "hook-havoc", name: "Hook Havoc", icon: "🪝", bg: "linear-gradient(135deg,#6366f1,#f59e0b)", engine: "carrom", isNew: true },
  { id: "jamhero", name: "JamHero", icon: "🎵", bg: "linear-gradient(135deg,#06b6d4,#ec4899)", engine: "wheel" },
  { id: "fruit-slice", name: "Fruit Slice", icon: "🍉", bg: "linear-gradient(135deg,#16a34a,#f97316)", engine: "carrom" },
  { id: "bubble-shooter", name: "Bubble Shooter", icon: "🫧", bg: "linear-gradient(135deg,#3b82f6,#ec4899)", engine: "memory" },
  { id: "chameleons", name: "Chameleons", icon: "🦎", bg: "linear-gradient(135deg,#10b981,#3b82f6)", engine: "quiz", isNew: true }
];

function openAppStoreTab() {
  const tab = $("rtAppStoreTab");
  if (tab) tab.style.display = "flex";
  switchRoomSidebar("appstore");
  openAppStorePanel();
}
function closeAppStoreTab() {
  const tab = $("rtAppStoreTab");
  if (tab) tab.style.display = "none";
  switchRoomSidebar("apps");
  closeRoomAppSubpanel();
}
function openAppStorePanel() {
  $("appsGridMenu").style.display = "none";
  $("ytSearchContainer").style.display = "none";
  $("appSubpanel").style.display = "none";
  const panel = $("appStorePanel");
  if (!panel) return;
  panel.style.display = "flex";
  appPanelName = "appstore";
  renderAppStoreGrid("");
  const inp = $("appStoreSearchInput");
  if (inp) {
    inp.value = "";
    inp.oninput = e => renderAppStoreGrid(e.target.value);
  }
}
function renderAppStoreGrid(query) {
  const grid = $("appStoreGrid");
  if (!grid) return;
  const q = String(query || "").trim().toLowerCase();
  const list = q ? APP_STORE_GAMES.filter(g => g.name.toLowerCase().includes(q)) : APP_STORE_GAMES;
  grid.innerHTML = list.length ? list.map(g => `
    <button type="button" class="appstore-item" data-as-game="${escapeHtml(g.id)}">
      ${g.isNew ? `<span class="appstore-new">New</span>` : ""}
      <span class="appstore-item-ico" style="background:${g.bg};">${g.icon}</span>
      <span class="appstore-item-name">${escapeHtml(g.name)}</span>
    </button>`).join("") : `<div style="grid-column:1/-1;text-align:center;color:#94a3b8;padding:20px;font-size:12px;">No apps found.</div>`;
  grid.querySelectorAll("[data-as-game]").forEach(btn => {
    btn.onclick = () => launchAppStoreGame(btn.dataset.asGame);
  });
}
function launchAppStoreGame(gameId) {
  const g = APP_STORE_GAMES.find(x => x.id === gameId) || APP_STORE_GAMES[0];
  if (g.engine === "chess") { openChessSetupPanel(); return; }
  if (g.engine === "subway") return launchSubwaySurfersGame(g.name);
  if (g.engine === "ludo") return launchLudoGame(g.name);
  if (g.engine === "rummy") return launchRummyOnlineGame(g.name);
  if (g.engine === "uno" || g.engine === "blackjack") return launchCardGame(g.name, g.engine);
  if (g.engine === "cricket") return launchCricketGame(g.name);
  if (g.engine === "ttt") return launchTicTacToeGame(g.name);
  if (g.engine === "mines") return launchMinesGame(g.name);
  if (g.engine === "snake") return launchSnakeGame(g.name);
  if (g.engine === "sketch") return launchSketchGame(g.name);
  if (g.engine === "word") return launchWordChainGame(g.name);
  if (g.engine === "memory") return launchMemoryGame(g.name);
  if (g.engine === "wheel") return launchWheelGame(g.name);
  if (g.engine === "quiz") return launchQuizGame(g.name);
  if (g.id === "serpent-cliff") return launchSnakesAndLaddersGame(g.name);
  if (g.id === "moto-rush" || g.id === "super-dash") return launchCarDriveGame(g.name);
  return launchDiceOrArcadeGame(g.name, g.icon);
}

function launchSubwaySurfersGame(title = "Subway Surfers") {
  gameStageShell(`🏃 ${escapeHtml(title)}`, `
    <canvas id="subCanvas" width="340" height="280" style="background:#0f172a;border-radius:10px;margin:0 auto;display:block;border:2px solid #facc15;"></canvas>
    <div style="display:flex;justify-content:center;gap:10px;">
      <button type="button" class="btn-glass" id="subLeftBtn">◀ Left</button>
      <button type="button" class="btn-primary" id="subJumpBtn">▲ Jump / Run</button>
      <button type="button" class="btn-glass" id="subRightBtn">Right ▶</button>
    </div>`);
  const cv = $("subCanvas"), ctx = cv.getContext("2d");
  let lane = 1, trainLane = 0, trainY = 10, coinLane = 2, coinY = 40, coins = 0, jumping = false;
  const draw = () => {
    ctx.fillStyle = "#111827"; ctx.fillRect(0, 0, 340, 280);
    // 3 Tracks
    [56, 170, 284].forEach(x => {
      ctx.strokeStyle = "#475569"; ctx.lineWidth = 3;
      ctx.beginPath(); ctx.moveTo(x - 16, 0); ctx.lineTo(x - 16, 280); ctx.moveTo(x + 16, 0); ctx.lineTo(x + 16, 280); ctx.stroke();
    });
    // Train
    ctx.fillStyle = "#dc2626"; ctx.fillRect(trainLane * 113 + 32, trainY, 48, 68);
    ctx.fillStyle = "#fde047"; ctx.fillRect(trainLane * 113 + 38, trainY + 54, 14, 8); ctx.fillRect(trainLane * 113 + 60, trainY + 54, 14, 8);
    // Coin
    ctx.fillStyle = "#facc15"; ctx.beginPath(); ctx.arc(coinLane * 113 + 56, coinY, 10, 0, Math.PI * 2); ctx.fill();
    // Runner
    ctx.fillStyle = jumping ? "#38bdf8" : "#22c55e";
    ctx.beginPath(); ctx.arc(lane * 113 + 56, jumping ? 205 : 230, 16, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = "#fff"; ctx.font = "bold 13px Inter,sans-serif"; ctx.fillText(`Coins: ${coins}`, 10, 20);
  };
  const step = () => {
    trainY += 32; coinY += 28;
    if (coinY > 205 && coinY < 250 && coinLane === lane) { coins += 5; coinY = 0; coinLane = Math.floor(Math.random() * 3); }
    if (trainY > 175 && trainY < 255 && trainLane === lane && !jumping) { roomToast(`Caught! Coins: ${coins}`); coins = 0; trainY = 0; }
    if (trainY > 280) { trainY = 0; trainLane = Math.floor(Math.random() * 3); }
    if (coinY > 280) { coinY = 0; coinLane = Math.floor(Math.random() * 3); }
    jumping = false;
    draw();
  };
  $("subLeftBtn").onclick = () => { lane = Math.max(0, lane - 1); step(); };
  $("subRightBtn").onclick = () => { lane = Math.min(2, lane + 1); step(); };
  $("subJumpBtn").onclick = () => { jumping = true; step(); };
  draw();
}

function launchRummyOnlineGame(title = "Rummy Online") {
  const suits = ["♠","♥","♦","♣"], ranks = ["A","2","3","4","5","6","7","8","9","10","J","Q","K"];
  const deck = [];
  suits.forEach(s => ranks.forEach(r => deck.push({ s, r, red: s === "♥" || s === "♦", val: r === "A" ? 1 : ["J","Q","K"].includes(r) ? 10 : Number(r), rankIdx: ranks.indexOf(r) })));
  deck.sort(() => Math.random() - 0.5);
  let hand = deck.splice(0, 13);
  let openCard = deck.pop();
  let pickedIdx = null, drawnThisTurn = false, playerCount = 4, activeSeat = 0, dragIdx = null;
  const roomNames = (currentRoom()?.members || []).filter(m => !isMeMember(m)).map(m => ({ name: m.name, img: m.img || FALLBACK_IMG }));
  const bots = [
    { name: roomNames[0]?.name || "Vikram S.", img: roomNames[0]?.img || FALLBACK_IMG, score: 42 },
    { name: roomNames[1]?.name || "Priya M.", img: roomNames[1]?.img || FALLBACK_IMG, score: 38 },
    { name: roomNames[2]?.name || "Rohit K.", img: roomNames[2]?.img || FALLBACK_IMG, score: 51 },
    { name: roomNames[3]?.name || "Ananya R.", img: roomNames[3]?.img || FALLBACK_IMG, score: 46 },
    { name: roomNames[4]?.name || "Neha P.", img: roomNames[4]?.img || FALLBACK_IMG, score: 44 }
  ];
  let status = "Draw from Close/Open Deck · Drag cards to swipe & reorder!";
  const groupHand = () => {
    const groups = [];
    for (let i = 0; i < hand.length; i += 3) {
      const slice = hand.slice(i, i + 3);
      const sameRank = slice.length >= 3 && slice.every(c => c.r === slice[0].r);
      const sameSuit = slice.length >= 3 && slice.every(c => c.s === slice[0].s);
      const sorted = slice.slice().sort((a, b) => a.rankIdx - b.rankIdx);
      const seq = sameSuit && sorted.every((c, idx) => idx === 0 || c.rankIdx === sorted[idx - 1].rankIdx + 1);
      groups.push({ cards: slice, label: seq ? "✓ Sequence" : sameRank ? "✓ Set" : "✕ Invalid", valid: seq || sameRank });
    }
    return groups;
  };
  const runBotTurns = () => {
    let step = 1;
    const nextBot = () => {
      if (!isGameActive || step >= playerCount) {
        activeSeat = 0;
        status = "Your Turn! Draw a card or swipe cards to arrange.";
        render();
        return;
      }
      activeSeat = step;
      const b = bots[step - 1];
      if (deck.length > 2) {
        openCard = deck.pop();
        b.score = Math.max(12, b.score + Math.floor(Math.random() * 5) - 3);
      }
      status = `${b.name} played ${openCard.r}${openCard.s}`;
      render();
      step++;
      setTimeout(nextBot, 450);
    };
    setTimeout(nextBot, 380);
  };
  const render = () => {
    closeTilePhotoPreview(); chessGame = null; isGameActive = true; syncGameStopBtn();
    const myScore = hand.reduce((a, c) => a + c.val, 0);
    const activeBots = bots.slice(0, playerCount - 1);
    const groups = groupHand();
    $("spotlightArea").innerHTML = `
      <div class="rummy-arena">
        <div class="rummy-top-bar">
          <div style="display:flex;gap:4px;">
            ${[2,4,6].map(n => `<button type="button" class="btn-glass" data-rp="${n}" style="padding:3px 8px;font-size:10.5px;${playerCount===n?"border-color:#facc15;color:#facc15;":""}">${n}P</button>`).join("")}
          </div>
          <div class="rummy-title-gold">${escapeHtml(title)}</div>
          <button type="button" class="btn-close-sm" onclick="stopActiveGame()">✕</button>
        </div>
        <div class="rummy-seats-top">
          ${activeBots.map((b, bi) => `<div class="rummy-seat ${activeSeat===bi+1?"active":""}"><img src="${escapeHtml(b.img)}" onerror="this.src='${FALLBACK_IMG}'"/><div><div><strong>${escapeHtml(b.name)}</strong></div><div style="color:#fde047;">Score: ${b.score}</div></div></div>`).join("")}
        </div>
        <div class="rummy-felt-oval">
          <div class="rummy-decks-row">
            <div class="rummy-deck-box"><button type="button" class="rummy-card-back" id="rmOpenDeck">R</button><span>CLOSE DECK</span></div>
            <div class="rummy-deck-box"><button type="button" class="play-card-btn ${openCard.red?"red":""}" id="rmDiscardDeck"><span>${openCard.r}</span><span>${openCard.s}</span></button><span>OPEN DECK</span></div>
            <div class="rummy-deck-box"><button type="button" class="rummy-finish-slot" id="rmFinishBtn">SWIPE / CLICK TO FINISH</button><span>DECLARE</span></div>
          </div>
          <div class="rummy-groups-row">
            ${groups.map((grp, gi) => `
              <div class="rummy-meld-group">
                <div class="rummy-meld-cards">
                  ${grp.cards.map((c, ci) => {
                    const realIdx = gi * 3 + ci;
                    return `<button type="button" draggable="true" class="play-card-btn ${c.red?"red":""} ${pickedIdx===realIdx?"picked":""}" data-rc="${realIdx}"><span>${c.r}</span><span>${c.s}</span></button>`;
                  }).join("")}
                </div>
                <span class="rummy-meld-tag ${grp.valid?"":"invalid"}">${grp.label}</span>
              </div>`).join("")}
          </div>
        </div>
        <div class="rummy-bottom-bar">
          <div class="rummy-seat ${activeSeat===0?"active":""}"><img src="${escapeHtml(currentUser.img || FALLBACK_IMG)}" onerror="this.src='${FALLBACK_IMG}'"/><div><div><strong>${escapeHtml(currentUser.name || "YOU")}</strong></div><div style="color:#fde047;">Score: ${myScore} · ${escapeHtml(status)}</div></div></div>
          <div class="rummy-actions-btns">
            <button type="button" class="btn-rummy-drop" id="rmDropBtn">DROP</button>
            <button type="button" class="btn-rummy-sort" id="rmSortBtn">SORT</button>
          </div>
        </div>
      </div>`;
    document.querySelectorAll("[data-rp]").forEach(b => { b.onclick = () => { playerCount = Number(b.dataset.rp); render(); }; });
    $("rmOpenDeck").onclick = () => {
      if (activeSeat !== 0) return;
      if (drawnThisTurn || !deck.length) { roomToast("Swipe or click a card to discard!"); return; }
      hand.push(deck.pop()); drawnThisTurn = true; status = "Select or drag a card to discard"; render();
    };
    $("rmDiscardDeck").onclick = () => {
      if (activeSeat !== 0) return;
      if (drawnThisTurn) {
        if (pickedIdx === null) { roomToast("Select a card from your hand to discard"); return; }
        openCard = hand.splice(pickedIdx, 1)[0]; pickedIdx = null; drawnThisTurn = false; runBotTurns();
      } else {
        hand.push(openCard); openCard = deck.pop() || openCard; drawnThisTurn = true; status = "Picked open card! Now discard 1 card."; render();
      }
    };
    document.querySelectorAll("[data-rc]").forEach(b => {
      const idx = Number(b.dataset.rc);
      b.ondragstart = () => { dragIdx = idx; };
      b.ondragover = e => e.preventDefault();
      b.ondrop = e => {
        e.preventDefault();
        if (dragIdx === null || dragIdx === idx) return;
        const [moved] = hand.splice(dragIdx, 1);
        hand.splice(idx, 0, moved);
        dragIdx = null;
        render();
      };
      b.onclick = () => {
        if (activeSeat !== 0) return;
        if (drawnThisTurn) {
          openCard = hand.splice(idx, 1)[0]; pickedIdx = null; drawnThisTurn = false; runBotTurns();
        } else {
          pickedIdx = pickedIdx === idx ? null : idx; render();
        }
      };
    });
    $("rmSortBtn").onclick = () => { hand.sort((a, b) => a.s.localeCompare(b.s) || a.rankIdx - b.rankIdx); render(); };
    $("rmDropBtn").onclick = () => { roomToast("Dropped hand (-20 pts)"); launchRummyOnlineGame(title); };
    $("rmFinishBtn").onclick = () => {
      const validAll = groupHand().every(g => g.valid);
      roomToast(validAll ? "🎉 Valid Rummy Declaration! You Win!" : "Arrange valid Sequences & Sets before declaring.");
    };
  };
  render();
}

function launchSnakesAndLaddersGame(title = "Snakes & Ladders") {
  closeTilePhotoPreview(); chessGame = null; isGameActive = true; syncGameStopBtn();
  if (!$("spotlightArea")) return;
  const ladders = { 9: 53, 23: 59, 44: 94, 14: 35 };
  const snakes = {
    98: { to: 17, col: "#84cc16", spot: "#fde047" },
    89: { to: 31, col: "#facc15", spot: "#f97316" },
    67: { to: 15, col: "#22d3ee", spot: "#0284c7" },
    47: { to: 12, col: "#f43f5e", spot: "#fda4af" }
  };
  const ORBS = ["#ef4444", "#0ea5e9", "#22c55e", "#facc15"];
  let playerCount = 2, mode = "cpu", isFullscreen = false;
  let players = [], turn = 0, lastRoll = 5, winner = null, msg = "Tap the 3D Red Dice to roll!";

  const initPlayers = () => {
    players = Array.from({ length: playerCount }, (_, i) => {
      if (i === 0) return { name: currentUser.name || "PLAYER 1", img: currentUser.img || FALLBACK_IMG, pos: 1, isCpu: false, isEmpty: false };
      if (mode === "friends") return { name: `PLAYER ${i + 1} (+)`, img: FALLBACK_IMG, pos: 1, isCpu: false, isEmpty: true };
      return { name: mode === "cpu" ? `CPU ${i}` : `PLAYER ${i + 1}`, img: FALLBACK_IMG, pos: 1, isCpu: mode === "cpu", isEmpty: false };
    });
    turn = 0; winner = null; lastRoll = 5;
    msg = `${players[0].name}'s turn — Roll Dice!`;
  };
  initPlayers();

  const tileCenter = num => {
    const idx = Math.max(0, Math.min(99, num - 1));
    const rFromBottom = Math.floor(idx / 10);
    const col = rFromBottom % 2 === 0 ? (idx % 10) : (9 - (idx % 10));
    const rowFromTop = 9 - rFromBottom;
    return [(col + 0.5) * 10, (rowFromTop + 0.5) * 10];
  };

  const buildSvgOverlay = () => {
    let svg = "";
    Object.entries(ladders).forEach(([from, to]) => {
      const [x1, y1] = tileCenter(Number(from)), [x2, y2] = tileCenter(Number(to));
      const dx = x2 - x1, dy = y2 - y1, len = Math.hypot(dx, dy) || 1;
      const nx = (-dy / len) * 1.45, ny = (dx / len) * 1.45;
      const rungs = Math.max(5, Math.floor(len / 4.2));
      let rungLines = "";
      for (let i = 1; i < rungs; i++) {
        const t = i / rungs, rx = x1 + dx * t, ry = y1 + dy * t;
        rungLines += `<line x1="${rx - nx}" y1="${ry - ny}" x2="${rx + nx}" y2="${ry + ny}" stroke="#fde047" stroke-width="0.9"/>`;
      }
      svg += `<g opacity="0.94">
        <line x1="${x1 - nx}" y1="${y1 - ny}" x2="${x2 - nx}" y2="${y2 - ny}" stroke="#92400e" stroke-width="1.4" stroke-linecap="round"/>
        <line x1="${x1 + nx}" y1="${y1 + ny}" x2="${x2 + nx}" y2="${y2 + ny}" stroke="#92400e" stroke-width="1.4" stroke-linecap="round"/>
        <line x1="${x1 - nx}" y1="${y1 - ny}" x2="${x2 - nx}" y2="${y2 - ny}" stroke="#facc15" stroke-width="0.8" stroke-linecap="round"/>
        <line x1="${x1 + nx}" y1="${y1 + ny}" x2="${x2 + nx}" y2="${y2 + ny}" stroke="#facc15" stroke-width="0.8" stroke-linecap="round"/>
        ${rungLines}
      </g>`;
    });
    Object.entries(snakes).forEach(([from, info]) => {
      const [x1, y1] = tileCenter(Number(from)), [x2, y2] = tileCenter(info.to);
      const mx = (x1 + x2) / 2, my = (y1 + y2) / 2;
      const c1x = x1 + (x1 < 50 ? 11 : -11), c1y = (y1 + my) / 2;
      const c2x = x2 + (x2 < 50 ? -11 : 11), c2y = (my + y2) / 2;
      const path = `M ${x1} ${y1} C ${c1x} ${c1y}, ${c2x} ${c2y}, ${x2} ${y2}`;
      svg += `<g>
        <path d="${path}" fill="none" stroke="rgba(0,0,0,0.45)" stroke-width="3.8" stroke-linecap="round"/>
        <path d="${path}" fill="none" stroke="${info.col}" stroke-width="2.8" stroke-linecap="round"/>
        <path d="${path}" fill="none" stroke="${info.spot}" stroke-width="1.2" stroke-dasharray="1.5 3.5" stroke-linecap="round"/>
        <circle cx="${x1}" cy="${y1}" r="2.7" fill="${info.col}" stroke="#14532d" stroke-width="0.5"/>
        <circle cx="${x1 - 0.9}" cy="${y1 - 0.7}" r="0.65" fill="#fff"/><circle cx="${x1 + 0.9}" cy="${y1 - 0.7}" r="0.65" fill="#fff"/>
        <circle cx="${x1 - 0.9}" cy="${y1 - 0.7}" r="0.3" fill="#000"/><circle cx="${x1 + 0.9}" cy="${y1 - 0.7}" r="0.3" fill="#000"/>
      </g>`;
    });
    return `<svg class="vh-snl-svg-layer" viewBox="0 0 100 100" preserveAspectRatio="none">${svg}</svg>`;
  };

  const stepTurn = () => {
    if (winner !== null) return;
    const p = players[turn];
    const roll = 1 + Math.floor(Math.random() * 6);
    lastRoll = roll;
    if (p.pos + roll <= 100) p.pos += roll;
    if (ladders[p.pos]) { msg = `${p.name} rolled ${roll} → 🪜 Ladder ↑ ${ladders[p.pos]}!`; p.pos = ladders[p.pos]; }
    else if (snakes[p.pos]) { msg = `${p.name} rolled ${roll} → 🐍 Snake ↓ ${snakes[p.pos].to}!`; p.pos = snakes[p.pos].to; }
    else msg = `${p.name} rolled ${roll} → Square ${p.pos}`;
    if (p.pos === 100) { winner = turn; msg = `🏆 ${p.name} reached 100 & Won!`; render(); return; }
    if (roll !== 6) turn = (turn + 1) % players.length;
    else msg += " (Bonus roll!)";
    render();
    if (players[turn]?.isCpu && winner === null) setTimeout(stepTurn, 620);
  };

  const render = () => {
    let cells = "";
    for (let r = 9; r >= 0; r--) {
      for (let c = 0; c < 10; c++) {
        const num = r % 2 === 0 ? r * 10 + c + 1 : r * 10 + (10 - c);
        const alt = (r + c) % 2 === 0 ? "t1" : "t2";
        cells += `<div class="vh-snl-sq ${alt}">${String(num).padStart(2, "0")}</div>`;
      }
    }
    const orbs = players.map((p, i) => {
      const [cx, cy] = tileCenter(p.pos);
      const offX = (i % 2 === 0 ? -1.4 : 1.4), offY = (i < 2 ? -1.4 : 1.4);
      return `<div class="vh-snl-orb" title="${escapeHtml(p.name)} (${p.pos})" style="left:${cx + (players.length > 1 ? offX : 0)}%;top:${cy + (players.length > 1 ? offY : 0)}%;background:radial-gradient(circle at 30% 30%,#fff,${ORBS[i]} 45%);"></div>`;
    }).join("");

    const cards = players.map((p, i) => `
      <div class="vh-snl-pcard ${turn === i ? "active" : ""}">
        <img src="${escapeHtml(p.img)}" onerror="this.src='${FALLBACK_IMG}'" alt=""/>
        <div style="flex:1;min-width:0;">
          <div style="font-size:11px;font-weight:800;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${escapeHtml(p.name)}</div>
          <div style="font-size:10px;color:#fdba74;">Tile ${p.pos}</div>
        </div>
        ${p.isEmpty
          ? `<button type="button" class="btn-glass" data-snl-inv="${i}" style="padding:2px 7px;font-size:11px;">+</button>`
          : `<span style="width:12px;height:12px;border-radius:50%;background:${ORBS[i]};border:1.5px solid #fff;flex-shrink:0;"></span>`}
      </div>`).join("");

    const diceFace = ["⚀","⚁","⚂","⚃","⚄","⚅"][lastRoll - 1];
    $("spotlightArea").innerHTML = `
      <div class="vh-snl-pro ${isFullscreen ? "is-fullscreen" : ""}" id="vhSnlPro">
        <div class="vh-snl-topbar">
          <strong style="font-size:13px;color:#fde047;">🐍 ${escapeHtml(title)} <span style="font-size:11px;color:#fdba74;">(Max 4P)</span></strong>
          <div style="display:flex;gap:5px;align-items:center;flex-wrap:wrap;">
            ${[2,3,4].map(n => `<button type="button" class="btn-glass" data-snl-cnt="${n}" style="padding:3px 7px;font-size:11px;${playerCount===n?"border-color:#fde047;color:#fde047;":""}">${n}P</button>`).join("")}
            ${[["cpu","CPU"],["friends","Friends"],["local","Local"]].map(([m,lbl]) => `<button type="button" class="btn-glass" data-snl-mode="${m}" style="padding:3px 7px;font-size:11px;${mode===m?"border-color:#38bdf8;color:#38bdf8;":""}">${lbl}</button>`).join("")}
            <button type="button" class="btn-glass" id="snlFsBtn" style="padding:3px 8px;font-size:11px;">${isFullscreen ? "🗗 Exit" : "⛶ Full"}</button>
            <button type="button" class="btn-close-sm" onclick="stopActiveGame()">✕</button>
          </div>
        </div>
        <div class="vh-snl-arena">
          <div class="vh-snl-bevel">
            <div class="vh-snl-grid-wrap">
              <div class="vh-snl-grid10">${cells}</div>
              ${buildSvgOverlay()}
              <div class="vh-snl-tokens-layer">${orbs}</div>
            </div>
          </div>
          <div class="vh-snl-pod">
            ${cards}
            <button type="button" class="vh-snl-dice3d" id="snlRollBtn" title="Roll Dice">${diceFace}</button>
            <div style="font-size:11px;text-align:center;color:#fde047;font-weight:700;min-height:28px;">${escapeHtml(msg)}</div>
            <button type="button" class="btn-glass" id="snlInviteAllBtn" style="padding:5px;font-size:11px;">+ Invite Friend</button>
          </div>
        </div>
      </div>`;

    $("snlFsBtn")?.addEventListener("click", () => { isFullscreen = !isFullscreen; render(); });
    $("snlRollBtn")?.addEventListener("click", () => { if (!players[turn]?.isCpu) stepTurn(); });
    $("snlInviteAllBtn")?.addEventListener("click", () => {
      openGameFriendInviteOverlay($("vhSnlPro"), "Snakes & Ladders", f => {
        const slot = players.findIndex((p, i) => i > 0 && p.isEmpty);
        const idx = slot >= 0 ? slot : Math.min(players.length - 1, 1);
        players[idx] = { ...players[idx], name: f.name || "Friend", img: f.img || FALLBACK_IMG, isCpu: false, isEmpty: false };
        render();
      });
    });
    document.querySelectorAll("[data-snl-cnt]").forEach(b => { b.onclick = () => { playerCount = Number(b.dataset.snlCnt); initPlayers(); render(); }; });
    document.querySelectorAll("[data-snl-mode]").forEach(b => { b.onclick = () => { mode = b.dataset.snlMode; initPlayers(); render(); }; });
    document.querySelectorAll("[data-snl-inv]").forEach(b => {
      b.onclick = () => {
        const idx = Number(b.dataset.snlInv);
        openGameFriendInviteOverlay($("vhSnlPro"), "Snakes & Ladders", f => {
          players[idx] = { ...players[idx], name: f.name || "Friend", img: f.img || FALLBACK_IMG, isCpu: false, isEmpty: false };
          render();
        });
      };
    });
  };
  render();
}

function launchCarDriveGame(title = "Highway Car Drive") {
  gameStageShell(`🏎️ ${escapeHtml(title)}`, `
    <canvas id="carCanvas" width="320" height="280" style="background:#1e293b;border-radius:10px;margin:0 auto;display:block;border:2px solid #475569;"></canvas>
    <div style="display:flex;justify-content:center;gap:12px;">
      <button type="button" class="btn-glass" id="carLeftBtn">◀ Left</button>
      <button type="button" class="btn-primary" id="carStepBtn">Drive / Boost</button>
      <button type="button" class="btn-glass" id="carRightBtn">Right ▶</button>
    </div>`);
  const cv = $("carCanvas"), ctx = cv.getContext("2d");
  let lane = 1, obsLane = 0, obsY = 20, score = 0;
  const draw = () => {
    ctx.fillStyle = "#1e293b"; ctx.fillRect(0, 0, 320, 280);
    ctx.strokeStyle = "#94a3b8"; ctx.setLineDash([12, 10]);
    ctx.beginPath(); ctx.moveTo(106, 0); ctx.lineTo(106, 280); ctx.moveTo(213, 0); ctx.lineTo(213, 280); ctx.stroke();
    ctx.fillStyle = "#ef4444"; ctx.fillRect(obsLane * 106 + 33, obsY, 40, 56);
    ctx.fillStyle = "#38bdf8"; ctx.fillRect(lane * 106 + 33, 205, 40, 56);
    ctx.fillStyle = "#fff"; ctx.font = "bold 13px Inter,sans-serif"; ctx.fillText(`Score: ${score}`, 10, 20);
  };
  const step = () => {
    obsY += 35;
    if (obsY > 165 && obsY < 255 && obsLane === lane) { roomToast(`Crash! Final Score: ${score}`); score = 0; obsY = 0; }
    if (obsY > 280) { obsY = 0; obsLane = Math.floor(Math.random() * 3); score += 10; }
    draw();
  };
  $("carLeftBtn").onclick = () => { lane = Math.max(0, lane - 1); step(); };
  $("carRightBtn").onclick = () => { lane = Math.min(2, lane + 1); step(); };
  $("carStepBtn").onclick = step;
  draw();
}

let isGameActive = false;
function syncGameStopBtn() {
  const btn = $("stopGameBtn");
  if (btn) btn.style.display = isGameActive ? "inline-flex" : "none";
}
function stopActiveGame() {
  isGameActive = false;
  chessGame = null;
  chessPendingRequest = null;
  syncGameStopBtn();
  if ($("spotlightArea")) $("spotlightArea").innerHTML = "";
}
async function sendGameInviteToUser(friend, gameName = "Game") {
  if (!friend) return;
  const inviteMsg = `🎮 Join me for ${gameName} in VoiceHub!`;
  const inRoom = friend.socketId || roomMemberByUid(friend.uid);
  if (inRoom?.socketId && currentRoomId) {
    socket?.emit("room-pm", {
      roomId: currentRoomId,
      toSocketId: inRoom.socketId,
      toUid: inRoom.uid || friend.uid || "",
      toName: inRoom.name || friend.name || "Friend",
      text: inviteMsg,
      image: null
    });
    roomToast(`Private invite sent to ${friend.name} in room!`);
    return;
  }
  if (currentUser.uid && db && friend.uid) {
    try {
      await db.collection("friendsChat").add({
        uid: currentUser.uid,
        toUid: friend.uid,
        user: currentUser.name,
        text: inviteMsg,
        createdAt: firebase.firestore.FieldValue.serverTimestamp()
      });
      roomToast(`Personal chat invite sent to ${friend.name}!`);
      return;
    } catch (e) {}
  }
  roomToast(`Invite prepared for ${friend.name}!`);
}

const GAME_PLAYER_LIMITS = {
  chess: 2, cricket: 2, "tic-tac-toe": 2,
  ludo: 4, "snakes & ladders": 4, "snakes and ladders": 4,
  rummy: 6, uno: 6, blackjack: 5, poker: 6
};
function getGameMaxPlayers(gameName = "") {
  const key = String(gameName).toLowerCase();
  for (const [k, v] of Object.entries(GAME_PLAYER_LIMITS)) {
    if (key.includes(k)) return v;
  }
  return 4;
}

function openGameFriendInviteOverlay(hostEl, gameName, onJoinSeat, currentInvited = 1) {
  if (!hostEl) return;
  hostEl.querySelector(".vh-game-invite-modal")?.remove();
  const maxPlayers = getGameMaxPlayers(gameName);
  const roomPeers = (currentRoom()?.members || []).filter(m => !isMeMember(m)).map(m => ({ ...m, inRoom: true }));
  const seen = new Set(roomPeers.map(m => String(m.uid || m.socketId)));
  const offRoom = [...getMutualFriends(), ...myFollowing].filter(f => f.uid && !seen.has(String(f.uid))).map(f => ({ ...f, inRoom: false }));
  const list = [...roomPeers, ...offRoom];
  const modal = document.createElement("div");
  modal.className = "vh-game-invite-modal";
  modal.innerHTML = `
    <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;">
      <strong style="font-size:13.5px;color:#fde047;">Invite Friend · ${escapeHtml(gameName)} <span style="font-size:11px;color:#38bdf8;">(Max ${maxPlayers}P)</span></strong>
      <button type="button" class="btn-close-sm" id="vgInvCloseBtn">✕</button>
    </div>
    <div class="vh-game-invite-list thin-scroll">
      ${list.length ? list.map((f, i) => `
        <div class="vh-game-invite-row">
          <img src="${escapeHtml(f.img || FALLBACK_IMG)}" onerror="this.src='${FALLBACK_IMG}'" alt=""/>
          <div style="flex:1;min-width:0;">
            <div style="font-size:12px;font-weight:700;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${escapeHtml(f.name || "Friend")}</div>
            <small style="font-size:10px;color:${f.inRoom ? "#4ade80" : "#94a3b8"};">${f.inRoom ? "In Room (Private Message)" : "Personal Chat (DM)"}</small>
          </div>
          <button type="button" class="btn-primary vg-send-inv" data-idx="${i}" style="padding:4px 9px;font-size:11px;">Send</button>
          ${onJoinSeat ? `<button type="button" class="btn-glass vg-seat-inv" data-idx="${i}" style="padding:4px 8px;font-size:11px;">Seat</button>` : ""}
        </div>`).join("") : `<div style="text-align:center;color:#94a3b8;font-size:12px;padding:24px;">No friends found yet. Add friends or invite room members!</div>`}
    </div>`;
  hostEl.appendChild(modal);
  modal.querySelector("#vgInvCloseBtn").onclick = () => modal.remove();
  modal.querySelectorAll(".vg-send-inv").forEach(b => {
    b.onclick = async () => {
      const f = list[Number(b.dataset.idx)];
      await sendGameInviteToUser(f, gameName);
      b.textContent = "Sent ✓";
      b.disabled = true;
    };
  });
  modal.querySelectorAll(".vg-seat-inv").forEach(b => {
    b.onclick = () => {
      const f = list[Number(b.dataset.idx)];
      modal.remove();
      onJoinSeat?.(f);
    };
  });
}

function gameStageShell(title, bodyHtml) {
  closeTilePhotoPreview();
  chessGame = null;
  isGameActive = true;
  syncGameStopBtn();
  if (!$("spotlightArea")) return;
  $("spotlightArea").innerHTML = `
    <div class="vh-game-stage" style="position:relative;">
      <div class="vh-game-head"><h3>${title}</h3><button type="button" class="btn-glass" id="gameInviteFriendBtn" style="padding:3px 9px;font-size:11px;margin-left:auto;">+ Invite Friend</button><button type="button" class="btn-close-sm" onclick="stopActiveGame()">✕</button></div>
      ${bodyHtml}
    </div>`;
  $("gameInviteFriendBtn")?.addEventListener("click", () => {
    const stage = $("spotlightArea")?.querySelector(".vh-game-stage");
    openGameFriendInviteOverlay(stage, title.replace(/<[^>]+>/g, ""));
  });
}

function launchLudoGame(title = "Ludo") {
  closeTilePhotoPreview(); chessGame = null; isGameActive = true; syncGameStopBtn();
  if (!$("spotlightArea")) return;
  const TRACK = [
    [6,1],[6,2],[6,3],[6,4],[6,5],[5,6],[4,6],[3,6],[2,6],[1,6],[0,6],[0,7],[0,8],
    [1,8],[2,8],[3,8],[4,8],[5,8],[6,9],[6,10],[6,11],[6,12],[6,13],[6,14],[7,14],[8,14],
    [8,13],[8,12],[8,11],[8,10],[8,9],[9,8],[10,8],[11,8],[12,8],[13,8],[14,8],[14,7],[14,6],
    [13,6],[12,6],[11,6],[10,6],[9,6],[8,5],[8,4],[8,3],[8,2],[8,1],[8,0],[7,0],[6,0]
  ];
  const HOME_LANES = [
    [[7,1],[7,2],[7,3],[7,4],[7,5],[7,6]],
    [[1,7],[2,7],[3,7],[4,7],[5,7],[6,7]],
    [[7,13],[7,12],[7,11],[7,10],[7,9],[7,8]],
    [[13,7],[12,7],[11,7],[10,7],[9,7],[8,7]]
  ];
  const START_OFF = [0, 13, 26, 39];
  const SAFE_IDX = new Set([0, 8, 13, 21, 26, 34, 39, 47]);
  const COLORS = [
    { key: "red", hex: "#ef4444", yard: "1 / 7 / 1 / 7", r0: 0, c0: 0 },
    { key: "green", hex: "#22c55e", yard: "1 / 7 / 10 / 16", r0: 0, c0: 9 },
    { key: "yellow", hex: "#eab308", yard: "10 / 16 / 10 / 16", r0: 9, c0: 9 },
    { key: "blue", hex: "#3b82f6", yard: "10 / 16 / 1 / 7", r0: 9, c0: 0 }
  ];
  let screen = "splash", mode = "computer", playerCount = 4, isFullscreen = false;
  let seats = [], tokens = [[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0]], turn = 0, dice = null, winner = null, msg = "Tap dice to roll!";
  const activeSeatsForCount = n => n === 2 ? [0, 2] : n === 3 ? [0, 1, 2] : [0, 1, 2, 3];
  const initSeats = () => {
    const active = activeSeatsForCount(playerCount);
    const roomPeers = (currentRoom()?.members || []).filter(m => !isMeMember(m));
    seats = [0, 1, 2, 3].map(idx => {
      if (!active.includes(idx)) return { active: false, name: "Off", img: FALLBACK_IMG, isCpu: false, isEmpty: true };
      if (idx === 0) return { active: true, name: currentUser.name || "You", img: currentUser.img || FALLBACK_IMG, isCpu: false, isEmpty: false };
      if (mode === "friends") return { active: true, name: "Invite +", img: FALLBACK_IMG, isCpu: false, isEmpty: true };
      if (mode === "local") return { active: true, name: `Player ${idx + 1}`, img: FALLBACK_IMG, isCpu: false, isEmpty: false };
      if (mode === "online" && roomPeers[idx - 1]) return { active: true, name: roomPeers[idx - 1].name, img: roomPeers[idx - 1].img || FALLBACK_IMG, isCpu: true, isEmpty: false };
      return { active: true, name: `CPU ${idx}`, img: FALLBACK_IMG, isCpu: true, isEmpty: false };
    });
    tokens = [[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0]];
    turn = 0; dice = null; winner = null;
    msg = `${seats[0].name}'s turn! Tap dice to roll.`;
  };

  const trackCoord = (pi, pos) => {
    if (pos <= 0 || pos >= 57) return null;
    if (pos <= 51) return TRACK[(START_OFF[pi] + pos - 1) % 52];
    return HOME_LANES[pi][pos - 52];
  };
  const canMovePawn = (pi, ti, d) => {
    const p = tokens[pi][ti];
    if (p === 57) return false;
    if (p === 0) return d === 6;
    return p + d <= 57;
  };
  const nextActiveTurn = cur => {
    const order = [0, 1, 2, 3].filter(i => seats[i]?.active);
    const pos = order.indexOf(cur);
    return order[(pos + 1) % order.length];
  };
  const stepPawn = (pi, ti) => {
    if (winner !== null || dice === null) return;
    const d = dice;
    if (!canMovePawn(pi, ti, d)) return;
    const oldPos = tokens[pi][ti];
    const newPos = oldPos === 0 ? 1 : oldPos + d;
    tokens[pi][ti] = newPos;
    let captured = false;
    if (newPos >= 1 && newPos <= 51) {
      const gIdx = (START_OFF[pi] + newPos - 1) % 52;
      if (!SAFE_IDX.has(gIdx)) {
        seats.forEach((s, opi) => {
          if (!s.active || opi === pi) return;
          tokens[opi].forEach((opPos, oti) => {
            if (opPos >= 1 && opPos <= 51 && ((START_OFF[opi] + opPos - 1) % 52) === gIdx) {
              tokens[opi][oti] = 0;
              captured = true;
            }
          });
        });
      }
    }
    if (tokens[pi].every(x => x === 57)) {
      winner = pi; dice = null;
      msg = `🏆 ${seats[pi].name} won the Ludo match!`;
      render(); return;
    }
    const bonus = d === 6 || captured || newPos === 57;
    dice = null;
    if (!bonus) turn = nextActiveTurn(pi);
    msg = bonus ? `${seats[turn].name} gets a bonus roll!` : `${seats[turn].name}'s turn!`;
    render();
    if (seats[turn]?.isCpu && winner === null) setTimeout(runCpuTurn, 480);
  };
  const rollForTurn = pi => {
    if (winner !== null || turn !== pi || dice !== null) return;
    dice = 1 + Math.floor(Math.random() * 6);
    const movable = [0,1,2,3].filter(ti => canMovePawn(pi, ti, dice));
    if (!movable.length) {
      msg = `${seats[pi].name} rolled ${dice} (no moves)`;
      render();
      setTimeout(() => {
        if (!isGameActive) return;
        dice = null; turn = nextActiveTurn(pi);
        msg = `${seats[turn].name}'s turn!`;
        render();
        if (seats[turn]?.isCpu) setTimeout(runCpuTurn, 450);
      }, 600);
      return;
    }
    if (movable.length === 1 && !seats[pi].isCpu) { stepPawn(pi, movable[0]); return; }
    msg = `${seats[pi].name} rolled ${dice}! Pick a glowing pawn.`;
    render();
  };
  const runCpuTurn = () => {
    if (!isGameActive || winner !== null || !seats[turn]?.isCpu) return;
    const pi = turn;
    dice = 1 + Math.floor(Math.random() * 6);
    const movable = [0,1,2,3].filter(ti => canMovePawn(pi, ti, dice));
    render();
    setTimeout(() => {
      if (!isGameActive) return;
      if (!movable.length) {
        dice = null; turn = nextActiveTurn(pi); msg = `${seats[turn].name}'s turn!`; render();
        if (seats[turn]?.isCpu) setTimeout(runCpuTurn, 450);
      } else {
        const best = movable.sort((a, b) => tokens[pi][b] - tokens[pi][a])[0];
        stepPawn(pi, best);
      }
    }, 450);
  };

  const renderCard = pi => {
    const s = seats[pi] || { active: false };
    const c = COLORS[pi];
    if (!s.active) return `<div class="vh-ludo-pcard" style="opacity:0.35;"><span>Seat Off</span></div>`;
    const dots = tokens[pi].map(p => `<i style="${p >= 57 ? `background:${c.hex}` : ""}"></i>`).join("");
    const canRoll = turn === pi && !s.isCpu && dice === null && winner === null;
    const diceFace = turn === pi && dice ? ["⚀","⚁","⚂","⚃","⚄","⚅"][dice - 1] : "🎲";
    return `
      <div class="vh-ludo-pcard ${turn === pi ? "active" : ""}" style="border-left:4px solid ${c.hex};">
        <img src="${escapeHtml(s.img || FALLBACK_IMG)}" onerror="this.src='${FALLBACK_IMG}'" alt=""/>
        <div class="vh-ludo-pinfo">
          <strong>${escapeHtml(s.name)}</strong>
          <div class="vh-ludo-pdots">${dots}</div>
        </div>
        ${s.isEmpty ? `<button type="button" class="vh-ludo-invite-slot" data-ludo-inv="${pi}" title="Invite Friend">+</button>` : `<button type="button" class="vh-ludo-dice-btn ${canRoll ? "can-roll" : ""}" data-ludo-roll="${pi}">${diceFace}</button>`}
      </div>`;
  };

  const buildBoardHtml = () => {
    const pawnAt = {};
    seats.forEach((s, pi) => {
      if (!s.active) return;
      tokens[pi].forEach((pos, ti) => {
        const rc = trackCoord(pi, pos);
        if (rc) {
          const k = `${rc[0]}-${rc[1]}`;
          (pawnAt[k] = pawnAt[k] || []).push({ pi, ti });
        }
      });
    });
    let cells = "";
    COLORS.forEach((c, pi) => {
      const yardSlots = [0,1,2,3].map(ti => {
        const atHome = seats[pi]?.active && tokens[pi][ti] === 0;
        const mov = atHome && turn === pi && dice === 6 && !seats[pi].isCpu;
        return `<div class="vh-ludo-base-slot">${atHome ? `<button type="button" class="vh-ludo-pawn ${mov ? "movable" : ""}" data-ludo-pawn="${pi}-${ti}" style="background:${c.hex};"></button>` : ""}</div>`;
      }).join("");
      cells += `<div class="vh-ludo-yard" style="grid-area:${c.yard};background:${c.hex};"><div class="vh-ludo-yard-inner">${yardSlots}</div></div>`;
    });
    cells += `<div class="vh-ludo-center" style="grid-area:7 / 7 / 10 / 10;"></div>`;
    for (let r = 0; r < 15; r++) {
      for (let c = 0; c < 15; c++) {
        if ((r < 6 && c < 6) || (r < 6 && c > 8) || (r > 8 && c < 6) || (r > 8 && c > 8) || (r >= 6 && r <= 8 && c >= 6 && c <= 8)) continue;
        let bg = "#ffffff", star = "";
        if (r === 6 && c === 1) bg = "#ef4444";
        else if (r === 1 && c === 8) bg = "#22c55e";
        else if (r === 8 && c === 13) bg = "#eab308";
        else if (r === 13 && c === 6) bg = "#3b82f6";
        else if (r === 7 && c >= 1 && c <= 5) bg = "#fca5a5";
        else if (c === 7 && r >= 1 && r <= 5) bg = "#86efac";
        else if (r === 7 && c >= 9 && c <= 13) bg = "#fde047";
        else if (c === 7 && r >= 9 && r <= 13) bg = "#93c5fd";
        if ((r === 2 && c === 6) || (r === 6 && c === 12) || (r === 12 && c === 8) || (r === 8 && c === 2)) star = "★";
        const pawns = (pawnAt[`${r}-${c}`] || []).map(({ pi, ti }) => {
          const mov = turn === pi && dice !== null && !seats[pi].isCpu && canMovePawn(pi, ti, dice);
          return `<button type="button" class="vh-ludo-pawn ${mov ? "movable" : ""}" data-ludo-pawn="${pi}-${ti}" style="background:${COLORS[pi].hex};"></button>`;
        }).join("");
        cells += `<div class="vh-ludo-cell ${star ? "safe" : ""}" style="grid-row:${r+1};grid-column:${c+1};background:${bg};">${pawns || star}</div>`;
      }
    }
    return `<div class="vh-ludo-board15">${cells}</div>`;
  };

  const render = () => {
    const topBar = `
      <div class="vh-ludo-topbar">
        <div class="vh-ludo-user">
          <img src="${escapeHtml(currentUser.img || FALLBACK_IMG)}" onerror="this.src='${FALLBACK_IMG}'" alt=""/>
          <span>${escapeHtml(currentUser.name || "Player")}</span>
        </div>
        <div style="display:flex;gap:6px;align-items:center;">
          ${screen === "board" ? `<button type="button" class="btn-glass" id="ludoHomeBtn" style="padding:4px 8px;font-size:11px;">🏠 Lobby</button>` : ""}
          <button type="button" class="btn-glass" id="ludoFsBtn" style="padding:4px 8px;font-size:11px;" title="Full Screen">${isFullscreen ? "🗗 Exit" : "⛶ Full"}</button>
          <button type="button" class="btn-close-sm" onclick="stopActiveGame()">✕</button>
        </div>
      </div>`;

    let body = "";
    if (screen === "splash") {
      body = `
        <div class="vh-ludo-splash">
          <div style="font-size:48px;">🎲🎲</div>
          <div class="vh-ludo-logo">LUDO</div>
          <div style="font-size:12px;font-weight:700;color:#fef08a;">Loading VoiceHub Ludo...</div>
          <div class="vh-ludo-loadbar"><i></i></div>
        </div>`;
    } else if (screen === "home") {
      body = `
        <div class="vh-ludo-home">
          <div style="text-align:center;">
            <div style="font-size:28px;line-height:1;">👑</div>
            <div class="vh-ludo-logo" style="font-size:32px;">LUDO</div>
          </div>
          <div class="vh-ludo-pcount">
            ${[2,3,4].map(n => `<button type="button" data-ludo-cnt="${n}" class="${playerCount === n ? "active" : ""}">${n} Players</button>`).join("")}
          </div>
          <div class="vh-ludo-modes">
            <button type="button" class="vh-ludo-mode online" data-ludo-mode="online"><span class="ico">📶</span><span>ONLINE</span></button>
            <button type="button" class="vh-ludo-mode computer" data-ludo-mode="computer"><span class="ico">🖥️</span><span>COMPUTER</span></button>
            <button type="button" class="vh-ludo-mode friends" data-ludo-mode="friends"><span class="ico">❤️</span><span>FRIENDS</span></button>
            <button type="button" class="vh-ludo-mode local" data-ludo-mode="local"><span class="ico">👥</span><span>LOCAL</span></button>
          </div>
        </div>`;
    } else {
      body = `
        <div class="vh-ludo-arena">
          <div class="vh-ludo-cards-row">${renderCard(0)}${renderCard(1)}</div>
          ${buildBoardHtml()}
          <div class="vh-ludo-cards-row">${renderCard(3)}${renderCard(2)}</div>
          <div style="font-size:12px;font-weight:700;color:#fde047;text-align:center;">${escapeHtml(msg)}</div>
        </div>`;
    }

    $("spotlightArea").innerHTML = `<div class="vh-ludo-pro ${isFullscreen ? "is-fullscreen" : ""}" id="vhLudoPro">${topBar}${body}</div>`;
    $("ludoFsBtn")?.addEventListener("click", () => { isFullscreen = !isFullscreen; render(); });
    $("ludoHomeBtn")?.addEventListener("click", () => { screen = "home"; render(); });
    document.querySelectorAll("[data-ludo-cnt]").forEach(b => { b.onclick = () => { playerCount = Number(b.dataset.ludoCnt); render(); }; });
    document.querySelectorAll("[data-ludo-mode]").forEach(b => {
      b.onclick = () => { mode = b.dataset.ludoMode; initSeats(); screen = "board"; render(); };
    });
    document.querySelectorAll("[data-ludo-roll]").forEach(b => { b.onclick = () => rollForTurn(Number(b.dataset.ludoRoll)); });
    document.querySelectorAll("[data-ludo-pawn]").forEach(b => {
      b.onclick = () => { const [pi, ti] = b.dataset.ludoPawn.split("-").map(Number); stepPawn(pi, ti); };
    });
    document.querySelectorAll("[data-ludo-inv]").forEach(b => {
      b.onclick = () => {
        const seatIdx = Number(b.dataset.ludoInv);
        openGameFriendInviteOverlay($("vhLudoPro"), "Ludo", f => {
          seats[seatIdx] = { active: true, name: f.name || "Friend", img: f.img || FALLBACK_IMG, isCpu: false, isEmpty: false };
          render();
        });
      };
    });
  };
  render();
  setTimeout(() => { if (isGameActive && screen === "splash") { screen = "home"; render(); } }, 850);
}

function launchCardGame(title, mode) {
  const suits = ["♠","♥","♦","♣"], ranks = ["A","2","3","4","5","6","7","8","9","10","J","Q","K"];
  const deck = [];
  suits.forEach(s => ranks.forEach(r => deck.push({ s, r, red: s === "♥" || s === "♦" })));
  deck.sort(() => Math.random() - 0.5);
  let hand = deck.splice(0, mode === "blackjack" ? 2 : 7), cpuHand = deck.splice(0, mode === "blackjack" ? 2 : 7);
  let topCard = deck.pop(), status = mode === "blackjack" ? "Hit or Stand!" : "Click a card to play or Draw from deck.";
  const val = c => c.r === "A" ? 11 : ["K","Q","J"].includes(c.r) ? 10 : Number(c.r);
  const sum = h => h.reduce((a, c) => a + val(c), 0);
  const render = () => {
    gameStageShell(`🃏 ${escapeHtml(title)}`, `
      <div style="display:flex;justify-content:space-between;font-size:12px;color:#94a3b8;">
        <span>Opponent cards: ${cpuHand.length}${mode === "blackjack" && status.includes("!") === false ? "" : ""}</span>
        <span>Deck: ${deck.length}</span>
      </div>
      <div style="display:flex;justify-content:center;gap:12px;align-items:center;">
        <div class="play-card-btn ${topCard.red ? "red" : ""}" style="cursor:default;"><span>${topCard.r}</span><span>${topCard.s}</span></div>
        <button type="button" class="btn-primary" id="cardDrawBtn">${mode === "blackjack" ? "Hit (+Card)" : "Draw Card"}</button>
        ${mode === "blackjack" ? `<button type="button" class="btn-glass" id="cardStandBtn">Stand</button>` : ""}
      </div>
      <div style="text-align:center;font-size:12.5px;color:#7dd3fc;">${escapeHtml(status)} (Your Score: ${sum(hand)})</div>
      <div class="card-hand-row">
        ${hand.map((c, i) => `<button type="button" class="play-card-btn ${c.red ? "red" : ""}" data-ci="${i}"><span>${c.r}</span><span>${c.s}</span></button>`).join("")}
      </div>`);
    $("cardDrawBtn").onclick = () => {
      if (!deck.length) return;
      hand.push(deck.pop());
      if (mode === "blackjack" && sum(hand) > 21) status = "Bust! You went over 21.";
      else status = "Drew a card!";
      render();
    };
    $("cardStandBtn")?.addEventListener("click", () => {
      while (sum(cpuHand) < 17 && deck.length) cpuHand.push(deck.pop());
      const ps = sum(hand), cs = sum(cpuHand);
      status = ps > 21 ? "You Bust!" : (cs > 21 || ps > cs) ? `You Win! (${ps} vs ${cs})` : ps === cs ? `Draw (${ps})` : `CPU Wins (${cs} vs ${ps})`;
      render();
    });
    document.querySelectorAll("[data-ci]").forEach(btn => {
      btn.onclick = () => {
        if (mode === "blackjack") return;
        topCard = hand.splice(Number(btn.dataset.ci), 1)[0];
        if (!hand.length) { status = "You cleared your hand & Won!"; render(); return; }
        if (cpuHand.length) cpuHand.pop();
        status = !cpuHand.length ? "CPU cleared its hand!" : `Played ${topCard.r}${topCard.s}. Your turn!`;
        render();
      };
    });
  };
  render();
}

function launchCricketGame(title = "Stadium Cricket") {
  closeTilePhotoPreview(); chessGame = null; isGameActive = true; syncGameStopBtn();
  const opp = (currentRoom()?.members || []).find(m => !isMeMember(m))?.name || "Bowler (P2)";
  const me = currentUser.name || "Batter (P1)";
  let runs = 0, wickets = 0, balls = 0, innings = 1, target = null, ballLog = [];
  let bowlingAnim = false, delivery = "Fast", shot = "Drive", msg = "Bowler: Pick delivery & Bowl! Batter: Swing!";
  let ballProgress = 0, ballOutcome = "", swingAnim = 0;

  const drawStadium = (ctx, w, h) => {
    // Sky & Stadium Stands
    const sky = ctx.createLinearGradient(0, 0, 0, h * 0.34);
    sky.addColorStop(0, "#0f172a"); sky.addColorStop(1, "#1e3a8a");
    ctx.fillStyle = sky; ctx.fillRect(0, 0, w, h * 0.34);
    // Crowd dots
    ctx.fillStyle = "#334155"; ctx.fillRect(0, h * 0.16, w, h * 0.18);
    for (let i = 0; i < 90; i++) {
      ctx.fillStyle = ["#ef4444","#38bdf8","#facc15","#22c55e","#e2e8f0"][i % 5];
      ctx.fillRect((i * 37) % w, h * 0.18 + ((i * 19) % 38), 3, 3);
    }
    // Outfield grass
    const grass = ctx.createLinearGradient(0, h * 0.34, 0, h);
    grass.addColorStop(0, "#15803d"); grass.addColorStop(1, "#166534");
    ctx.fillStyle = grass; ctx.fillRect(0, h * 0.34, w, h * 0.66);
    // Perspective clay pitch
    ctx.fillStyle = "#c27d48";
    ctx.beginPath();
    ctx.moveTo(w * 0.43, h * 0.36); ctx.lineTo(w * 0.57, h * 0.36);
    ctx.lineTo(w * 0.82, h); ctx.lineTo(w * 0.18, h);
    ctx.closePath(); ctx.fill();
    // White creases
    ctx.strokeStyle = "rgba(255,255,255,0.85)"; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(w * 0.25, h * 0.84); ctx.lineTo(w * 0.75, h * 0.84); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(w * 0.22, h * 0.9); ctx.lineTo(w * 0.78, h * 0.9); ctx.stroke();
    // Target pitch ring
    ctx.strokeStyle = "rgba(255,255,255,0.72)"; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.ellipse(w * 0.55, h * 0.76, 36, 13, 0, 0, Math.PI * 2); ctx.stroke();
    // Far bowler
    ctx.fillStyle = "#facc15"; ctx.fillRect(w * 0.485, h * 0.31, 10, 18);
    ctx.fillStyle = "#0f172a"; ctx.beginPath(); ctx.arc(w * 0.495, h * 0.295, 5, 0, Math.PI * 2); ctx.fill();
    // Far stumps
    ctx.strokeStyle = "#38bdf8"; ctx.lineWidth = 2;
    for (let sx = -4; sx <= 4; sx += 4) { ctx.beginPath(); ctx.moveTo(w * 0.5 + sx, h * 0.36); ctx.lineTo(w * 0.5 + sx, h * 0.33); ctx.stroke(); }
    // Near Batsman (Blue & Orange Jersey + Helmet + Bat + Shadow)
    ctx.fillStyle = "rgba(0,0,0,0.3)";
    ctx.beginPath(); ctx.ellipse(w * 0.42, h * 0.84, 24, 7, -0.2, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = "#0a84ff"; ctx.fillRect(w * 0.43, h * 0.65, 18, 30); // legs
    ctx.fillStyle = "#f97316"; ctx.fillRect(w * 0.42, h * 0.53, 22, 20); // jersey
    ctx.fillStyle = "#0284c7"; ctx.beginPath(); ctx.arc(w * 0.46, h * 0.50, 9, 0, Math.PI * 2); ctx.fill(); // helmet
    // Bat
    ctx.save(); ctx.translate(w * 0.48, h * 0.68); ctx.rotate(swingAnim ? -0.9 : 0.35);
    ctx.fillStyle = "#fde68a"; ctx.fillRect(-3, 0, 7, 32); ctx.restore();
    // Near Stumps (Blue/Gold glow)
    ctx.strokeStyle = "#38bdf8"; ctx.lineWidth = 3.5;
    for (let sx = -11; sx <= 11; sx += 11) { ctx.beginPath(); ctx.moveTo(w * 0.5 + sx, h * 0.91); ctx.lineTo(w * 0.5 + sx, h * 0.80); ctx.stroke(); }
    // Flying Ball
    if (bowlingAnim || ballProgress > 0) {
      const bx = w * 0.5 + (ballProgress > 0.7 ? (ballOutcome === "6" ? 70 : ballOutcome === "4" ? -85 : 0) * (ballProgress - 0.7) * 3 : 0);
      const by = h * (0.35 + Math.min(0.47, ballProgress * 0.52));
      const br = 3 + ballProgress * 5;
      ctx.fillStyle = "#ffffff"; ctx.beginPath(); ctx.arc(bx, by, br, 0, Math.PI * 2); ctx.fill();
    }
  };

  const render = () => {
    const ballsHtml = Array.from({ length: 6 }, (_, i) => `<span style="width:18px;height:18px;border-radius:50%;border:1px solid #93c5fd;display:inline-flex;align-items:center;justify-content:center;font-size:10px;font-weight:800;background:${ballLog[i]==="W"?"#dc2626":ballLog[i]==="6"||ballLog[i]==="4"?"#16a34a":"rgba(15,23,42,0.7)"};color:#fff;">${ballLog[i] ?? ""}</span>`).join("");
    $("spotlightArea").innerHTML = `
      <div class="vh-game-stage" style="width:min(540px,95vw);padding:10px 12px;gap:8px;background:#0b1324;">
        <div style="display:flex;justify-content:space-between;align-items:center;background:linear-gradient(90deg,#1e3a8a,#0a84ff,#1e3a8a);padding:7px 12px;border-radius:8px;">
          <div style="font-size:11.5px;"><strong>${escapeHtml(innings===1?me:opp)}</strong><br/>Total: <b style="font-size:15px;">${runs}/${wickets}</b></div>
          <div style="display:flex;gap:4px;">${ballsHtml}</div>
          <div style="font-size:11.5px;text-align:right;"><strong>${escapeHtml(innings===1?opp:me)}</strong><br/>Target: <b>${target ?? "—"}</b></div>
          <button type="button" class="btn-close-sm" onclick="stopActiveGame()">✕</button>
        </div>
        <canvas id="cricketCanvas" width="480" height="270" style="width:100%;border-radius:10px;border:1px solid rgba(56,189,248,0.35);"></canvas>
        <div style="text-align:center;font-size:12px;color:#fde047;">${escapeHtml(msg)}</div>
        <div style="display:flex;flex-wrap:wrap;gap:6px;justify-content:space-between;align-items:center;">
          <div style="display:flex;gap:4px;">
            ${["Fast","Yorker","Spin"].map(d => `<button type="button" class="btn-glass" data-cdel="${d}" style="padding:5px 8px;font-size:11px;${delivery===d?"border-color:#38bdf8;color:#38bdf8;":""}">${d}</button>`).join("")}
          </div>
          <div style="display:flex;gap:4px;">
            ${["Defend","Drive","Loft"].map(s => `<button type="button" class="btn-glass" data-cshot="${s}" style="padding:5px 8px;font-size:11px;${shot===s?"border-color:#22c55e;color:#4ade80;":""}">${s}</button>`).join("")}
          </div>
          <button type="button" class="btn-primary" id="cricketBowlBtn" style="padding:6px 14px;font-size:12px;">🏏 Bowl &amp; Play</button>
        </div>
      </div>`;
    const cv = $("cricketCanvas"), ctx = cv?.getContext("2d");
    if (ctx) drawStadium(ctx, cv.width, cv.height);
    document.querySelectorAll("[data-cdel]").forEach(b => { b.onclick = () => { delivery = b.dataset.cdel; render(); }; });
    document.querySelectorAll("[data-cshot]").forEach(b => { b.onclick = () => { shot = b.dataset.cshot; render(); }; });
    $("cricketBowlBtn").onclick = () => {
      if (bowlingAnim) return;
      if (balls >= 6 || wickets >= 2 || (target && runs >= target)) {
        if (innings === 1) {
          target = runs + 1; innings = 2; runs = 0; wickets = 0; balls = 0; ballLog = [];
          msg = `Innings 2! ${opp} needs ${target} runs in 6 balls!`;
          render(); return;
        }
        runs = 0; wickets = 0; balls = 0; innings = 1; target = null; ballLog = [];
        msg = "New 2-Player Match Started!"; render(); return;
      }
      bowlingAnim = true; ballProgress = 0; swingAnim = 0;
      const r = Math.random();
      let res = "1";
      if (shot === "Loft") res = r < 0.25 ? "W" : r < 0.72 ? "6" : "4";
      else if (shot === "Drive") res = r < 0.12 ? "W" : r < 0.55 ? "4" : "2";
      else res = r < 0.5 ? "1" : "0";
      ballOutcome = res;
      const anim = () => {
        ballProgress += 0.08;
        if (ballProgress > 0.65) swingAnim = 1;
        if (ctx) drawStadium(ctx, cv.width, cv.height);
        if (ballProgress < 1) requestAnimationFrame(anim);
        else {
          bowlingAnim = false; ballProgress = 0; swingAnim = 0; balls++;
          ballLog.push(res);
          if (res === "W") { wickets++; msg = `${delivery} delivery → WICKET!`; }
          else { runs += Number(res); msg = `${delivery} + ${shot} → ${res === "6" ? "MAXIMUM SIX!!" : res === "4" ? "FOUR!!" : `${res} run(s)`}`; }
          if (innings === 2 && target && runs >= target) msg = `🏆 ${opp} Chased ${target} & Won!`;
          else if (balls >= 6 || wickets >= 2) msg += innings === 1 ? " · Click Bowl to start Innings 2!" : " · Match Over!";
          render();
        }
      };
      requestAnimationFrame(anim);
    };
  };
  render();
}

function launchTicTacToeGame(title) {
  let cells = Array(9).fill(""), over = "";
  const wins = [[0,1,2],[3,4,5],[6,7,8],[0,3,6],[1,4,7],[2,5,8],[0,4,8],[2,4,6]];
  const check = p => wins.some(w => w.every(i => cells[i] === p));
  const render = () => {
    gameStageShell(`✕○ ${escapeHtml(title)}`, `
      <div class="ttt-grid-3">${cells.map((v, i) => `<button type="button" data-ti="${i}">${v}</button>`).join("")}</div>
      <div style="display:flex;justify-content:space-between;align-items:center;">
        <span style="font-size:13px;color:#7dd3fc;">${over || "Your turn (X)"}</span>
        <button type="button" class="btn-glass" id="tttResetBtn">Restart</button>
      </div>`);
    $("tttResetBtn").onclick = () => { cells = Array(9).fill(""); over = ""; render(); };
    document.querySelectorAll("[data-ti]").forEach(b => {
      b.onclick = () => {
        const i = Number(b.dataset.ti);
        if (over || cells[i]) return;
        cells[i] = "X";
        if (check("X")) { over = "You Win!"; render(); return; }
        const empty = cells.map((v, idx) => v ? -1 : idx).filter(x => x >= 0);
        if (!empty.length) { over = "Draw!"; render(); return; }
        cells[empty[Math.floor(Math.random() * empty.length)]] = "O";
        if (check("O")) over = "CPU Wins!";
        render();
      };
    });
  };
  render();
}

function launchMinesGame(title) {
  const mines = new Set();
  while (mines.size < 10) mines.add(Math.floor(Math.random() * 64));
  const opened = new Set();
  let boom = false;
  const countAdj = i => {
    const r = Math.floor(i / 8), c = i % 8; let n = 0;
    for (let dr = -1; dr <= 1; dr++) for (let dc = -1; dc <= 1; dc++) {
      const nr = r + dr, nc = c + dc;
      if (nr >= 0 && nr < 8 && nc >= 0 && nc < 8 && mines.has(nr * 8 + nc)) n++;
    }
    return n;
  };
  const render = () => {
    let h = "";
    for (let i = 0; i < 64; i++) {
      const isOpen = opened.has(i) || (boom && mines.has(i));
      const isMine = mines.has(i);
      const txt = !isOpen ? "" : isMine ? "💣" : (countAdj(i) || "");
      h += `<button type="button" data-mi="${i}" class="${isOpen ? (isMine ? "mine" : "open") : ""}">${txt}</button>`;
    }
    gameStageShell(`💣 ${escapeHtml(title)}`, `
      <div class="mines-grid-8">${h}</div>
      <div style="display:flex;justify-content:space-between;align-items:center;">
        <span style="font-size:12.5px;color:#fca5a5;">${boom ? "Boom! Game Over" : `Safe opened: ${opened.size}/54`}</span>
        <button type="button" class="btn-glass" id="minesResetBtn">New Board</button>
      </div>`);
    $("minesResetBtn").onclick = () => launchMinesGame(title);
    document.querySelectorAll("[data-mi]").forEach(b => {
      b.onclick = () => {
        if (boom) return;
        const i = Number(b.dataset.mi);
        if (mines.has(i)) boom = true; else opened.add(i);
        render();
      };
    });
  };
  render();
}

function launchSnakeGame(title) {
  let snake = [44, 43, 42], dir = 1, food = 28, score = 0, alive = true;
  const render = () => {
    let cells = "";
    for (let i = 0; i < 100; i++) {
      const isS = snake.includes(i), isF = i === food;
      cells += `<div style="width:22px;height:22px;border-radius:3px;background:${isS ? "#22c55e" : isF ? "#ef4444" : "#1e293b"};"></div>`;
    }
    gameStageShell(`🐍 ${escapeHtml(title)}`, `
      <div style="display:grid;grid-template-columns:repeat(10,22px);gap:2px;justify-content:center;">${cells}</div>
      <div style="display:flex;justify-content:center;gap:8px;">
        <button type="button" class="btn-glass" id="snL">◀</button>
        <button type="button" class="btn-glass" id="snU">▲</button>
        <button type="button" class="btn-glass" id="snD">▼</button>
        <button type="button" class="btn-glass" id="snR">▶</button>
        <button type="button" class="btn-primary" id="snStep">Step (${score})</button>
      </div>`);
    const step = (nd = dir) => {
      if (!alive) return;
      dir = nd;
      const head = snake[0], r = Math.floor(head / 10), c = head % 10;
      const nr = r + (dir === 10 ? 1 : dir === -10 ? -1 : 0), nc = c + (dir === 1 ? 1 : dir === -1 ? -1 : 0);
      if (nr < 0 || nr >= 10 || nc < 0 || nc >= 10) { alive = false; roomToast(`Snake Score: ${score}`); return; }
      const next = nr * 10 + nc;
      snake.unshift(next);
      if (next === food) { score++; food = Math.floor(Math.random() * 100); } else snake.pop();
      render();
    };
    $("snL").onclick = () => step(-1); $("snR").onclick = () => step(1);
    $("snU").onclick = () => step(-10); $("snD").onclick = () => step(10);
    $("snStep").onclick = () => step(dir);
  };
  render();
}

function launchSketchGame(title) {
  gameStageShell(`✏️ ${escapeHtml(title)}`, `
    <canvas id="sketchCanvas" width="480" height="240" style="background:#fff;border-radius:10px;width:100%;cursor:crosshair;touch-action:none;"></canvas>
    <div style="display:flex;gap:8px;justify-content:space-between;align-items:center;">
      <input type="color" id="sketchCol" value="#0a84ff" style="width:42px;height:32px;padding:2px;" />
      <button type="button" class="btn-glass" id="sketchClrBtn">Clear Canvas</button>
    </div>`);
  const cv = $("sketchCanvas"), ctx = cv.getContext("2d");
  let drawing = false;
  const pt = e => { const r = cv.getBoundingClientRect(); return [(e.clientX - r.left) * (cv.width / r.width), (e.clientY - r.top) * (cv.height / r.height)]; };
  cv.onpointerdown = e => { drawing = true; const [x, y] = pt(e); ctx.beginPath(); ctx.moveTo(x, y); };
  cv.onpointermove = e => { if (!drawing) return; ctx.strokeStyle = $("sketchCol").value; ctx.lineWidth = 4; ctx.lineCap = "round"; const [x, y] = pt(e); ctx.lineTo(x, y); ctx.stroke(); };
  window.addEventListener("pointerup", () => { drawing = false; });
  $("sketchClrBtn").onclick = () => ctx.clearRect(0, 0, cv.width, cv.height);
}

function launchWordChainGame(title) {
  const words = ["apple","elephant","tiger","river","rainbow","whale","eagle","energy","yellow","water","rocket","tree"];
  let current = "english", score = 0;
  const render = () => {
    gameStageShell(`🔗 ${escapeHtml(title)}`, `
      <div style="text-align:center;font-size:15px;">Current word: <strong style="color:#38bdf8;">${escapeHtml(current.toUpperCase())}</strong> (Score: ${score})</div>
      <form id="wcForm" style="display:flex;gap:8px;">
        <input type="text" id="wcInput" placeholder="Start with '${current.slice(-1).toUpperCase()}'..." required style="flex:1;padding:8px 10px;border-radius:8px;border:1px solid #38bdf8;background:#0f172a;color:#fff;"/>
        <button type="submit" class="btn-primary">Submit</button>
      </form>`);
    $("wcForm").onsubmit = e => {
      e.preventDefault();
      const w = $("wcInput").value.trim().toLowerCase();
      if (!w || w[0] !== current.slice(-1)) { roomToast(`Word must start with "${current.slice(-1).toUpperCase()}"`); return; }
      score++;
      const reply = words.find(x => x[0] === w.slice(-1)) || w.slice(-1) + "star";
      current = reply;
      render();
    };
  };
  render();
}

function launchMemoryGame(title) {
  const icons = ["🍎","🚀","🎸","🦋","🌟","⚽","🍕","💎"];
  const deck = [...icons, ...icons].sort(() => Math.random() - 0.5);
  let open = [], matched = new Set();
  const render = () => {
    gameStageShell(`🧠 ${escapeHtml(title)}`, `
      <div style="display:grid;grid-template-columns:repeat(4,60px);gap:8px;justify-content:center;">
        ${deck.map((ic, i) => `<button type="button" data-mem="${i}" style="height:60px;border-radius:10px;border:1px solid #38bdf8;background:${matched.has(i)||open.includes(i)?"#1e3a8a":"#0f172a"};font-size:24px;cursor:pointer;">${matched.has(i)||open.includes(i)?ic:"?"}</button>`).join("")}
      </div>`);
    document.querySelectorAll("[data-mem]").forEach(b => {
      b.onclick = () => {
        const i = Number(b.dataset.mem);
        if (matched.has(i) || open.includes(i) || open.length >= 2) return;
        open.push(i); render();
        if (open.length === 2) {
          const [a, c] = open;
          if (deck[a] === deck[c]) { matched.add(a); matched.add(c); open = []; render(); }
          else setTimeout(() => { open = []; render(); }, 600);
        }
      };
    });
  };
  render();
}

function launchWheelGame(title) {
  const prompts = [
    "Truth: What is your biggest language learning goal?",
    "Dare: Speak only in English for the next 2 minutes!",
    "Topic: Describe your favorite travel destination.",
    "Truth: What movie have you watched 5+ times?",
    "Topic: If you had 1 superpower, what would it be?"
  ];
  let picked = prompts[0];
  const render = () => {
    gameStageShell(`🎡 ${escapeHtml(title)}`, `
      <div style="padding:16px;border-radius:12px;background:rgba(56,189,248,0.12);border:1px solid #38bdf8;text-align:center;font-size:14px;">${escapeHtml(picked)}</div>
      <button type="button" class="btn-primary" id="wheelSpinBtn">🎡 Spin Wheel</button>`);
    $("wheelSpinBtn").onclick = () => { picked = prompts[Math.floor(Math.random() * prompts.length)]; render(); };
  };
  render();
}

function launchQuizGame(title) {
  const qs = [
    { q: "Which planet is known as the Red Planet?", opts: ["Venus", "Mars", "Jupiter"], a: 1 },
    { q: "How many squares are on a standard chessboard?", opts: ["64", "48", "81"], a: 0 },
    { q: "What is the capital of Japan?", opts: ["Seoul", "Kyoto", "Tokyo"], a: 2 }
  ];
  let idx = 0, score = 0;
  const render = () => {
    const item = qs[idx % qs.length];
    gameStageShell(`⚡ ${escapeHtml(title)}`, `
      <div style="font-size:14px;font-weight:600;">${escapeHtml(item.q)}</div>
      <div style="display:flex;flex-direction:column;gap:6px;">
        ${item.opts.map((o, i) => `<button type="button" class="btn-glass" data-qo="${i}">${escapeHtml(o)}</button>`).join("")}
      </div>
      <div style="font-size:12px;color:#7dd3fc;">Score: ${score}</div>`);
    document.querySelectorAll("[data-qo]").forEach(b => {
      b.onclick = () => {
        if (Number(b.dataset.qo) === item.a) { score++; roomToast("Correct! +1"); } else roomToast("Wrong!");
        idx++; render();
      };
    });
  };
  render();
}

function launchDiceOrArcadeGame(title, icon) {
  let myScore = 0, cpuScore = 0, lastRoll = "Roll or Strike!";
  const render = () => {
    gameStageShell(`${icon} ${escapeHtml(title)}`, `
      <div style="display:flex;justify-content:space-around;font-size:15px;">
        <div>You: <strong style="color:#4ade80;">${myScore}</strong></div>
        <div>CPU: <strong style="color:#f87171;">${cpuScore}</strong></div>
      </div>
      <div style="text-align:center;font-size:13px;color:#cbd5e1;">${escapeHtml(lastRoll)}</div>
      <button type="button" class="btn-primary" id="arcadePlayBtn">🎲 Roll / Play Turn</button>`);
    $("arcadePlayBtn").onclick = () => {
      const a = 1 + Math.floor(Math.random() * 6), b = 1 + Math.floor(Math.random() * 6);
      myScore += a; cpuScore += b;
      lastRoll = `You got ${a} vs CPU ${b}`;
      render();
    };
  };
  render();
}

/* ==========================================================================
   LICHESS-STYLE CHESS MODULE (Computer AI 1-8 + 2-Player Room Challenge)
   ========================================================================== */
function chessPieceSvg(piece) {
  if (!piece) return "";
  const isW = piece[0] === "w", t = piece[1];
  const fill = isW ? "#ffffff" : "#000000";
  const stroke = isW ? "#000000" : "#000000";
  const inner = isW ? "#000000" : "#ffffff";
  const shapes = {
    P: `<path d="M22.5 9c-2.21 0-4 1.79-4 4 0 .89.29 1.71.78 2.38C17.33 16.5 16 18.59 16 21c0 2.03.94 3.84 2.41 5.03-3 1.06-7.41 5.55-7.41 13.47h23c0-7.92-4.41-12.41-7.41-13.47 1.47-1.19 2.41-3 2.41-5.03 0-2.41-1.33-4.5-3.28-5.62.49-.67.78-1.49.78-2.38 0-2.21-1.79-4-4-4z" fill="${fill}" stroke="${stroke}" stroke-width="1.5" stroke-linecap="round"/>`,
    R: `<g fill="${fill}" stroke="${stroke}" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M9 39h27v-3H9v3zM12 36v-4h21v4H12zM11 14V9h4v2h5V9h5v2h5V9h4v5"/><path d="M34 14l-3 3H14l-3-3"/><path d="M31 17v12.5H14V17"/><path d="M31 29.5l1.5 2.5h-20l1.5-2.5"/><path d="M11 14h23" fill="none" stroke="${inner}" stroke-width="1"/></g>`,
    N: `<g fill="${fill}" stroke="${stroke}" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M22 10c10.5 1 16.5 8 16 29H15c0-9 10-6.5 8-21"/><path d="M24 18c.38 2.91-5.55 7.37-8 9-3 2-2.82 4.34-5 4-1.042-.94 1.41-3.04 0-3-1 0 .19 1.23-1 2-1 0-4.003 1-4-4 0-2 6-12 6-12s1.89-1.9 2-3.5c-.73-.994-.5-2-.5-3 1-1 3 2.5 3 2.5h2s.78-1.992 2.5-3c1 0 1 3 1 3"/><circle cx="15" cy="15.5" r="1.2" fill="${inner}" stroke="none"/><path d="M34 39c0-9-3-17-9-22" fill="none" stroke="${inner}" stroke-width="1.2"/></g>`,
    B: `<g fill="${fill}" stroke="${stroke}" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M9 36c3.39-.97 10.11.43 13.5-2 3.39 2.43 10.11 1.03 13.5 2 0 0 1.65.54 3 2-.68.97-1.65.99-3 .5-3.39-.97-10.11.46-13.5-1-3.39 1.46-10.11.03-13.5 1-1.354.49-2.323.47-3-.5 1.354-1.94 3-2 3-2z"/><path d="M15 32c2.5 2.5 12.5 2.5 15 0 .5-1.5 0-2 0-2 0-2.5-2.5-4-2.5-4 5.5-1.5 6-11.5-5-15.5-11 4-10.5 14-5 15.5 0 0-2.5 1.5-2.5 4 0 0-.5.5 0 2z"/><circle cx="22.5" cy="8" r="2.5"/><path d="M17.5 26h10M15 30h15m-7.5-14.5v5M20 18h5" fill="none" stroke="${inner}" stroke-width="1.2"/></g>`,
    Q: `<g fill="${fill}" stroke="${stroke}" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><circle cx="6" cy="12" r="2.5"/><circle cx="14" cy="9" r="2.5"/><circle cx="22.5" cy="8" r="2.5"/><circle cx="31" cy="9" r="2.5"/><circle cx="39" cy="12" r="2.5"/><path d="M9 26c8.5-1.5 21-1.5 27 0l2.5-12.5L31 25l-.3-14.1-5.2 13.6-3-14.5-3 14.5-5.2-13.6L14 25 6.5 13.5 9 26z"/><path d="M9 26c0 2 1.5 2 2.5 4 1 1.5 1 1 .5 3.5-1.5 1-1.5 2.5-1.5 2.5-1.5 1.5.5 2.5.5 2.5 6.5 1 16.5 1 23 0 0 0 1.5-1 0-2.5 0 0 .5-1.5-1-2.5-.5-2.5-.5-2 .5-3.5 1-2 2.5-2 2.5-4-8.5-1.5-18.5-1.5-27 0z"/><path d="M11.5 30c3.5-1 18.5-1 22 0M12 33.5c6-1 15-1 21 0" fill="none" stroke="${inner}" stroke-width="1.2"/></g>`,
    K: `<g fill="${fill}" stroke="${stroke}" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M22.5 11.63V6M20 8h5" fill="none" stroke="${stroke}" stroke-width="1.8"/><path d="M22.5 25s4.5-7.5 3-10.5c0 0-1-2.5-3-2.5s-3 2.5-3 2.5c-1.5 3 3 10.5 3 10.5" fill="${fill}" stroke="${stroke}"/><path d="M11.5 37c5.5 3.5 15.5 3.5 21 0v-7s9-4.5 6-10.5c-4-6.5-13.5-3.5-16 4V27v-3.5c-3.5-7.5-13-10.5-16-4-3 6 5 10 5 10V37z"/><path d="M11.5 30c5.5-3 15.5-3 21 0m-21 3.5c5.5-3 15.5-3 21 0m-21 3.5c5.5-3 15.5-3 21 0" fill="none" stroke="${inner}" stroke-width="1.2"/></g>`
  };
  return `<svg viewBox="0 0 45 45" aria-hidden="true">${shapes[t] || ""}</svg>`;
}
const CHESS_VAL = { P: 100, N: 320, B: 330, R: 500, Q: 900, K: 20000 };
let chessGame = null;
let chessSetupStrength = 1;
let chessSetupSide = "random";
let chessPendingRequest = null;

function chessInitBoard() {
  const b = Array.from({ length: 8 }, () => Array(8).fill(null));
  const back = ["R", "N", "B", "Q", "K", "B", "N", "R"];
  for (let c = 0; c < 8; c++) {
    b[0][c] = "b" + back[c]; b[1][c] = "bP";
    b[6][c] = "wP"; b[7][c] = "w" + back[c];
  }
  return b;
}
function chessCloneBoard(b) { return b.map(r => r.slice()); }
function chessFindKing(b, col) {
  for (let r = 0; r < 8; r++) for (let c = 0; c < 8; c++) if (b[r][c] === col + "K") return [r, c];
  return null;
}
function chessIsSquareAttacked(b, tr, tc, byCol) {
  const dir = byCol === "w" ? -1 : 1;
  for (const dc of [-1, 1]) {
    const pr = tr - dir, pc = tc + dc;
    if (pr >= 0 && pr < 8 && pc >= 0 && pc < 8 && b[pr][pc] === byCol + "P") return true;
  }
  for (const [dr, dc] of [[-2,-1],[-2,1],[-1,-2],[-1,2],[1,-2],[1,2],[2,-1],[2,1]]) {
    const r = tr + dr, c = tc + dc;
    if (r >= 0 && r < 8 && c >= 0 && c < 8 && b[r][c] === byCol + "N") return true;
  }
  for (let dr = -1; dr <= 1; dr++) for (let dc = -1; dc <= 1; dc++) {
    if (!dr && !dc) continue;
    const r = tr + dr, c = tc + dc;
    if (r >= 0 && r < 8 && c >= 0 && c < 8 && b[r][c] === byCol + "K") return true;
  }
  for (const [dr, dc] of [[-1,0],[1,0],[0,-1],[0,1]]) {
    let r = tr + dr, c = tc + dc;
    while (r >= 0 && r < 8 && c >= 0 && c < 8) {
      if (b[r][c]) { if (b[r][c] === byCol + "R" || b[r][c] === byCol + "Q") return true; break; }
      r += dr; c += dc;
    }
  }
  for (const [dr, dc] of [[-1,-1],[-1,1],[1,-1],[1,1]]) {
    let r = tr + dr, c = tc + dc;
    while (r >= 0 && r < 8 && c >= 0 && c < 8) {
      if (b[r][c]) { if (b[r][c] === byCol + "B" || b[r][c] === byCol + "Q") return true; break; }
      r += dr; c += dc;
    }
  }
  return false;
}
function chessInCheck(b, col) {
  const k = chessFindKing(b, col);
  return k ? chessIsSquareAttacked(b, k[0], k[1], col === "w" ? "b" : "w") : false;
}
function chessRawMoves(b, r, c, castle) {
  const p = b[r][c]; if (!p) return [];
  const col = p[0], type = p[1], opp = col === "w" ? "b" : "w", moves = [];
  const add = (nr, nc, extra = {}) => { if (nr >= 0 && nr < 8 && nc >= 0 && nc < 8) moves.push({ fr: r, fc: c, tr: nr, tc: nc, ...extra }); };
  if (type === "P") {
    const dir = col === "w" ? -1 : 1, start = col === "w" ? 6 : 1;
    if (r + dir >= 0 && r + dir < 8 && !b[r + dir][c]) {
      add(r + dir, c);
      if (r === start && !b[r + 2 * dir][c]) add(r + 2 * dir, c);
    }
    for (const dc of [-1, 1]) {
      const nr = r + dir, nc = c + dc;
      if (nr >= 0 && nr < 8 && nc >= 0 && nc < 8 && b[nr][nc]?.[0] === opp) add(nr, nc);
    }
  } else if (type === "N") {
    for (const [dr, dc] of [[-2,-1],[-2,1],[-1,-2],[-1,2],[1,-2],[1,2],[2,-1],[2,1]]) {
      const nr = r + dr, nc = c + dc;
      if (nr >= 0 && nr < 8 && nc >= 0 && nc < 8 && b[nr][nc]?.[0] !== col) add(nr, nc);
    }
  } else if (type === "K") {
    for (let dr = -1; dr <= 1; dr++) for (let dc = -1; dc <= 1; dc++) {
      if (!dr && !dc) continue;
      const nr = r + dr, nc = c + dc;
      if (nr >= 0 && nr < 8 && nc >= 0 && nc < 8 && b[nr][nc]?.[0] !== col) add(nr, nc);
    }
    if (castle && !chessInCheck(b, col)) {
      const row = col === "w" ? 7 : 0;
      if (r === row && c === 4) {
        if (castle[col + "K"] && !b[row][5] && !b[row][6] && b[row][7] === col + "R" && !chessIsSquareAttacked(b, row, 5, opp) && !chessIsSquareAttacked(b, row, 6, opp)) add(row, 6, { castle: "K" });
        if (castle[col + "Q"] && !b[row][3] && !b[row][2] && !b[row][1] && b[row][0] === col + "R" && !chessIsSquareAttacked(b, row, 3, opp) && !chessIsSquareAttacked(b, row, 2, opp)) add(row, 2, { castle: "Q" });
      }
    }
  } else {
    const dirs = type === "R" ? [[-1,0],[1,0],[0,-1],[0,1]] : type === "B" ? [[-1,-1],[-1,1],[1,-1],[1,1]] : [[-1,0],[1,0],[0,-1],[0,1],[-1,-1],[-1,1],[1,-1],[1,1]];
    for (const [dr, dc] of dirs) {
      let nr = r + dr, nc = c + dc;
      while (nr >= 0 && nr < 8 && nc >= 0 && nc < 8) {
        if (!b[nr][nc]) add(nr, nc);
        else { if (b[nr][nc][0] === opp) add(nr, nc); break; }
        nr += dr; nc += dc;
      }
    }
  }
  return moves;
}
function chessApplyMove(b, m, castle) {
  const nb = chessCloneBoard(b), p = nb[m.fr][m.fc], col = p[0];
  nb[m.tr][m.tc] = (p[1] === "P" && (m.tr === 0 || m.tr === 7)) ? col + "Q" : p;
  nb[m.fr][m.fc] = null;
  if (m.castle === "K") { nb[m.tr][5] = nb[m.tr][7]; nb[m.tr][7] = null; }
  if (m.castle === "Q") { nb[m.tr][3] = nb[m.tr][0]; nb[m.tr][0] = null; }
  const nc = { ...castle };
  if (p === "wK") { nc.wK = false; nc.wQ = false; }
  if (p === "bK") { nc.bK = false; nc.bQ = false; }
  if (m.fr === 7 && m.fc === 7) nc.wK = false;
  if (m.fr === 7 && m.fc === 0) nc.wQ = false;
  if (m.fr === 0 && m.fc === 7) nc.bK = false;
  if (m.fr === 0 && m.fc === 0) nc.bQ = false;
  return { board: nb, castle: nc };
}
function chessLegalMoves(b, col, castle) {
  const out = [];
  for (let r = 0; r < 8; r++) for (let c = 0; c < 8; c++) {
    if (b[r][c]?.[0] !== col) continue;
    for (const m of chessRawMoves(b, r, c, castle)) {
      const { board: nb } = chessApplyMove(b, m, castle);
      if (!chessInCheck(nb, col)) out.push(m);
    }
  }
  return out;
}
function chessEvalBoard(b, aiCol) {
  let score = 0;
  for (let r = 0; r < 8; r++) for (let c = 0; c < 8; c++) {
    const p = b[r][c]; if (!p) continue;
    const center = (3.5 - Math.abs(3.5 - r)) + (3.5 - Math.abs(3.5 - c));
    const v = (CHESS_VAL[p[1]] || 0) + center * 4;
    score += p[0] === aiCol ? v : -v;
  }
  return score;
}
function chessPickAiMove(b, aiCol, castle, strength) {
  const moves = chessLegalMoves(b, aiCol, castle);
  if (!moves.length) return null;
  if (strength <= 2 && Math.random() < 0.55) return moves[Math.floor(Math.random() * moves.length)];
  const depth = strength >= 5 ? 2 : 1;
  const opp = aiCol === "w" ? "b" : "w";
  let bestScore = -1e9, bestMoves = [];
  for (const m of moves) {
    const { board: b1, castle: c1 } = chessApplyMove(b, m, castle);
    let sc;
    if (depth === 1) {
      sc = chessEvalBoard(b1, aiCol) + (Math.random() * (strength <= 3 ? 35 : 8));
    } else {
      const oppMoves = chessLegalMoves(b1, opp, c1);
      if (!oppMoves.length) sc = chessInCheck(b1, opp) ? 99999 : 0;
      else {
        let worst = 1e9;
        for (const om of oppMoves) {
          const { board: b2 } = chessApplyMove(b1, om, c1);
          const e = chessEvalBoard(b2, aiCol);
          if (e < worst) worst = e;
        }
        sc = worst + (Math.random() * (9 - strength) * 3);
      }
    }
    if (sc > bestScore) { bestScore = sc; bestMoves = [m]; }
    else if (sc === bestScore) bestMoves.push(m);
  }
  return bestMoves[Math.floor(Math.random() * bestMoves.length)];
}

function openChessSetupPanel(view = "menu") {
  const renderMenu = () => {
    openAppPanel("chess", "Chess", `
      <div class="chess-menu-list">
        <button type="button" class="chess-menu-btn" id="chessModeCpuBtn"><span>🖥️</span><span>Play against computer</span></button>
        <button type="button" class="chess-menu-btn" id="chessModeFriendBtn"><span>👤</span><span>Challenge a friend</span></button>
        <button type="button" class="chess-menu-btn" id="chessModeLobbyBtn"><span>👥</span><span>Create lobby game (2 Players)</span></button>
      </div>`, () => {
        $("chessModeCpuBtn").onclick = () => openChessSetupPanel("cpu");
        $("chessModeFriendBtn").onclick = () => openChessSetupPanel("friend");
        $("chessModeLobbyBtn").onclick = () => openChessSetupPanel("lobby");
      });
  };
  if (view === "menu") return renderMenu();
  if (view === "cpu") {
    openAppPanel("chess", "Play against computer", `
      <div class="chess-setup-box">
        <div class="chess-setup-label">Strength</div>
        <div class="chess-strength-row" id="chessStrRow">${[1,2,3,4,5,6,7,8].map(n => `<button type="button" data-str="${n}" class="${chessSetupStrength===n?"active":""}">${n}</button>`).join("")}</div>
        <div class="chess-setup-label">Side</div>
        <div class="chess-side-row" id="chessSideRow">
          <button type="button" data-side="w" class="${chessSetupSide==="w"?"active":""}"><span class="cs-k">♔</span><span>White</span></button>
          <button type="button" data-side="random" class="${chessSetupSide==="random"?"active":""}"><span class="cs-k">♚</span><span>Random side</span></button>
          <button type="button" data-side="b" class="${chessSetupSide==="b"?"active":""}"><span class="cs-k">♚</span><span>Black</span></button>
        </div>
        <button type="button" class="chess-go-btn" id="chessStartCpuBtn">Play against computer</button>
        <button type="button" class="btn-glass" id="chessBackMenuBtn" style="padding:7px;font-size:12px;">← Back</button>
      </div>`, () => {
        $("chessStrRow").querySelectorAll("button").forEach(b => { b.onclick = () => { chessSetupStrength = Number(b.dataset.str); openChessSetupPanel("cpu"); }; });
        $("chessSideRow").querySelectorAll("button").forEach(b => { b.onclick = () => { chessSetupSide = b.dataset.side; openChessSetupPanel("cpu"); }; });
        $("chessBackMenuBtn").onclick = () => openChessSetupPanel("menu");
        $("chessStartCpuBtn").onclick = () => startChessGame("cpu");
      });
    return;
  }
  const peersInRoom = (currentRoom()?.members || []).filter(m => !isMeMember(m));
  openAppPanel("chess", view === "friend" ? "Challenge a friend" : "Create lobby game", `
    <div class="chess-setup-box">
      <div class="chess-setup-label">Side</div>
      <div class="chess-side-row" id="chessSideRow">
        <button type="button" data-side="w" class="${chessSetupSide==="w"?"active":""}"><span class="cs-k">♔</span><span>White</span></button>
        <button type="button" data-side="random" class="${chessSetupSide==="random"?"active":""}"><span class="cs-k">♚</span><span>Random side</span></button>
        <button type="button" data-side="b" class="${chessSetupSide==="b"?"active":""}"><span class="cs-k">♚</span><span>Black</span></button>
      </div>
      ${peersInRoom.length ? `<div class="chess-setup-label">Invite Room Member (2 Players Max)</div><select id="chessInviteSel" class="rs-select">${peersInRoom.map(p => `<option value="${escapeHtml(p.name)}">${escapeHtml(p.name)}</option>`).join("")}</select>` : `<div style="font-size:11.5px;color:#94a3b8;text-align:center;">Waiting for a 2nd player in room (others watch as spectators).</div>`}
      <button type="button" class="chess-go-btn" id="chessStart2pBtn">${view === "friend" ? "Challenge a friend" : "Create lobby game"}</button>
      <button type="button" class="btn-glass" id="chessBackMenuBtn" style="padding:7px;font-size:12px;">← Back</button>
    </div>`, () => {
      $("chessSideRow").querySelectorAll("button").forEach(b => { b.onclick = () => { chessSetupSide = b.dataset.side; openChessSetupPanel(view); }; });
      $("chessBackMenuBtn").onclick = () => openChessSetupPanel("menu");
      $("chessStart2pBtn").onclick = () => startChessGame(view, $("chessInviteSel")?.value || "");
    });
}
function startChessGame(mode, invitedName = "") {
  const myCol = chessSetupSide === "random" ? (Math.random() < 0.5 ? "w" : "b") : chessSetupSide;
  chessGame = {
    mode,
    board: chessInitBoard(),
    castle: { wK: true, wQ: true, bK: true, bQ: true },
    turn: "w",
    myCol,
    flipped: myCol === "b",
    selected: null,
    legalForSel: [],
    lastMove: null,
    over: null,
    strength: chessSetupStrength,
    whiteName: myCol === "w" ? (currentUser.name || "You") : (mode === "cpu" ? `Stockfish level ${chessSetupStrength}` : (invitedName || "Open Seat (2nd Player)")),
    blackName: myCol === "b" ? (currentUser.name || "You") : (mode === "cpu" ? `Stockfish level ${chessSetupStrength}` : (invitedName || "Open Seat (2nd Player)")),
    history: []
  };
  renderChessStage();
  if (mode === "cpu" && chessGame.turn !== chessGame.myCol) setTimeout(chessRunCpuTurn, 420);
}
function chessRunCpuTurn() {
  if (!chessGame || chessGame.mode !== "cpu" || chessGame.over) return;
  const aiCol = chessGame.myCol === "w" ? "b" : "w";
  if (chessGame.turn !== aiCol) return;
  const mv = chessPickAiMove(chessGame.board, aiCol, chessGame.castle, chessGame.strength);
  if (!mv) { chessGame.over = chessInCheck(chessGame.board, aiCol) ? "Checkmate! You win!" : "Stalemate — Draw"; renderChessStage(); return; }
  chessCommitMove(mv);
}
function chessCommitMove(mv) {
  if (!chessGame || chessGame.over) return;
  chessGame.history.push({ board: chessCloneBoard(chessGame.board), castle: { ...chessGame.castle }, turn: chessGame.turn, lastMove: chessGame.lastMove });
  const res = chessApplyMove(chessGame.board, mv, chessGame.castle);
  chessGame.board = res.board; chessGame.castle = res.castle; chessGame.lastMove = mv;
  chessGame.turn = chessGame.turn === "w" ? "b" : "w";
  chessGame.selected = null; chessGame.legalForSel = [];
  const nextMoves = chessLegalMoves(chessGame.board, chessGame.turn, chessGame.castle);
  if (!nextMoves.length) {
    chessGame.over = chessInCheck(chessGame.board, chessGame.turn)
      ? `Checkmate! ${chessGame.turn === "w" ? "Black" : "White"} wins!`
      : "Stalemate — Draw";
  }
  renderChessStage();
  if (chessGame.mode !== "cpu" && currentRoomId) {
    socket?.emit("game-sync", { roomId: currentRoomId, game: "chess", state: { board: chessGame.board, castle: chessGame.castle, turn: chessGame.turn, lastMove: chessGame.lastMove, over: chessGame.over } });
  }
  if (chessGame.mode === "cpu" && !chessGame.over && chessGame.turn !== chessGame.myCol) setTimeout(chessRunCpuTurn, 360);
}
function renderChessStage() {
  if (!chessGame || !$("spotlightArea")) return;
  closeTilePhotoPreview();
  isGameActive = true;
  syncGameStopBtn();
  const g = chessGame, topCol = g.flipped ? "w" : "b", botCol = g.flipped ? "b" : "w";
  const topName = topCol === "w" ? g.whiteName : g.blackName;
  const botName = botCol === "w" ? g.whiteName : g.blackName;
  const inCheckCol = chessInCheck(g.board, g.turn) ? g.turn : null;
  const files = ["a","b","c","d","e","f","g","h"];
  let sqHtml = "";
  for (let vi = 0; vi < 8; vi++) {
    for (let vj = 0; vj < 8; vj++) {
      const r = g.flipped ? 7 - vi : vi, c = g.flipped ? 7 - vj : vj;
      const isLight = (r + c) % 2 === 0;
      const p = g.board[r][c];
      const isSel = g.selected && g.selected[0] === r && g.selected[1] === c;
      const isLegal = g.legalForSel.some(m => m.tr === r && m.tc === c);
      const isLast = g.lastMove && ((g.lastMove.fr === r && g.lastMove.fc === c) || (g.lastMove.tr === r && g.lastMove.tc === c));
      const isChk = inCheckCol && p === inCheckCol + "K";
      const cls = `chess-sq ${isLight ? "light" : "dark"}${isSel ? " selected" : ""}${isLegal ? " legal" : ""}${p ? " has-piece" : ""}${isLast ? " last-move" : ""}${isChk ? " in-check" : ""}`;
      const rankLbl = vj === 7 ? `<span class="chess-coord-rank">${8 - r}</span>` : "";
      const fileLbl = vi === 7 ? `<span class="chess-coord-file">${files[c]}</span>` : "";
      const pieceHtml = p ? `<span class="chess-piece">${chessPieceSvg(p)}</span>` : "";
      sqHtml += `<div class="${cls}" data-cr="${r}" data-cc="${c}">${rankLbl}${fileLbl}${pieceHtml}</div>`;
    }
  }
  const myTurn = !g.over && (g.mode !== "cpu" || g.turn === g.myCol);
  const statusMain = g.over || (myTurn ? `You play the ${g.myCol === "w" ? "white" : "black"} pieces` : "Computer is thinking...");
  const statusSub = g.over ? "Game finished" : (inCheckCol ? "Check!" : (myTurn ? "It's your turn!" : "Please wait"));
  const reqHtml = chessPendingRequest ? `<div class="chess-req-bar"><span><strong>${escapeHtml(chessPendingRequest)}</strong> wants to play as 2nd player</span><div class="chess-req-btns"><button type="button" class="chess-req-accept" id="chessReqAccept">Accept</button><button type="button" class="chess-req-decline" id="chessReqDecline">Decline</button></div></div>` : "";
  $("spotlightArea").innerHTML = `
    <div class="chess-stage-wrap" id="chessStageWrap">
      <div class="chess-bar-card">
        <div class="chess-bar-left">
          <span class="chess-dot ${g.turn === topCol && !g.over ? "active" : ""}"></span>
          <span style="white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${escapeHtml(topName)}</span>
        </div>
        <div class="chess-bar-actions">
          ${g.mode !== "cpu" ? `<button type="button" class="chess-inv-plus" id="chessInviteFriendBtn" title="Invite Friend (Max 2P)">+ Friend</button>` : ""}
          <button type="button" id="chessFlipBtn" title="Flip Board">⇅</button>
          <button type="button" id="chessUndoBtn" title="Takeback Move">◀</button>
          <button type="button" id="chessRestartBtn" title="New Game">↻</button>
          <button type="button" id="chessSetupBtn" title="Game Setup">☰</button>
          <button type="button" id="chessCloseBtn" title="Close Board">✖</button>
        </div>
      </div>
      ${reqHtml}
      <div class="chess-board" id="chessBoardEl">${sqHtml}</div>
      <div class="chess-bar-card">
        <div class="chess-bar-left">
          <span class="chess-dot ${g.turn === botCol && !g.over ? "active" : ""}"></span>
          <div style="min-width:0;">
            <div style="font-weight:700;">${escapeHtml(botName)}</div>
            <div style="font-size:11px;color:#475569;">${escapeHtml(statusMain)} · <strong>${escapeHtml(statusSub)}</strong></div>
          </div>
        </div>
        <div class="chess-bar-actions">
          <button type="button" id="chessDrawBtn" title="Draw / Reset">½</button>
          <button type="button" id="chessResignBtn" title="Resign">⚑</button>
        </div>
      </div>
    </div>`;
  $("chessInviteFriendBtn")?.addEventListener("click", () => {
    openGameFriendInviteOverlay($("chessStageWrap"), "Chess", f => {
      if (g.myCol === "w") g.blackName = f.name || "Friend";
      else g.whiteName = f.name || "Friend";
      renderChessStage();
    });
  });
  $("chessBoardEl")?.addEventListener("click", e => {
    const sq = e.target.closest("[data-cr]");
    if (!sq || g.over) return;
    if (g.mode === "cpu" && g.turn !== g.myCol) return;
    const r = Number(sq.dataset.cr), c = Number(sq.dataset.cc);
    const mv = g.legalForSel.find(m => m.tr === r && m.tc === c);
    if (mv) { chessCommitMove(mv); return; }
    if (g.board[r][c]?.[0] === g.turn) {
      g.selected = [r, c];
      g.legalForSel = chessLegalMoves(g.board, g.turn, g.castle).filter(m => m.fr === r && m.fc === c);
    } else {
      g.selected = null; g.legalForSel = [];
    }
    renderChessStage();
  });
  $("chessFlipBtn").onclick = () => { g.flipped = !g.flipped; renderChessStage(); };
  $("chessUndoBtn").onclick = () => {
    if (!g.history.length) return;
    const prev = g.mode === "cpu" && g.history.length >= 2 ? (g.history.pop(), g.history.pop()) : g.history.pop();
    if (!prev) return;
    g.board = prev.board; g.castle = prev.castle; g.turn = prev.turn; g.lastMove = prev.lastMove; g.over = null; g.selected = null; g.legalForSel = [];
    renderChessStage();
  };
  $("chessRestartBtn").onclick = () => startChessGame(g.mode);
  $("chessSetupBtn").onclick = () => openChessSetupPanel("menu");
  $("chessCloseBtn").onclick = () => stopActiveGame();
  $("chessDrawBtn").onclick = () => { if (!g.over) { g.over = "Game drawn by agreement"; renderChessStage(); } };
  $("chessResignBtn").onclick = () => { if (!g.over) { g.over = `${g.myCol === "w" ? "Black" : "White"} wins (Resigned)`; renderChessStage(); } };
  $("chessReqAccept")?.addEventListener("click", () => { if (chessPendingRequest) { if (g.myCol === "w") g.blackName = chessPendingRequest; else g.whiteName = chessPendingRequest; chessPendingRequest = null; renderChessStage(); } });
  $("chessReqDecline")?.addEventListener("click", () => { chessPendingRequest = null; renderChessStage(); });
}
function playYoutubeAsStream(v) { myYtVideo = v; $("stopYtBtn").style.display = "flex"; showYoutubeInSpotlight(v, currentUser.name); socket?.emit("yt-stream-update", { roomId: currentRoomId, video: v }); }
function stopMyYoutubeStream() { myYtVideo = null; $("stopYtBtn").style.display = "none"; resetSpotlightHint(); socket?.emit("yt-stream-update", { roomId: currentRoomId, video: null }); }
function showYoutubeInSpotlight(v, name) { $("spotlightArea").innerHTML = `<iframe id="yt-iframe" class="spotlight-yt-frame" src="https://www.youtube-nocookie.com/embed/${encodeURIComponent(v.videoId)}?enablejsapi=1&autoplay=1" allow="autoplay; encrypted-media" allowfullscreen></iframe><div style="font-size:13px;color:#f87171;">${escapeHtml(name)}: ${escapeHtml(v.title || "YouTube")}</div>`; }
function toggleIpShield() { ipShieldEnabled = !ipShieldEnabled; roomSettings.ipShield = ipShieldEnabled; saveRoomSettings(); $("ipShieldTile")?.classList.toggle("active", ipShieldEnabled); }

function showUnfollowConfirm(uid, name) { pendingFollowUser = null; pendingUnfollowUid = uid; $("unfollowConfirmBar")?.classList.remove("is-follow"); $("unfollowConfirmYes").textContent = "Unfollow"; $("unfollowConfirmText").textContent = `Unfollow ${name || "this user"}?`; $("unfollowConfirmBar").style.display = "flex"; renderSocialList(); }
function showFollowConfirm(user) { pendingUnfollowUid = null; pendingFollowUser = user; $("unfollowConfirmBar")?.classList.add("is-follow"); $("unfollowConfirmYes").textContent = "Follow"; $("unfollowConfirmText").textContent = `Confirm to follow ${user?.name || "this user"}?`; $("unfollowConfirmBar").style.display = "flex"; renderSocialList(); }
function hideUnfollowConfirm() { pendingUnfollowUid = null; pendingFollowUser = null; $("unfollowConfirmBar")?.classList.remove("is-follow"); $("unfollowConfirmBar").style.display = "none"; renderSocialList(); }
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
function toggleFollowersMode() {
  showingFollowersMode = !showingFollowersMode;
  document.querySelector("#socialSignedIn .btn-followers-pill")?.classList.toggle("active", showingFollowersMode);
  document.querySelector("#socialSignedIn .social-filter-row")?.classList.toggle("followers-active", showingFollowersMode);
  renderSocialList();
}
function toggleRoomFollowersMode() {
  roomShowingFollowersMode = !roomShowingFollowersMode;
  $("roomFollowersBtn")?.classList.toggle("active", roomShowingFollowersMode);
  document.querySelector("#roomSocialPeople .social-filter-row")?.classList.toggle("followers-active", roomShowingFollowersMode);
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
  const dot = $("socialUnreadDot");
  if (!dot) return;
  if (!currentUser.uid) { dot.style.display = "none"; return; }
  const unreadSenders = new Set(friendsChatMsgs.filter(m => m.uid !== currentUser.uid && (!m.toUid || m.toUid === currentUser.uid) && hasUnreadFriendDm(m.uid)).map(m => String(m.uid)));
  const count = unreadSenders.size;
  dot.textContent = count > 99 ? "99+" : String(count);
  dot.style.display = count ? "inline-block" : "none";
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
    const pinned = pinnedFriendUids.includes(String(f.uid)), isTarget = pendingUnfollowUid === f.uid, isFollowTarget = pendingFollowUser?.uid === f.uid;
    const isFollowing = myFollowing.some(x => x.uid === f.uid);
    const hasUnread = hasUnreadFriendDm(f.uid);
    return `<div class="social-item ${isTarget ? "unfollow-target" : isFollowTarget ? "follow-target" : ""}"><button type="button" class="btn-star-pin ${pinned ? "pinned" : ""}" data-pin-uid="${escapeHtml(f.uid)}">${pinned ? "★" : "☆"}</button><div class="social-item-left" data-open-dm="${escapeHtml(f.uid)}" data-open-name="${escapeHtml(f.name || "")}" data-open-img="${escapeHtml(f.img || "")}"><div class="avatar-status-wrap"><img src="${escapeHtml(f.img || FALLBACK_IMG)}" onerror="this.src='${FALLBACK_IMG}'"/>${isUserOnline(f.uid) ? `<span class="online-dot"></span>` : ""}${hasUnread ? `<span class="dm-unread-dot" aria-label="Unread message"></span>` : ""}</div><div class="social-item-text"><span class="social-item-name">${escapeHtml(f.name || f.uid)}</span>${uRoom ? `<span class="social-item-sub">In: ${escapeHtml(uRoom.topic)}</span>` : ""}</div></div><div class="social-actions vh-social-actions"><button type="button" class="vh-social-mail-btn ${hasUnread ? "has-unread" : ""}" data-social-mail-uid="${escapeHtml(f.uid)}" title="Open Chat" aria-label="Open chat with ${escapeHtml(f.name || "user")}">${SVG_MAIL}</button>${uRoom && !inMyRoom ? `<button type="button" class="vh-social-call-btn" data-preview-room="${escapeHtml(f.uid)}" title="Join Room" aria-label="Preview ${escapeHtml(f.name || "user")}'s room">${SVG_PHONE}</button>` : ""}${showingFollowersMode && !isFollowing ? `<button type="button" class="btn-icon-clean follow-plus" data-follow-uid="${escapeHtml(f.uid)}" data-follow-name="${escapeHtml(f.name || "")}" data-follow-img="${escapeHtml(f.img || "")}" aria-label="Follow ${escapeHtml(f.name || "user")}" title="Follow">${SVG_FOLLOW_PLUS}</button>` : !showingFollowersMode ? `<button type="button" class="btn-icon-clean unfollow" data-unfollow="${escapeHtml(f.uid)}" data-unfollow-name="${escapeHtml(f.name || "")}" aria-label="Unfollow ${escapeHtml(f.name || "user")}" title="Unfollow">${SVG_UNFOLLOW}</button>` : ""}</div></div>`;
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
    let av = r.members.slice(0, 10).map(m => `<div class="member-slot" onclick='openMemberProfilePopover(event,${JSON.stringify(m).replace(/'/g, "&#39;")})'><div class="member-hover-tip"><strong>${escapeHtml(m.name)}</strong><span>Click for more details</span></div><img src="${escapeHtml(m.img)}" class="avatar-img-circle" onerror="this.src='${FALLBACK_IMG}'"/><span class="likes-count">♥ ${m.likes || 0}</span></div>`).join("");
    if (!r.maxUsers && !r.members.length) av = `<div class="unlimited-pill">Unlimited spots open</div>`;
    else if (r.maxUsers > 0) for (let i = r.members.slice(0, 10).length; i < Math.min(r.maxUsers, 10); i++) av += `<div class="avatar-empty"></div>`;
    const micBadge = r.micPerm === "owner" ? `<span class="badge-mic-svg muted">${SVG_STUDIO_MIC_OFF}</span>` : r.micPerm === "roles" ? `<span class="badge-mic-svg roles">${SVG_STUDIO_MIC}</span><span class="badge-bars"><i></i><i></i><i class="off"></i></span>` : `<span class="badge-mic-svg all">${SVG_STUDIO_MIC}</span>`;
    const card = document.createElement("div"); card.className = `room-card ${mine ? "my-room" : ""} ${full ? "is-full" : ""} ${locked ? "is-locked" : ""}`;
    card.innerHTML = `<div><div class="card-header"><div class="card-title-group"><span class="card-logo-wrap">${VH_LOGO_SVG}</span><div><span class="card-lang">${escapeHtml(r.language)}</span><span class="card-level">${escapeHtml(r.level)}</span><span class="card-status-icons">${micBadge}${overflow > 0 ? `<button type="button" class="badge-overflow" onclick="event.stopPropagation();alert('${r.members.length} users inside.');">+${overflow}</button>` : ""}</span>${mine ? `<span class="card-badge-you">Yours</span>` : ""}</div></div><div class="card-actions-right">${mine ? `<button type="button" class="card-edit-btn" onclick="openEditGroupModal('${r.id}')">${SVG_EDIT}</button>` : ""}<button type="button" class="card-gear-btn" onclick="openRoomPopover(event,'${r.id}')">${SVG_GEAR}</button></div></div><div class="card-topic">${escapeHtml(r.topic)}</div><div class="avatars-row">${av}</div></div><button type="button" class="btn-join-dashed" ${(locked && !mine) || full ? "disabled" : `onclick="joinRoom('${r.id}')"`}>${locked && !mine ? "Room locked" : full ? "This group is full." : (r.micPerm === "owner" ? "Join and chat now" : "Join and talk now")}</button>`;
    box.appendChild(card);
  });
}

function resetSpotlightHint() { activeSpotlightKey = null; if ($("spotlightArea")) $("spotlightArea").innerHTML = ""; }
function showVideoInSpotlight(stream, label, muted = true) { closeTilePhotoPreview(); if (!$("spotlightArea")) return; $("spotlightArea").innerHTML = `<video id="spotlightLiveVideo" class="spotlight-video" autoplay playsinline ${muted ? "muted" : ""}></video><div style="font-size:13px;color:#7dd3fc;">${escapeHtml(label)}</div>`; const v = $("spotlightLiveVideo"); if (v) { v.srcObject = stream; applyBeautyFilter(); } }
function spotlightMember(m, color, tile) {
  closeTilePhotoPreview();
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
  const sid = String(member?.socketId || tile.dataset.sid || "me");
  if (modal.style.display === "flex" && modal.dataset.sid === sid) {
    closeTilePhotoPreview();
    return;
  }
  const img = tile.querySelector("img");
  let srcUrl = member?.img || img?.src || FALLBACK_IMG;
  if (/googleusercontent\.com/i.test(srcUrl)) srcUrl = srcUrl.replace(/=s\d+(-c)?/i, "=s280$1");
  image.src = srcUrl;
  image.alt = `${member?.name || "Member"} photo`;
  if (caption) caption.textContent = [member?.name || "Member", member?.role || "Guest"].join(" · ");
  modal.dataset.sid = sid;
  modal.style.display = "flex";
}
function closeTilePhotoPreview(event) {
  if (event && event.target !== $("tilePhotoPreview")) return;
  const modal = $("tilePhotoPreview");
  if (modal) {
    modal.style.display = "none";
    delete modal.dataset.sid;
  }
}

async function joinRoom(id, opts = {}) {
  const banUntil = Number(localStorage.getItem("vh_self_ban_until") || "0");
  if (banUntil && Date.now() < banUntil) {
    roomToast(`Self-ban active until ${new Date(banUntil).toLocaleDateString()}.`);
    return;
  }
  const r = rooms.find(x => String(x.id) === String(id)); if (!r) return;
  let roomKey = opts.key || new URLSearchParams(window.location.search).get("key") || "";
  if (r.locked && currentUser.uid !== r.ownerUid && !roomKey && !opts.approved) {
    roomKey = window.prompt("This room is locked. Enter Room Key (or leave blank to request to join):", "") || "";
  }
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
  socket?.emit("join-room", { roomId: id, user: currentUser, key: roomKey, approved: Boolean(opts.approved) }); socket?.emit("mic-state", { on: false }); emitMediaState();
}
function minimizeToLobby() { if (!currentRoomId) return; closeMinimizedLeavePopover(); isRoomMinimized = true; document.body.classList.remove("room-active"); $("roomView").style.display = "none"; $("lobbyView").style.display = "block"; $("lobbyFabs").style.display = "flex"; $("minimizedRoomBar").style.display = "flex"; syncBodyScrollLock(); buildLanguageUI(); }
function restoreRoomView() { if (!currentRoomId) return; closeMinimizedLeavePopover(); isRoomMinimized = false; document.body.classList.add("room-active"); $("minimizedRoomBar").style.display = "none"; $("lobbyView").style.display = "none"; $("roomView").style.display = "flex"; $("lobbyFabs").style.display = "none"; $("socialPanel")?.classList.remove("open"); syncBodyScrollLock(); }
function leaveRoomCompletely() {
  closeMinimizedLeavePopover();
  clearRoomHold();
  if (currentRoomId) socket?.emit("leave-room", currentRoomId);
  stopCamera(); stopScreenShare(); stopMyYoutubeStream(); stopActiveGame(); teardownPeerConnections();
  if (localStream) { localStream.getTracks().forEach(t => t.stop()); localStream = null; } isMicOn = false;
  try { localSrc?.disconnect(); } catch (e) {} localSrc = null; localAnalyser = null; localAnalyserData = null;
  if (monitorGain) monitorGain.gain.value = 0; if (meterAnim) cancelAnimationFrame(meterAnim); if (levelRaf) cancelAnimationFrame(levelRaf); levelRaf = 0;
  currentRoomId = null; isRoomMinimized = false; myHandRaised = false; myStatus = ""; lastStageKey = ""; document.body.classList.remove("room-active"); syncMicUi(); syncRaiseHandUi(); syncVideoCallStopBtn(); closePmSession(); closeRoomPopovers(); resetSpotlightHint();
  $("minimizedRoomBar").style.display = "none"; $("roomView").style.display = "none"; $("lobbyView").style.display = "block"; $("lobbyFabs").style.display = "flex"; syncBodyScrollLock(); buildLanguageUI();
}
function switchRoomSidebar(tab) {
  ["chat", "friends", "apps", "appstore", "settings"].forEach(t => $(`rt${t[0].toUpperCase() + t.slice(1)}Tab`)?.classList.toggle("active", t === tab));
  $("roomChatPane").style.display = tab === "chat" ? "flex" : "none";
  $("roomFriendsPane").style.display = tab === "friends" ? "flex" : "none";
  $("roomAppsPane").style.display = (tab === "apps" || tab === "appstore") ? "flex" : "none";
  $("roomSettingsPane").style.display = tab === "settings" ? "flex" : "none";
  if ($("roomInfoBox")) $("roomInfoBox").style.display = tab === "chat" ? "flex" : "none";
  if (tab === "chat") { chatUnread = 0; updateUnreadBadges(); renderRoomChat(); }
  if (tab === "friends") { renderRoomOpenAvatars(); renderRoomSocial(); renderRoomSocialChats(); }
  if (tab === "appstore") openAppStorePanel();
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

const PREMIUM_COLOR_MAP = {
  blue:   { name: "Blue",   luma: 0.35, bg: "#071a38", grad: "#0f2e63", card: "linear-gradient(155deg,#0d2b59,#123d7a)", cardText: "#ffffff", cardMuted: "#93c5fd", text: "#f8fafc", muted: "#93c5fd", accent: "#0a84ff", accentSoft: "#38bdf8", accentText: "#ffffff", surface: "#0d2244", border: "rgba(56,189,248,0.45)", dot: "rgba(147,197,253,0.16)" },
  black:  { name: "Black",  luma: 0.05, bg: "#05070b", grad: "#11161f", card: "linear-gradient(155deg,#0e121a,#181f2c)", cardText: "#ffffff", cardMuted: "#cbd5e1", text: "#ffffff", muted: "#9ca3af", accent: "#e2e8f0", accentSoft: "#ffffff", accentText: "#05070b", surface: "#0b0f17", border: "rgba(255,255,255,0.28)", dot: "rgba(255,255,255,0.12)" },
  white:  { name: "White",  luma: 0.95, bg: "#f4f7fb", grad: "#e2e8f0", card: "linear-gradient(155deg,#ffffff,#f1f5f9)", cardText: "#0f172a", cardMuted: "#475569", text: "#0f172a", muted: "#475569", accent: "#0f172a", accentSoft: "#334155", accentText: "#ffffff", surface: "#ffffff", border: "rgba(15,23,42,0.2)",    dot: "rgba(15,23,42,0.12)" },
  green:  { name: "Green",  luma: 0.48, bg: "#042218", grad: "#064e3b", card: "linear-gradient(155deg,#063b2a,#0b5c42)", cardText: "#ecfdf5", cardMuted: "#6ee7b7", text: "#ecfdf5", muted: "#6ee7b7", accent: "#10b981", accentSoft: "#34d399", accentText: "#ffffff", surface: "#062c20", border: "rgba(52,211,153,0.45)", dot: "rgba(110,231,183,0.16)" },
  pink:   { name: "Pink",   luma: 0.46, bg: "#28081b", grad: "#500724", card: "linear-gradient(155deg,#420b2c,#6b1046)", cardText: "#fdf2f8", cardMuted: "#f9a8d4", text: "#fdf2f8", muted: "#f9a8d4", accent: "#ec4899", accentSoft: "#f472b6", accentText: "#ffffff", surface: "#330d23", border: "rgba(244,114,182,0.45)", dot: "rgba(249,168,212,0.16)" },
  purple: { name: "Purple", luma: 0.40, bg: "#170b33", grad: "#2e1065", card: "linear-gradient(155deg,#24114f,#3b1a7a)", cardText: "#f5f3ff", cardMuted: "#c4b5fd", text: "#f5f3ff", muted: "#c4b5fd", accent: "#8b5cf6", accentSoft: "#a78bfa", accentText: "#ffffff", surface: "#201045", border: "rgba(167,139,250,0.45)", dot: "rgba(196,181,253,0.16)" },
  red:    { name: "Red",    luma: 0.36, bg: "#26080c", grad: "#450a0a", card: "linear-gradient(155deg,#3d0c12,#63131d)", cardText: "#fef2f2", cardMuted: "#fca5a5", text: "#fef2f2", muted: "#fca5a5", accent: "#ef4444", accentSoft: "#f87171", accentText: "#ffffff", surface: "#330c12", border: "rgba(248,113,113,0.45)", dot: "rgba(252,165,165,0.16)" },
  orange: { name: "Orange", luma: 0.52, bg: "#291204", grad: "#5c2406", card: "linear-gradient(155deg,#471e07,#753009)", cardText: "#fff7ed", cardMuted: "#fdba74", text: "#fff7ed", muted: "#fdba74", accent: "#f97316", accentSoft: "#fb923c", accentText: "#ffffff", surface: "#361807", border: "rgba(251,146,60,0.45)", dot: "rgba(253,186,116,0.18)" },
  gold:   { name: "Gold",   luma: 0.68, bg: "#211903", grad: "#423005", card: "linear-gradient(155deg,#382905,#594108)", cardText: "#fefce8", cardMuted: "#fde047", text: "#fefce8", muted: "#fde047", accent: "#eab308", accentSoft: "#facc15", accentText: "#0f172a", surface: "#2b2005", border: "rgba(250,204,21,0.45)", dot: "rgba(253,224,71,0.18)" },
  teal:   { name: "Teal",   luma: 0.46, bg: "#042224", grad: "#083d40", card: "linear-gradient(155deg,#063336,#0c5257)", cardText: "#f0fdfa", cardMuted: "#5eead4", text: "#f0fdfa", muted: "#5eead4", accent: "#14b8a6", accentSoft: "#2dd4bf", accentText: "#ffffff", surface: "#072e30", border: "rgba(45,212,191,0.45)", dot: "rgba(94,234,212,0.16)" },
  indigo: { name: "Indigo", luma: 0.34, bg: "#0e1133", grad: "#1e1b4b", card: "linear-gradient(155deg,#171c52,#252d7a)", cardText: "#eef2ff", cardMuted: "#a5b4fc", text: "#eef2ff", muted: "#a5b4fc", accent: "#6366f1", accentSoft: "#818cf8", accentText: "#ffffff", surface: "#151a47", border: "rgba(129,140,248,0.45)", dot: "rgba(165,180,252,0.16)" },
  cyan:   { name: "Cyan",   luma: 0.54, bg: "#05222e", grad: "#083d52", card: "linear-gradient(155deg,#073142,#0c4f69)", cardText: "#ecfeff", cardMuted: "#67e8f9", text: "#ecfeff", muted: "#67e8f9", accent: "#06b6d4", accentSoft: "#22d3ee", accentText: "#0f172a", surface: "#082d3d", border: "rgba(34,211,238,0.45)", dot: "rgba(103,232,249,0.18)" }
};
let premiumThemeOn = false;
let premiumThemeColors = [];
try {
  premiumThemeOn = localStorage.getItem("vh_premium_theme_on") === "1";
  const savedCols = JSON.parse(localStorage.getItem("vh_premium_theme_colors") || "[]");
  if (Array.isArray(savedCols)) premiumThemeColors = savedCols.filter(c => PREMIUM_COLOR_MAP[c]).slice(0, 2);
} catch (e) {}

function applyPremiumColorTheme() {
  const active = premiumThemeOn && premiumThemeColors.length > 0;
  document.body.classList.toggle("premium-color-theme", active);
  if ($("premiumThemeToggle")) $("premiumThemeToggle").checked = premiumThemeOn;
  document.querySelectorAll("#ptColorGrid [data-pt-color]").forEach(btn => {
    btn.classList.toggle("active", premiumThemeColors[0] === btn.dataset.ptColor);
  });
  const hint = $("ptActiveHint");
  if (hint) {
    const sel = PREMIUM_COLOR_MAP[premiumThemeColors[0]];
    hint.textContent = active && sel
      ? `Active: ${sel.name} (Dark + Light shade)`
      : "Pick any 1 color theme (Dark + Light shade)";
  }
  const s = document.body.style;
  const vars = ["--pt-bg", "--pt-nav", "--pt-card", "--pt-card-text", "--pt-card-muted", "--pt-text", "--pt-muted", "--pt-accent", "--pt-accent-soft", "--pt-accent-text", "--pt-surface", "--pt-border", "--pt-dot"];
  if (!active) {
    vars.forEach(v => s.removeProperty(v));
    return;
  }
  const c = PREMIUM_COLOR_MAP[premiumThemeColors[0]] || PREMIUM_COLOR_MAP.green;
  const bg = `radial-gradient(circle at 20% 20%, ${c.grad} 0%, ${c.bg} 100%)`;
  s.setProperty("--pt-bg", bg);
  s.setProperty("--pt-nav", c.surface);
  s.setProperty("--pt-card", c.card);
  s.setProperty("--pt-card-text", c.cardText);
  s.setProperty("--pt-card-muted", c.cardMuted);
  s.setProperty("--pt-text", c.text);
  s.setProperty("--pt-muted", c.muted);
  s.setProperty("--pt-accent", c.accent);
  s.setProperty("--pt-accent-soft", c.accentSoft);
  s.setProperty("--pt-accent-text", c.accentText);
  s.setProperty("--pt-surface", c.surface);
  s.setProperty("--pt-border", c.border);
  s.setProperty("--pt-dot", c.dot);
}

document.addEventListener("DOMContentLoaded", () => {
  window.addEventListener("scroll", () => { setScrollArrow((window.innerHeight + window.scrollY) >= (document.body.offsetHeight - 120)); $("roomInfoPopover")?.classList.remove("open"); openRoomPopId = null; });
  if ($("scrollFabBtn")) { setScrollArrow(false); $("scrollFabBtn").addEventListener("click", () => window.scrollTo({ top: (window.innerHeight + window.scrollY) >= (document.body.offsetHeight - 120) ? 0 : document.body.scrollHeight, behavior: "smooth" })); }
  try { const isLight = (localStorage.getItem("vh_theme") || "dark") === "light"; document.body.classList.toggle("light-theme", isLight); if ($("lightThemeToggle")) $("lightThemeToggle").checked = isLight; } catch (e) {}
  $("lightThemeToggle")?.addEventListener("change", e => { const isLight = Boolean(e.target.checked); document.body.classList.toggle("light-theme", isLight); try { localStorage.setItem("vh_theme", isLight ? "light" : "dark"); } catch (err) {} });
  applyPremiumColorTheme();
  $("premiumThemeToggle")?.addEventListener("change", e => {
    premiumThemeOn = Boolean(e.target.checked);
    if (premiumThemeOn && !premiumThemeColors.length) premiumThemeColors = ["green"];
    try { localStorage.setItem("vh_premium_theme_on", premiumThemeOn ? "1" : "0"); localStorage.setItem("vh_premium_theme_colors", JSON.stringify(premiumThemeColors)); } catch (err) {}
    applyPremiumColorTheme();
  });
  $("ptColorGrid")?.addEventListener("click", e => {
    const btn = e.target.closest("[data-pt-color]");
    if (!btn) return;
    const col = btn.dataset.ptColor;
    premiumThemeColors = [col];
    premiumThemeOn = true;
    try { localStorage.setItem("vh_premium_theme_on", "1"); localStorage.setItem("vh_premium_theme_colors", JSON.stringify(premiumThemeColors)); } catch (err) {}
    applyPremiumColorTheme();
  });
  $("copyIdBtn")?.addEventListener("click", async () => { const txt = ($("pdUserId")?.textContent || "").trim(); if (!txt || txt === "—") return; try { await navigator.clipboard.writeText(txt); } catch (e) {} const b = $("copyIdBtn"); b.textContent = "✓ Copied"; b.classList.add("copied"); setTimeout(() => { b.textContent = "Copy ID"; b.classList.remove("copied"); }, 1800); });
  $("sbDaysMinusBtn")?.addEventListener("click", () => { sbSelectedDays = Math.max(1, sbSelectedDays - 1); syncSelfBanDaysUi(); });
  $("sbDaysPlusBtn")?.addEventListener("click", () => { sbSelectedDays = Math.min(7, sbSelectedDays + 1); syncSelfBanDaysUi(); });
  $("sbLiquidBar")?.addEventListener("click", e => {
    const seg = e.target.closest("[data-sb-day]");
    if (!seg) return;
    sbSelectedDays = Number(seg.dataset.sbDay) || 1;
    syncSelfBanDaysUi();
  });
  $("sbSendCodeBtn")?.addEventListener("click", () => {
    generatedSelfBanOtp = String(Math.floor(100000 + Math.random() * 900000));
    const targetEmail = currentUser.email || "your email";
    if ($("sbSendCodeBtn")) $("sbSendCodeBtn").textContent = "Resend confirmation code";
    if ($("sbCodeStatus")) $("sbCodeStatus").textContent = `Confirmation code for ${targetEmail}: ${generatedSelfBanOtp}`;
  });
  $("sbSubmitBtn")?.addEventListener("click", () => {
    if (!$("sbAgreeCheck")?.checked) {
      if ($("sbCodeStatus")) $("sbCodeStatus").textContent = "Please read and agree to the self-ban terms first.";
      return;
    }
    if (!generatedSelfBanOtp || $("sbCodeInput")?.value.trim() !== generatedSelfBanOtp) {
      if ($("sbCodeStatus")) $("sbCodeStatus").textContent = "Please send and enter the valid 6-digit confirmation code.";
      return;
    }
    const days = sbSelectedDays;
    confirmRoomAction(
      "Are you sure?",
      `Your account will be self-banned for ${days} day${days > 1 ? "s" : ""}. No one, including administrators, can unban it early.`,
      "Confirm Self-Ban",
      async () => {
        if (currentUser.uid && db) await db.collection("users").doc(currentUser.uid).set({ selfBanUntil: Date.now() + days * 86400000 }, { merge: true });
        closeSelfBanModal();
        auth?.signOut();
      }
    );
  });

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

  $("unfollowConfirmYes")?.addEventListener("click", async () => { const uid = pendingUnfollowUid, fUser = pendingFollowUser; hideUnfollowConfirm(); if (fUser) await followUser(fUser); else if (uid) await unfollowUser(uid); });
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
  document.querySelectorAll('input[name="socialFilter"]').forEach(r => r.addEventListener("change", e => { showingFollowersMode = false; document.querySelector("#socialSignedIn .btn-followers-pill")?.classList.remove("active"); document.querySelector("#socialSignedIn .social-filter-row")?.classList.remove("followers-active"); socialFilter = e.target.value; renderSocialList(); }));
  $("socialSearchInput")?.addEventListener("input", e => { socialSearch = e.target.value.toLowerCase(); renderSocialList(); });
  $("socialChatSearchInput")?.addEventListener("input", e => { socialChatSearch = e.target.value.toLowerCase(); renderSocialChatList(); });
  $("socialOpenAvatars")?.addEventListener("click", e => { const b = e.target.closest("[data-open-tab-uid]"); if (!b) return; const p = openDmTabs.find(x => x.uid === b.dataset.openTabUid); if (p) { activeDmPeer = p; markFriendDmRead(p.uid); updateSocialUnreadDot(); setSocialView("dm"); } });
  $("socialSignInBtn")?.addEventListener("click", () => auth?.signInWithPopup(provider));
  const handleSocialRowClick = async (e) => {
    const mail = e.target.closest("[data-social-mail-uid]");
    if (mail) { openFriendDm(mail.dataset.socialMailUid); return; }
    const follow = e.target.closest("[data-follow-uid]");
    if (follow) {
      showFollowConfirm({ uid: follow.dataset.followUid, name: follow.dataset.followName, img: follow.dataset.followImg });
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
    if (!e.target.closest(".member-slot") && !e.target.closest(".strip-gear") && !e.target.closest(".upp-inner-card")) closeMemberProfileOverlays();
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
      if ($("pdCreatedAt")) $("pdCreatedAt").textContent = "Created At: " + (u.metadata?.creationTime ? new Date(u.metadata.creationTime).toLocaleDateString("en-GB") : "—");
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
function canUseRoleMedia(room, kind) {
  room = room || currentRoom();
  const rolesObj = kind === "mic" ? room?.micRoles : room?.camRoles;
  const role = myRoleInRoom(room);
  if (rolesObj && typeof rolesObj === "object") {
    if (rolesObj.all) return true;
    if (role === "Owner") return Boolean(rolesObj.owner);
    if (role === "Co-Owner") return Boolean(rolesObj.co);
    return Boolean(rolesObj.guest);
  }
  const p = (kind === "mic" ? room?.micPerm : room?.camPerm) || "all";
  if (p === "none") return false;
  return p === "all" ? true : p === "roles" ? ["Owner", "Co-Owner"].includes(role) : role === "Owner";
}
function canUseMic(room) { return canUseRoleMedia(room, "mic"); }
function canUseCam(room) { return canUseRoleMedia(room, "cam"); }
function enforceRoomMediaPerms(room) {
  room = room || currentRoom();
  if (!room) return;
  if (!canUseMic(room) && isMicOn) {
    isMicOn = false;
    if (localStream) localStream.getAudioTracks().forEach(t => { t.enabled = false; });
    syncMicUi();
    emitMicState();
    renderRoomStage(room.members, true);
    roomToast("Microphone disabled by Room Settings.");
  }
  if (!canUseCam(room) && isCamOn && typeof toggleCamera === "function") {
    isCamOn = false;
    if (localVideoStream) { localVideoStream.getTracks().forEach(t => t.stop()); localVideoStream = null; }
    emitMediaState();
    renderRoomStage(room.members, true);
    roomToast("Camera disabled by Room Settings.");
  }
}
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
  const me = currentRoom()?.members?.find(isMeMember);
  if (me) { me.hand = myHandRaised; renderRoomStage(currentRoom()?.members, true); }
  socket?.emit("raise-hand", { raised: myHandRaised });
  closeRoomPopovers();
}
function toggleHand() { setMyHandRaised(!myHandRaised); }
function toggleMyHandFromMenu() { setMyHandRaised(!myHandRaised); }
function lowerAllHands() {
  if (!["Owner", "Co-Owner"].includes(myRoleInRoom())) {
    closeRoomPopovers();
    return;
  }
  const room = currentRoom();
  if (room?.members) {
    room.members.forEach(m => { m.hand = false; });
    myHandRaised = false;
    syncRaiseHandUi();
    renderRoomStage(room.members, true);
  }
  moderate("lower-all-hands");
  closeRoomPopovers();
}
function openHandPopover() {
  const pop = $("vhHandPopover");
  if (!pop) return;
  const action = $("vhRaiseHandAction");
  const lowerAll = $("vhLowerAllHandsAction");
  if (action) {
    const label = action.querySelector("span:last-child");
    if (label) label.textContent = myHandRaised ? "Lower Your Hand" : "Raise Your Hand";
    else action.textContent = myHandRaised ? "✋ Lower Your Hand" : "✋ Raise Your Hand";
  }
  if (lowerAll) {
    lowerAll.style.display = "";
    lowerAll.classList.toggle("is-disabled", !["Owner", "Co-Owner"].includes(myRoleInRoom()));
  }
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
function setStatus(st) {
  myStatus = STATUS_LIST.includes(st) ? st : "";
  const me = currentRoom()?.members?.find(isMeMember);
  if (me) { me.status = myStatus; renderRoomStage(currentRoom()?.members, true); }
  socket?.emit("set-status", { status: myStatus });
  closeRoomPopovers();
}
function sendReaction(emoji) { socket?.emit("reaction", { emoji }); showReaction(socket?.id, emoji); closeRoomPopovers(); }
function showReaction(socketId, emoji) { const tile = tileEls[socketId] || $("my-strip-tile"); if (!tile) return; const el = document.createElement("span"); el.className = "strip-reaction"; el.textContent = emoji; tile.appendChild(el); setTimeout(() => el.remove(), 2600); }
function toggleRoomFullscreen() { if (document.fullscreenElement) document.exitFullscreen?.().catch(() => {}); else document.documentElement.requestFullscreen?.().catch(() => roomToast("Fullscreen unavailable")); }
function anchorPopover(pop, anchor) { if (!pop) return; pop.style.visibility = "hidden"; pop.classList.add("open"); const pr = pop.getBoundingClientRect(), r = (anchor || $("my-strip-tile") || $("spotlightArea")).getBoundingClientRect(); pop.style.top = `${Math.max(12, Math.min(window.innerHeight - pr.height - 12, r.top - pr.height - 8))}px`; pop.style.left = `${Math.max(12, Math.min(window.innerWidth - pr.width - 12, r.left + r.width / 2 - pr.width / 2))}px`; pop.style.visibility = "visible"; }
function closeRoomPopovers() { $("learnerPopover")?.classList.remove("open"); $("statusPopover")?.classList.remove("open"); $("vhHandPopover")?.classList.remove("open"); if ($("emojiPicker")) $("emojiPicker").style.display = "none"; }
function openStatusPopover(tile) { const pop = $("statusPopover"); if (!pop) return; $("learnerPopover")?.classList.remove("open"); $("vhHandPopover")?.classList.remove("open"); pop.innerHTML = `<div class="sp-title"><span>Status</span></div><div class="sp-status-row">${STATUS_LIST.map(s => `<button type="button" data-status="${s}" class="${myStatus === s ? "active" : ""}">${s || "None"}</button>`).join("")}</div><div class="sp-title"><span>Reactions</span></div><div class="sp-emoji-grid">${EMOJIS.map(e => `<button type="button" data-emoji="${e}">${e}</button>`).join("")}</div>`; anchorPopover(pop, tile); pop.querySelectorAll("[data-status]").forEach(b => { b.onclick = () => setStatus(b.dataset.status); }); pop.querySelectorAll("[data-emoji]").forEach(b => { b.onclick = () => sendReaction(b.dataset.emoji); }); }
function toggleEmojiPicker() {
  const pop = $("statusPopover");
  if (pop?.classList.contains("open")) closeRoomPopovers();
  else openStatusPopover($("emojiDockBtn"));
}
function toggleReactionPopover() { toggleEmojiPicker(); }
function openLearnerPopover(e, m, tile) {
  if (e?.stopPropagation) e.stopPropagation();
  const pop = $("learnerPopover");
  if (!pop || !m) return;
  $("statusPopover")?.classList.remove("open");
  $("vhHandPopover")?.classList.remove("open");
  const isMe = isMeMember(m), room = currentRoom(), canMod = ["Owner", "Co-Owner"].includes(myRoleInRoom(room)) && !isMe && !(room && m.uid && room.ownerUid === m.uid);
  const isF = Boolean(m.uid) && myFollowing.some(f => f.uid === m.uid);
  const isFriend = Boolean(m.uid) && isMutualFriend(m.uid);
  const blocked = isBlocked(m.uid);
  const rawId = m.uid || m.socketId || "GUEST";
  const peerVol = Math.round((peers[m.socketId]?.volume ?? 1) * 100);
  const isVolMuted = peerVol === 0;
  const followLabel = isFriend ? "♥ Friends" : isF ? "💔 Unfollow" : "♡ Follow";
  const spkSvg = `<svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.54 8.46a5 5 0 0 1 0 7.07"/><path d="M19.07 4.93a10 10 0 0 1 0 14.14"/></svg>`;
  const spkMuteSvg = `<svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><line x1="23" y1="9" x2="17" y2="15"/><line x1="17" y1="9" x2="23" y2="15"/></svg>`;
  const isOwner = myRoleInRoom(room) === "Owner";
  const modBtns = canMod
    ? `<div class="lp-mod-row"><button type="button" class="lp-btn" id="lpMute">🔇 Mute</button><button type="button" class="lp-btn danger" id="lpKick">👟 Kick</button><button type="button" class="lp-btn" id="lpClear">🗑 Clear Chat</button></div>${isOwner ? `<div class="lp-mod-row"><button type="button" class="lp-btn" id="lpSetGuest">${m.role === "Guest" ? "⟫ Unset Guest" : "⟪ Set Guest"}</button><button type="button" class="lp-btn" id="lpCoOwner">${m.role === "Co-Owner" ? "⟫ Unset Co-Owner" : "⟪ Set Co-Owner"}</button></div><div class="lp-mod-row"><button type="button" class="lp-btn" id="lpTransfer">↦ Transfer Group</button><button type="button" class="lp-btn" id="lpLowerHand">✋ Lower Hand</button>${chessBtn}</div>` : ""}`
    : (chessBtn ? `<div class="lp-mod-row">${chessBtn}</div>` : "");
  pop.innerHTML = `<div class="lp-top"><img src="${escapeHtml(m.img || FALLBACK_IMG)}" class="lp-avatar" onerror="this.src='${FALLBACK_IMG}'"/><div class="lp-meta"><div class="lp-id-line"><span>ID: <strong>${escapeHtml(rawId.slice(0, 12).toUpperCase())}</strong></span><button type="button" class="link-btn" id="lpCopyId">Copy ID</button></div><div>Name: <button type="button" class="lp-name-copy" id="lpCopyName" title="Click to copy name">${escapeHtml(m.name)}</button></div><div class="lp-pair"><button type="button" class="lp-btn danger" id="lpBlock">${blocked ? "Unblock" : "⊘ Block"}</button><button type="button" class="lp-btn" id="lpReport">🔔 Report</button></div></div></div><div class="lp-mid-row">${isMe ? `<button type="button" class="lp-btn" id="lpStatus">😀 Status</button><button type="button" class="lp-btn" id="lpMyHand">${myHandRaised ? "✋ Lower Hand" : "✋ Raise Hand"}</button><button type="button" class="lp-btn" id="lpClear">🗑 Clear Chat</button>` : `<button type="button" class="lp-btn" id="lpPm">💬 PM</button>${m.uid ? `<button type="button" class="lp-btn ${isF ? "on" : ""}" id="lpFollow">${followLabel}</button>` : `<button type="button" class="lp-btn" disabled>Guest</button>`}<button type="button" class="lp-btn" id="lpReconnect">↻ Reconnect</button>`}</div>${modBtns}${isMe ? "" : `<div class="lp-volume"><button type="button" class="lp-vol-btn ${isVolMuted ? "muted" : ""}" id="lpVolToggle"><span>Volume</span> ${isVolMuted ? spkMuteSvg : spkSvg}</button><input type="range" id="lpVolume" min="0" max="200" value="${peerVol}" aria-label="Member volume" /></div>`}`;
  anchorPopover(pop, tile || tileEls[m.socketId]);
  $("lpSetGuest")?.addEventListener("click", () => { moderate("role", { targetUid: m.uid, role: "Guest" }); closeRoomPopovers(); });
  $("lpTransfer")?.addEventListener("click", () => confirmRoomAction("Transfer Group?", `Transfer room ownership to ${m.name}?`, "Transfer", () => { moderate("transfer", { targetUid: m.uid }); closeRoomPopovers(); }));
  $("lpLowerHand")?.addEventListener("click", () => { moderate("lower-hand", { targetSocketId: m.socketId, targetUid: m.uid }); m.hand = false; renderRoomStage(currentRoom()?.members, true); closeRoomPopovers(); });
  $("lpChessInvite")?.addEventListener("click", () => {
    closeRoomPopovers();
    if (!chessGame) { chessSetupSide = "w"; startChessGame("friend", m.name); }
    else { chessPendingRequest = m.name; renderChessStage(); }
    roomToast(`Chess request sent to ${m.name}`);
  });
  $("lpCopyId").onclick = () => copyText(rawId);
  $("lpCopyName").onclick = () => { navigator.clipboard?.writeText(m.name || "").catch(() => {}); roomToast("Name copied"); };
  $("lpBlock").onclick = () => { if (blocked) { setBlocked(m.uid, m.name, false); closeRoomPopovers(); return; } pendingBlock = { uid: m.uid, name: m.name }; $("blockConfirmName").textContent = m.name; closeRoomPopovers(); $("blockConfirmModal").classList.add("show"); };
  $("lpReport").onclick = () => { socket?.emit("report", { roomId: currentRoomId, targetUid: m.uid || null, targetName: m.name, text: "Reported from room profile" }); roomToast(`Reported ${m.name}.`); };
  $("lpStatus")?.addEventListener("click", () => openStatusPopover(tile));
  $("lpMyHand")?.addEventListener("click", () => { toggleHand(); closeRoomPopovers(); });
  $("lpPm")?.addEventListener("click", () => { openPmSession(peerFromMember(m)); closeRoomPopovers(); });
  $("lpFollow")?.addEventListener("click", () => {
    if (!currentUser.uid) { roomToast("Please sign in to follow users."); return; }
    if (isF) confirmRoomAction("Unfollow?", `Stop following ${m.name}?`, "Unfollow", () => unfollowUser(m.uid));
    else followUser({ uid: m.uid, name: m.name, img: m.img });
    closeRoomPopovers();
  });
  $("lpReconnect")?.addEventListener("click", () => reconnectPeer(m.socketId));
  $("lpCoOwner")?.addEventListener("click", () => { moderate("role", { targetUid: m.uid, role: m.role === "Co-Owner" ? "Guest" : "Co-Owner" }); closeRoomPopovers(); });
  $("lpMute")?.addEventListener("click", () => { moderate("mute", { targetSocketId: m.socketId, targetUid: m.uid }); closeRoomPopovers(); });
  $("lpKick")?.addEventListener("click", () => confirmRoomAction("Kick?", `Kick ${m.name}?`, "Kick", () => moderate("kick", { targetSocketId: m.socketId, targetUid: m.uid })));
  $("lpClear")?.addEventListener("click", () => { if (pmSessions[m.socketId]) { pmSessions[m.socketId].msgs = []; renderRoomChat(); } });
  const volSlider = $("lpVolume"), volBtn = $("lpVolToggle");
  let prevVol = peerVol > 0 ? peerVol : 100;
  volSlider?.addEventListener("input", ev => {
    const val = Number(ev.target.value);
    if (val > 0) prevVol = val;
    setPeerVolume(m.socketId, val / 100);
    if (volBtn) {
      volBtn.classList.toggle("muted", val === 0);
      volBtn.innerHTML = `<span>Volume</span> ${val === 0 ? spkMuteSvg : spkSvg}`;
    }
  });
  volBtn?.addEventListener("click", () => {
    const cur = Number(volSlider?.value || 0);
    const next = cur > 0 ? 0 : prevVol;
    if (volSlider) volSlider.value = String(next);
    setPeerVolume(m.socketId, next / 100);
    volBtn.classList.toggle("muted", next === 0);
    volBtn.innerHTML = `<span>Volume</span> ${next === 0 ? spkMuteSvg : spkSvg}`;
  });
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
function onRemoteVideo(id) {
  const m = memberBySocketId(id);
  renderRoomStage(currentRoom()?.members, true);
  if (m && activeSpotlightKey === m.socketId && !(m.uid && isBlocked(m.uid)) && hasRemoteVideo(id)) showVideoInSpotlight(remoteVideoStreams[id], m.name, false);
}
function updateSignal() { const el = $("signalInd"); if (!el) return; const list = Object.values(peers), ok = list.filter(p => p.pc.connectionState === "connected").length; el.className = "signal-ind s" + (!socket?.connected ? 0 : list.length && ok === 0 ? 1 : list.length && ok < list.length ? 2 : 3); }
function startLevelLoop() { if (levelRaf) return; const tick = () => { levelRaf = requestAnimationFrame(tick); updateLevels(); }; tick(); }
function updateLevels() {
  if (!currentRoomId) return;
  if (localAnalyser && localAnalyserData && isMicOn) { localAnalyser.getByteFrequencyData(localAnalyserData); drawBars($("my-strip-tile"), localAnalyserData); } else drawBars($("my-strip-tile"), null);
  for (const id in peers) { const p = peers[id]; if (!p.audio) continue; p.audio.an.getByteFrequencyData(p.audio.data); drawBars(tileEls[id], p.audio.data); }
}
function drawBars(tile, data) {
  if (!tile) return;
  const bars = tile.querySelectorAll(".tile-bars i");
  if (!data) {
    bars.forEach(b => b.classList.remove("on"));
    tile.classList.remove("speaking");
    return;
  }
  const bandCount = bars.length || 8;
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
  const activeCount = speaking ? Math.min(bandCount, Math.max(1, Math.ceil(((average - 8) / 110) * bandCount))) : 0;
  bars.forEach((b, idx) => b.classList.toggle("on", idx < activeCount));
}
function renderRoomStage(members, force) {
  const strip = $("stageMembers"); if (!strip) return; const room = currentRoom();
  const list = members?.length ? members : [{ socketId: socket?.id || "me", uid: currentUser.uid, name: currentUser.name, initials: currentUser.initials, img: currentUser.img, role: myRoleInRoom(room) }];
  const key = list.map(m => [m.socketId, m.name, m.role, m.status, m.hand, m.uid, m.micOn, m.muted, m.camOn, m.screenOn].join("|")).join("~");
  if (!force && key === lastStageKey && strip.children.length) { updateStageLayout(); return; }
  lastStageKey = key; strip.innerHTML = ""; tileEls = {};
  const activeHandKeys = new Set();
  list.forEach(m => {
    const hk = String(m.uid || m.socketId || m.name || "");
    if (m.hand && hk) {
      activeHandKeys.add(hk);
      if (!handOrderMap[hk]) handOrderMap[hk] = ++handOrderSeq;
    }
  });
  Object.keys(handOrderMap).forEach(k => { if (!activeHandKeys.has(k)) delete handOrderMap[k]; });
  const handOrderSorted = Array.from(activeHandKeys).sort((a, b) => (handOrderMap[a] || 0) - (handOrderMap[b] || 0));
  list.forEach((m, i) => {
    const hk = String(m.uid || m.socketId || m.name || "");
    const handRank = m.hand ? (handOrderSorted.indexOf(hk) + 1) : 0;
    const isMe = isMeMember(m), color = avatarColors[i % 6], blocked = Boolean(m.uid) && isBlocked(m.uid), micOn = isMe ? isMicOn : Boolean(m.micOn), role = m.role || "Guest";
    const displayName = (isMe && currentUser.name && currentUser.name !== "Guest") ? currentUser.name : (m.name || "Guest");
    const mediaBadge = ((isMe && isScreenSharing) || m.screenOn) ? "SCR" : ((isMe && isCamOn) || m.camOn) ? "CAM" : ((isMe ? myYtVideo : m.ytVideo) ? "YT" : "");
    const tile = document.createElement("div"); tile.className = `strip-tile ${micOn ? "" : "is-muted"}`; tile.dataset.sid = m.socketId; if (isMe) tile.id = "my-strip-tile";
    const kingSvg = `<svg viewBox="0 0 24 24" width="10" height="10" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2 4l3 12h14l3-12-6 7-4-7-4 7-6-7zm3 16h14"/></svg>`;
    const soldierSvg = `<svg viewBox="0 0 24 24" width="10" height="10" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 2l7 3v5c0 4.5-3 8.5-7 10-4-1.5-7-5.5-7-10V5l7-3z"/></svg>`;
    const statusHtml = m.status ? `<span class="strip-status-clean ${role === "Guest" ? "no-role" : ""}">${escapeHtml(m.status)}</span>` : "";
    const rolePillHtml = role !== "Guest" ? `<span class="strip-role-pill ${role === "Co-Owner" ? "co" : ""}">${role === "Owner" ? kingSvg : soldierSvg}<span>${escapeHtml(role)}</span></span>` : "";
    const capsuleHtml = `<div class="vh-audio-capsule" aria-hidden="true"><div class="tile-bars"><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i></div><span class="vh-cap-mic"><svg viewBox="0 0 24 24" width="9" height="9" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><rect x="9" y="2.5" width="6" height="11" rx="3"/><path d="M5 10.5a7 7 0 0 0 14 0"/><line x1="12" y1="17.5" x2="12" y2="21.5"/></svg></span></div>`;
    const liveStream = isMe
      ? ((isScreenSharing && screenStream) ? screenStream : (isCamOn && localVideoStream ? localVideoStream : null))
      : (!blocked && hasRemoteVideo(m.socketId) ? remoteVideoStreams[m.socketId] : null);
    const hasLiveMedia = Boolean(liveStream || (isMe ? (isScreenSharing || isCamOn || myYtVideo) : (!blocked && (m.screenOn || m.camOn || m.ytVideo || hasRemoteVideo(m.socketId)))));
    const visualHtml = liveStream
      ? `<video class="strip-live-video" autoplay playsinline muted></video>`
      : `<img src="${escapeHtml(m.img || FALLBACK_IMG)}" alt="" onerror="this.style.display='none';this.nextElementSibling.style.display='flex';"/><div class="strip-fallback" style="display:none;background:${color}">${escapeHtml(m.initials || "U")}</div>`;
    tile.innerHTML = `${visualHtml}${m.hand ? `<span class="strip-hand" aria-label="Hand raised #${handRank}"><svg viewBox="0 0 24 24" width="18" height="18"><path fill="#facc15" d="M12.5 2a1.25 1.25 0 0 1 1.25 1.25v6.5h1V4.5a1.25 1.25 0 0 1 2.5 0v6.25h1V6.75a1.25 1.25 0 0 1 2.5 0v7.5c0 4.28-3.1 7.75-7.25 7.75-2.66 0-4.98-1.37-6.31-3.52l-2.8-4.53a1.3 1.3 0 0 1 2.13-1.48l2.23 2.53V5.25a1.25 1.25 0 0 1 2.5 0v4.5h1V3.25A1.25 1.25 0 0 1 12.5 2z"/></svg><span class="strip-hand-num">${handRank}</span></span>` : ""}${mediaBadge ? `<span class="strip-media-tag">${mediaBadge}</span>` : ""}${statusHtml}${rolePillHtml}${blocked ? `<span class="strip-blocked">Blocked</span>` : ""}<button type="button" class="strip-gear ${list.length === 1 ? "always" : ""}">⚙</button><span class="strip-muted" style="${micOn ? "display:none" : ""}"><svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="9" y="2.5" width="6" height="11" rx="3"/><path d="M5 10.5a7 7 0 0 0 14 0"/><line x1="12" y1="17.5" x2="12" y2="21.5"/><line x1="3" y1="3" x2="21" y2="21"/></svg></span><span class="strip-name">${escapeHtml(displayName)}</span>${capsuleHtml}`;
    if (liveStream) {
      const vid = tile.querySelector("video.strip-live-video");
      if (vid) vid.srcObject = liveStream;
    }
    tile.querySelector(".strip-gear").onclick = ev => { ev.stopPropagation(); openLearnerPopover(ev, m, tile); };
    tile.onclick = ev => { ev.stopPropagation(); if (hasLiveMedia) spotlightMember(m, color, tile); else openTilePhotoPreview(m, tile); };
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
function renderLayoutPreview() {
  const box = $("layoutPreviewBox"); if (!box) return;
  const pos = document.querySelector('input[name="layoutPos"]:checked')?.value || roomSettings.layoutPos || "bottom";
  const arr = document.querySelector('input[name="layoutArr"]:checked')?.value || roomSettings.layoutArr || "single";
  const effPos = pos === "auto" ? "bottom" : pos;
  const effArr = arr === "auto" ? "multi" : arr;
  const tileCount = effArr === "multi" ? 8 : 5;
  const tiles = Array.from({ length: tileCount }, () => `<span class="vh-lp-tile"></span>`).join("");
  box.innerHTML = `<div class="vh-lp-stage"><div class="vh-lp-topbar"><i></i><i></i><i></i><i class="red"></i></div><div class="vh-lp-center"><div class="vh-lp-avatar"></div></div><div class="vh-lp-strip ${effPos} ${effArr}">${tiles}</div></div><div class="vh-lp-sidebar"><div><div class="vh-lp-sb-row"></div><div class="vh-lp-sb-row" style="width:75%"></div></div><div><div class="vh-lp-sb-row"></div></div></div>`;
}
function openLayoutModal() { document.querySelectorAll('input[name="layoutPos"]').forEach(r => { r.checked = r.value === roomSettings.layoutPos; }); document.querySelectorAll('input[name="layoutArr"]').forEach(r => { r.checked = r.value === roomSettings.layoutArr; }); renderLayoutPreview(); closeRoomPopovers(); $("layoutModal")?.classList.add("show"); }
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
let replyingToMsg = null;
let openChatReactIdx = null;
let openChatTranslateIdx = null;
const CHAT_REACT_EMOJIS = ["👍", "❤️", "🥰", "😆", "😮", "😢", "😡"];
const CHAT_TR_LANGS = [
  { code: "en", label: "English" }, { code: "ta", label: "Tamil" }, { code: "hi", label: "Hindi" },
  { code: "ar", label: "Arabic" }, { code: "es", label: "Spanish" }, { code: "fr", label: "French" },
  { code: "ja", label: "Japanese" }, { code: "ko", label: "Korean" }, { code: "zh-CN", label: "Chinese" }
];
function setReplyTarget(msg) {
  replyingToMsg = msg ? { name: msg.name || "User", img: msg.img || FALLBACK_IMG, text: msg.text || "Image" } : null;
  const bar = $("replyBar");
  if (!bar) return;
  if (!replyingToMsg) { bar.style.display = "none"; return; }
  if ($("replyBarAvatar")) $("replyBarAvatar").src = replyingToMsg.img;
  if ($("replyBarName")) $("replyBarName").textContent = `@${replyingToMsg.name}`;
  if ($("replyBarQuote")) $("replyBarQuote").textContent = replyingToMsg.text;
  bar.style.display = "flex";
  $("chatInput")?.focus();
}
function formatChatTextWithMentions(raw) {
  const escaped = escapeHtml(raw || "");
  const withMentions = escaped.replace(/(^|\s)(@[A-Za-z0-9_.,-]+)/g, '$1<span class="rc-mention-pill">$2</span>');
  return linkify(withMentions);
}
function userMsgHtml(m, mine, showReport, idx) {
  const role = m.role || "Guest";
  const roleCls = role === "Owner" ? "owner" : role === "Co-Owner" ? "co" : "guest";
  const quoteHtml = m.replyTo ? `<div class="rc-quote-box"><img src="${escapeHtml(m.replyTo.img || FALLBACK_IMG)}" alt=""/><div><strong style="color:#fde047;">${escapeHtml(m.replyTo.name)}</strong><div>${escapeHtml(m.replyTo.text)}</div></div></div>` : "";
  const reacts = m.reactions || {};
  const reactChips = Object.entries(reacts).filter(([, cnt]) => cnt > 0).map(([em, cnt]) => `<button type="button" class="rc-react-chip" data-rc-react-chip="${idx}" data-em="${em}">${em} ${cnt}</button>`).join("");
  const reactPicker = openChatReactIdx === idx ? `<div class="rc-react-picker">${CHAT_REACT_EMOJIS.map(em => `<button type="button" data-rc-pick-em="${idx}" data-em="${em}">${em}</button>`).join("")}</div>` : "";
  const trPicker = openChatTranslateIdx === idx ? `<div class="rc-translate-panel"><div style="font-size:11px;color:#fde047;">Translate to:</div><div class="rc-tr-langs">${CHAT_TR_LANGS.map(l => `<button type="button" data-rc-tr-lang="${idx}" data-lang="${l.code}">${l.label}</button>`).join("")}</div></div>` : "";
  const trOut = m.translatedText ? `<div class="rc-translated-out">${escapeHtml(m.translatedText)}</div>` : "";
  const isF = Boolean(m.uid) && myFollowing.some(f => f.uid === m.uid);
  const actionsHtml = `<div class="rc-action-bar">${!mine ? `<button type="button" class="rc-act-btn" data-rc-pm="${idx}">💬 PM</button>` : ""}${!mine && m.uid ? `<button type="button" class="rc-act-btn" data-rc-fol="${idx}">${isF ? "♥ Unfollow" : "♡ Follow"}</button>` : ""}<button type="button" class="rc-act-btn" data-rc-tr="${idx}">🌐 Google</button><button type="button" class="rc-act-btn" data-rc-react="${idx}">☺ React</button><button type="button" class="rc-act-btn" data-rc-reply="${idx}">↩ Reply</button></div>`;
  const audioHtml = m.audio
    ? `<div class="vh-voice-pill" data-voice-src="${escapeHtml(m.audio)}"><button type="button" class="vh-voice-play-btn" aria-label="Play voice">▶</button><span class="vh-voice-dur">${escapeHtml(m.audioDur || "0:30")}</span><input type="range" class="vh-voice-vol" min="0" max="100" value="100" title="Volume" aria-label="Volume" /></div>`
    : "";
  const stickerHtml = m.sticker ? `<img class="rc-sticker-img vh-dance-anim" src="${escapeHtml(m.sticker)}" alt="sticker"/>` : "";
  const isBigEmoji = Boolean(m.text && !/[A-Za-z0-9]/.test(m.text) && Array.from(m.text.trim()).length <= 6 && /\p{Extended_Pictographic}/u.test(m.text));
  return `<div class="rc-msg user ${mine ? "me" : ""}" data-rc-idx="${idx}"><div class="rc-msg-top"><img class="rc-avatar" src="${escapeHtml(m.img || FALLBACK_IMG)}" onerror="this.src='${FALLBACK_IMG}'" alt=""/><div class="rc-body"><div class="rc-head"><span class="rc-name">${escapeHtml(m.name || m.user || "")}${mine ? " (You)" : ""}</span><span class="rc-role ${roleCls}">${escapeHtml(role)}</span></div>${quoteHtml}${m.text ? `<div class="rc-text ${isBigEmoji ? "is-big-emoji" : ""}">${formatChatTextWithMentions(m.text)}</div>` : ""}${m.image ? `<img class="rc-img" src="${m.image}" alt=""/>` : ""}${stickerHtml}${audioHtml}</div><div class="rc-side">${showReport && !mine && m.uid ? `<button type="button" class="rc-report" data-report-uid="${escapeHtml(m.uid)}" data-report-name="${escapeHtml(m.name)}">⚑ Report</button>` : ""}<span class="rc-time">${fmtTime(m.at)}</span></div></div>${trOut}${reactChips ? `<div class="rc-reactions-row">${reactChips}</div>` : ""}${actionsHtml}${reactPicker}${trPicker}</div>`;
}
function roomMsgHtml(m, idx) {
  const time = fmtTime(m.at);
  if (m.type === "system") {
    const isLeave = m.kind === "leave";
    const doorSvg = isLeave
      ? `<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="#ef4444" stroke-width="2"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" y1="12" x2="9" y2="12"/></svg>`
      : `<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="#38bdf8" stroke-width="2"><path d="M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4"/><polyline points="10 17 15 12 10 7"/><line x1="15" y1="12" x2="3" y2="12"/></svg>`;
    return `<div class="rc-sys-row"><span>[${time}] <strong>${escapeHtml(m.name)}</strong> ${isLeave ? "left." : "joined."}</span><span class="rc-sys-icons">${m.img ? `<img class="rc-sys-av" src="${escapeHtml(m.img)}" onerror="this.style.display='none'" alt=""/>` : ""}${doorSvg}</span></div>`;
  }
  if (m.type === "mod" || m.type === "notice") return `<div class="rc-msg ${m.type}"><span class="rc-text">${escapeHtml(m.text)}</span></div>`;
  return userMsgHtml(m, m.socketId === socket?.id || (m.uid && m.uid === currentUser.uid), true, idx);
}
function roomPmMsgHtml(m) {
  const mine = m.socketId === socket?.id;
  return `<div class="vh-pm-row"><img class="rc-avatar" src="${escapeHtml(m.img || FALLBACK_IMG)}" onerror="this.src='${FALLBACK_IMG}'" alt=""/><div class="rc-body"><div class="rc-head"><span class="rc-name">${escapeHtml(m.name || "Member")}${mine ? " (You)" : ""}</span><span class="vh-pm-tag">${mine ? `PM to @${escapeHtml(m.toName || "Member")}` : "Private message"}</span><span class="rc-role ${m.role === "Owner" ? "owner" : m.role === "Guest" ? "guest" : ""}">${escapeHtml(m.role || "Guest")}</span></div>${m.text ? `<div class="rc-text">${linkify(escapeHtml(m.text))}</div>` : ""}${m.image ? `<img class="rc-img" src="${escapeHtml(m.image)}" alt=""/>` : ""}</div><span class="rc-time">${fmtTime(m.at)}</span></div>`;
}
function dmBubbleHtml(m) { const ms = m.createdAt?.toMillis ? m.createdAt.toMillis() : (typeof m.createdAt === "number" ? m.createdAt : 0); return `<div class="dm-bubble ${m.uid === currentUser.uid ? "outgoing" : "incoming"}"><span>${escapeHtml(m.text)}</span><span class="dm-meta">${fmtTime(ms)}</span></div>`; }
function renderRoomChat() {
  const box = $("chatMessages"); if (!box) return;
  box.innerHTML = roomChatMsgs.map((m, idx) => ({ m, idx })).filter(({ m }) => (m.at || 0) >= roomChatClearedAt && !(m.uid && isBlocked(m.uid))).map(({ m, idx }) => roomMsgHtml(m, idx)).join("");
  box.scrollTop = box.scrollHeight;
  box.querySelectorAll(".rc-img, .rc-sticker-img").forEach(img => { img.onclick = () => { const v = document.createElement("div"); v.className = "chat-img-viewer"; v.innerHTML = `<img src="${img.src}" alt=""/>`; v.onclick = () => v.remove(); document.body.appendChild(v); }; });
  box.querySelectorAll(".vh-voice-pill").forEach(pill => {
    const btn = pill.querySelector(".vh-voice-play-btn");
    const vol = pill.querySelector(".vh-voice-vol");
    const durEl = pill.querySelector(".vh-voice-dur");
    let audioEl = null;
    btn.onclick = () => {
      if (!audioEl) {
        audioEl = new Audio(pill.dataset.voiceSrc);
        audioEl.volume = Number(vol?.value || 100) / 100;
        audioEl.onloadedmetadata = () => {
          if (Number.isFinite(audioEl.duration) && durEl) {
            const s = Math.max(1, Math.round(audioEl.duration));
            durEl.textContent = `0:${String(s).padStart(2, "0")}`;
          }
        };
        audioEl.onended = () => { btn.textContent = "▶"; };
      }
      if (audioEl.paused) { audioEl.play().catch(() => {}); btn.textContent = "⏸"; }
      else { audioEl.pause(); btn.textContent = "▶"; }
    };
    vol?.addEventListener("input", e => { if (audioEl) audioEl.volume = Number(e.target.value) / 100; });
  });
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
async function vhAnswerAiPrompt(promptText) {
  const q = String(promptText || "").trim();
  if (!q) return;
  let answer = "";
  const lower = q.toLowerCase();
  // Safe basic math evaluation (numbers & + - * / ( ) . only)
  if (/^[\d\s+\-*/().]+$/.test(q) && /\d/.test(q)) {
    try {
      const val = Function(`"use strict"; return (${q});`)();
      if (Number.isFinite(val)) answer = `${q} = ${val}`;
    } catch {}
  }
  if (!answer && /^(hi|hello|hey|vanakkam|வணக்கம்)\b/i.test(lower)) {
    answer = `Hello ${currentUser.name || "there"}! 👋 Ask me any question using /ai <your question> and I'll help right away.`;
  } else if (!answer && /(time|நேரம்)/i.test(lower) && lower.length < 30) {
    answer = `Current local time is ${new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}.`;
  } else if (!answer && /(date|today|தேதி)/i.test(lower) && lower.length < 30) {
    answer = `Today is ${new Date().toLocaleDateString([], { weekday: "long", year: "numeric", month: "long", day: "numeric" })}.`;
  }
  if (!answer) {
    try {
      const apiRes = await fetch("/api/ai-chat", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ prompt: q }) });
      const apiData = await apiRes.json();
      if (apiData?.answer) answer = apiData.answer;
    } catch {}
  }
  if (!answer) {
    try {
      const res = await fetch(`https://api.duckduckgo.com/?q=${encodeURIComponent(q)}&format=json&no_html=1&skip_disambig=1`);
      const data = await res.json();
      answer = data?.AbstractText || data?.Answer || data?.RelatedTopics?.[0]?.Text || "";
    } catch {}
  }
  if (!answer) {
    try {
      const wRes = await fetch(`https://en.wikipedia.org/api/rest_v1/page/summary/${encodeURIComponent(q)}`);
      if (wRes.ok) {
        const wData = await wRes.json();
        if (wData?.extract) answer = wData.extract.split(". ").slice(0, 2).join(". ") + ".";
      }
    } catch {}
  }
  if (!answer) {
    answer = `Got your question: "${q}". Try asking a specific topic, calculation (e.g. 24 * 12), or language question!`;
  }
  pushRoomMsg({
    type: "user",
    socketId: "vh-ai-bot",
    uid: "vh-ai-bot",
    name: "AI Assistant",
    img: FALLBACK_IMG,
    role: "Co-Owner",
    text: `@AI: ${answer}`
  });
}

async function sendChat() {
  const input = $("chatInput"), t = (input?.value || "").trim(); if ((!t && !chatAttach) || !currentRoomId) return;
  socket?.emit("chat-message", { roomId: currentRoomId, user: currentUser.name, text: t, image: chatAttach, replyTo: replyingToMsg || null });
  if (input) input.value = ""; chatAttach = null; setReplyTarget(null); renderAttachPreview();
  if ($("chatMentionMenu")) $("chatMentionMenu").style.display = "none";
  const aiMatch = t.match(/^(?:\/ai|@ai)\s+(.+)$/i);
  if (aiMatch) {
    setTimeout(() => { void vhAnswerAiPrompt(aiMatch[1]); }, 250);
  }
}
function renderAttachPreview() { const el = $("chatAttachPreview"); if (!el) return; if (!chatAttach) { el.style.display = "none"; el.innerHTML = ""; return; } const label = chatAttach.startsWith("data:image/gif") ? "GIF attached" : "Image attached"; el.style.display = "flex"; el.innerHTML = `<img src="${chatAttach}" alt=""/><span>${label}</span><button type="button">✕</button>`; el.querySelector("button").onclick = () => { chatAttach = null; renderAttachPreview(); }; }
function resizeImage(file) {
  return new Promise(resolve => {
    const reader = new FileReader();
    reader.onload = () => resolve(typeof reader.result === "string" ? reader.result : null);
    reader.onerror = () => resolve(null);
    reader.readAsDataURL(file);
  });
}
function buildEmojiPicker() {
  const box = $("emojiPicker");
  if (!box || box.children.length) return;
  box.innerHTML = EMOJIS.map(e => `<button type="button" data-emoji="${e}">${e}</button>`).join("");
  box.querySelectorAll("button").forEach(b => {
    let tapT = null;
    b.onclick = () => {
      clearTimeout(tapT);
      tapT = setTimeout(() => {
        const i = $("chatInput");
        if (i) { i.value += b.dataset.emoji; i.focus(); }
      }, 210);
    };
    b.ondblclick = () => {
      clearTimeout(tapT);
      const i = $("chatInput");
      if (i) { i.value = b.dataset.emoji; }
      sendChat();
      box.style.display = "none";
    };
  });
}
function vhPositionChatPopover(pop) {
  if (!pop) return;
  pop.style.left = "";
  pop.style.top = "";
}
function vhCloseComposerPopovers() {
  ["chatStickerPicker", "vhAiBotPopover", "vhAlarmPopover", "vhImageUploadPopover", "vhGifSearchPopover"].forEach(id => { const pop = $(id); if (pop) pop.style.display = "none"; });
  ["chatStickerBtn", "chatAiBtn", "chatAlarmBtn", "chatPhotoBtn", "chatGifBtn"].forEach(id => $(id)?.classList.remove("is-active"));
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
async function vhTestAllNotifications() {
  const played = vhTriggerAlarmSound(true, 988, 0.3);
  if ("Notification" in window && Notification.permission === "default") {
    try { await Notification.requestPermission(); } catch (e) {}
  }
  if ("Notification" in window && Notification.permission === "granted") {
    try {
      new Notification("VoiceHub", { body: played ? "🔔 Ding! Room notifications are working." : "🔔 Browser notification test." });
    } catch (error) {}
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
    const isTarget = roomPendingUnfollowUid === f.uid, isFollowTarget = roomPendingFollowUser?.uid === f.uid;
    const isFollowing = Boolean(f.uid) && myFollowing.some(x => x.uid === f.uid);
    const peerObj = roomMemberByUid(f.uid) || f;
    const hasUnread = hasUnreadFriendDm(f.uid) || Boolean(peerObj.socketId && pmSessions[peerObj.socketId]?.unread);
    const userRoom = f.uid ? findUserRoom(f.uid) : null;
    const canJoinRoom = userRoom && String(userRoom.id) !== String(currentRoomId);
    return `<div class="social-item ${isTarget ? "unfollow-target" : isFollowTarget ? "follow-target" : ""}">${f.uid ? `<button type="button" class="btn-star-pin ${pinned ? "pinned" : ""}" data-room-pin="${escapeHtml(f.uid)}">${pinned ? "★" : "☆"}</button>` : ""}<div class="social-item-left" data-room-pm="1" data-pm-sid="${escapeHtml(peerObj.socketId || "")}" data-pm-uid="${escapeHtml(f.uid || "")}" data-pm-name="${escapeHtml(f.name || "")}" data-pm-img="${escapeHtml(f.img || "")}" data-pm-role="${escapeHtml(peerObj.role || "Guest")}" data-pm-here="${f.here ? "1" : "0"}"><div class="avatar-status-wrap"><img src="${escapeHtml(f.img || FALLBACK_IMG)}" onerror="this.src='${FALLBACK_IMG}'"/>${f.here || isUserOnline(f.uid) ? `<span class="online-dot"></span>` : ""}${hasUnread ? `<span class="dm-unread-dot" aria-label="Unread message"></span>` : ""}</div><div class="social-item-text"><span class="social-item-name">${escapeHtml(f.name || f.uid)}</span>${f.here ? `<span class="social-item-sub">In this room</span>` : ""}</div></div><div class="social-actions vh-social-actions">${f.uid ? `<button type="button" class="vh-social-mail-btn ${hasUnread ? "has-unread" : ""}" data-room-mail-sid="${escapeHtml(peerObj.socketId || "")}" data-room-mail-uid="${escapeHtml(f.uid)}" data-room-mail-name="${escapeHtml(f.name || "")}" data-room-mail-img="${escapeHtml(f.img || "")}" data-room-mail-role="${escapeHtml(peerObj.role || "Guest")}" title="Open Chat" aria-label="Message ${escapeHtml(f.name || "user")}">${SVG_MAIL}</button>` : ""}${canJoinRoom ? `<button type="button" class="vh-social-call-btn" data-preview-room="${escapeHtml(f.uid)}" title="Join Room" aria-label="Preview ${escapeHtml(f.name || "user")}'s room">${SVG_PHONE}</button>` : ""}${f.uid ? (isFollowing ? `<button type="button" class="btn-icon-clean unfollow" data-room-unfollow="${escapeHtml(f.uid)}" data-room-unfollow-name="${escapeHtml(f.name || "")}" aria-label="Unfollow ${escapeHtml(f.name || "user")}" title="Unfollow">${SVG_UNFOLLOW}</button>` : `<button type="button" class="btn-icon-clean follow-plus" data-follow-uid="${escapeHtml(f.uid)}" data-follow-name="${escapeHtml(f.name || "")}" data-follow-img="${escapeHtml(f.img || "")}" aria-label="Follow ${escapeHtml(f.name || "user")}" title="Follow">${SVG_FOLLOW_PLUS}</button>`) : ""}</div></div>`;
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
  if ($("rsOwnerControls")) $("rsOwnerControls").style.display = owner ? "" : "none";
  if ($("myRoleBadge")) $("myRoleBadge").textContent = myRoleInRoom(room);
  syncSettingsToggles();
}
function syncSettingsToggles() {
  const map = { setJoinMsg: "chatJoin", setLeaveMsg: "chatLeave", setSystemMsg: "chatSystem", setMyVoice: "myVoice", setPartVoice: "partVoice", setJoinSound: "joinSound", setLeaveSound: "leaveSound", setAec: "aec", setKrisp: "krisp", setAgc: "agc" };
  for (const id in map) { const el = $(id); if (el) el.checked = Boolean(roomSettings[map[id]]); }
  $("magicMicTile")?.classList.toggle("active", roomSettings.krisp); $("ipShieldTile")?.classList.toggle("active", ipShieldEnabled);
}
function openProfileFromRoom() {
  const me = currentRoom()?.members?.find(isMeMember);
  if (me) openLearnerPopover(null, me, $("my-strip-tile"));
  else roomToast(`${currentUser.name} (${myRoleInRoom()})`);
}
function openSwitchAccountFromRoom() {
  if (auth && provider) auth.signInWithPopup(provider).catch(() => $("logoutModal")?.classList.add("show"));
  else $("logoutModal")?.classList.add("show");
}
function clearRoomSettingsCache() {
  try { localStorage.removeItem(ROOM_SETTINGS_KEY); } catch (e) {}
  roomSettings = { ...roomSettings, chatJoin: true, chatLeave: true, chatSystem: true, myVoice: false, partVoice: true, joinSound: true, leaveSound: true, aec: true, krisp: true, agc: false, micDeviceId: "", camDeviceId: "", spkDeviceId: "" };
  saveRoomSettings();
  syncSettingsToggles();
  roomToast("Cache cleared");
}
function openRoomGroupInfoModal() {
  const r = currentRoom(); if (!r) return;
  const card = $("vhGroupInfoModal")?.querySelector(".vh-group-info-modal");
  if (!card) return;
  card.innerHTML = `<button type="button" class="vh-layout-close" aria-label="Close group info" onclick="closeModalById('vhGroupInfoModal')">✕</button>${buildRoomCardInnerHtml(r, { context: "inside" })}`;
  card.querySelector("[data-rc-edit]")?.addEventListener("click", () => { closeModalById("vhGroupInfoModal"); openEditGroupModal(r.id); });
  card.querySelector("[data-rc-gear]")?.addEventListener("click", e => openRoomPopover(e, r.id));
  $("vhGroupInfoModal")?.classList.add("show");
}
function syncRsmPermGrid(kind, valueOrObj) {
  const obj = (valueOrObj && typeof valueOrObj === "object")
    ? valueOrObj
    : valueOrObj === "all"
    ? { all: true, owner: false, co: false, guest: false }
    : valueOrObj === "roles"
    ? { all: false, owner: true, co: true, guest: false }
    : valueOrObj === "none"
    ? { all: false, owner: false, co: false, guest: false }
    : { all: false, owner: true, co: false, guest: false };
  document.querySelectorAll(`[data-perm-kind="${kind}"]`).forEach(btn => {
    const on = Boolean(obj[btn.dataset.permRole]);
    btn.classList.toggle("on", on);
    btn.textContent = on ? "Enabled" : "Disabled";
  });
}
function openRoomSettingsModal(tab = "general") {
  const r = currentRoom();
  document.querySelectorAll("[data-rsm-tab]").forEach(b => b.classList.toggle("active", b.dataset.rsmTab === tab));
  ["general", "application", "advanced"].forEach(t => {
    const el = $("rsm" + t[0].toUpperCase() + t.slice(1) + "Tab");
    if (el) el.style.display = t === tab ? "block" : "none";
  });
  if ($("rsmWelcomeInput")) $("rsmWelcomeInput").value = roomSettings.welcomeMsg || "";
  syncRsmPermGrid("mic", r?.micRoles || r?.micPerm || "all");
  syncRsmPermGrid("cam", r?.camRoles || r?.camPerm || "all");
  if ($("rsmKeyPrefix")) $("rsmKeyPrefix").textContent = `${window.location.origin}/?room=${r?.id || ""}&key=`;
  if ($("rsmRoomKeyInput")) $("rsmRoomKeyInput").value = roomSettings.roomKey || "761819";
  if ($("rsmShareKeyCo")) $("rsmShareKeyCo").checked = Boolean(roomSettings.shareKeyCo);
  if ($("rsmAutoApprove")) $("rsmAutoApprove").checked = Boolean(roomSettings.autoApprove);
  $("vhRoomSettingsModal")?.classList.add("show");
}
function openDeviceSettingsModal(tab = "mic") {
  document.querySelectorAll("[data-dev-tab]").forEach(b => b.classList.toggle("active", b.dataset.devTab === tab));
  ["mic", "cam", "speaker"].forEach(t => {
    const el = $("dev" + t[0].toUpperCase() + t.slice(1) + "Tab");
    if (el) el.style.display = t === tab ? "block" : "none";
  });
  enumerateDevices();
  syncSettingsToggles();
  $("vhDeviceModal")?.classList.add("show");
}
async function enumerateDevices() {
  try {
    if (!navigator.mediaDevices?.enumerateDevices) return;
    const devs = await navigator.mediaDevices.enumerateDevices();
    const fill = (sel, kind, saved, label) => {
      const el = $(sel); if (!el) return;
      el.innerHTML = `<option value="">default</option>` + devs.filter(d => d.kind === kind).map((d, i) => `<option value="${escapeHtml(d.deviceId)}" ${d.deviceId === saved ? "selected" : ""}>${escapeHtml(d.label || `${label} ${i + 1}`)}</option>`).join("");
    };
    fill("rsMicDevice", "audioinput", roomSettings.micDeviceId, "Microphone");
    fill("rsCamDevice", "videoinput", roomSettings.camDeviceId, "Camera");
    fill("rsSpkDevice", "audiooutput", roomSettings.spkDeviceId, "Speaker");
  } catch (e) {}
}
function showAppSubpanel() { $("appsGridMenu").style.display = "none"; $("ytSearchContainer").style.display = "none"; $("appSubpanel").style.display = "flex"; }
function openAppPanel(name, title, html, mount) { appPanelName = name; showAppSubpanel(); $("appSubpanelTitle").textContent = title; $("appSubpanelBody").innerHTML = html; if ($("roomAppsPane").style.display === "none") switchRoomSidebar("apps"); mount?.(); }
function openScreenSharePanel() {
  let ssSource = "desktop";
  const render = () => {
    openAppPanel("screenshare", "Screen Share", `
      <div class="vh-f4t-panel">
        <div class="vh-f4t-sub">${ssSource === "desktop" ? "Broadcast your Desktop & System Audio" : "Mirror your Mobile Screen"}</div>
        <div class="vh-ss-card">
          <div class="vh-ss-card-head">
            <span>Capture Source</span>
            <div class="vh-f4t-seg">
              <button type="button" id="ssSrcDesk" class="${ssSource === "desktop" ? "active" : ""}">Desktop</button>
              <button type="button" id="ssSrcMob" class="${ssSource === "mobile" ? "active" : ""}">Mobile</button>
            </div>
          </div>
          <div class="vh-f4t-checks">
            <label><input type="checkbox" id="ssChkScreen" checked /> Video Stream</label>
            <label><input type="checkbox" id="ssChkAudio" checked /> System Audio</label>
          </div>
        </div>
        <div class="vh-ss-card">
          <div class="vh-ss-card-head"><span>Video &amp; Performance</span></div>
          <div class="vh-f4t-2col">
            <div><span class="vh-f4t-field-lbl">Resolution</span><select id="ssQuality" class="rs-select"><option value="auto">Auto</option><option value="720p" selected>720p (HD)</option><option value="1080p">1080p (FHD)</option></select></div>
            <div><span class="vh-f4t-field-lbl">Frame Rate</span><select id="ssFps" class="rs-select"><option value="30" selected>30 fps</option><option value="60">60 fps</option><option value="15">15 fps</option></select></div>
          </div>
          <div><span class="vh-f4t-field-lbl">Latency Buffer</span><select id="ssBuffer" class="rs-select"><option>No buffer - Better for Realtime</option><option>Low (200ms)</option></select></div>
        </div>
        <div class="vh-ss-card">
          <div class="vh-ss-card-head"><span>Audio Processing</span></div>
          <div class="vh-f4t-checks"><label><input type="checkbox" id="ssChkEcho" /> Echo Removal</label></div>
        </div>
        <button type="button" class="app-btn" id="ssStartBtn">${isScreenSharing ? "Stop Sharing" : "❐ Start Screen Share"}</button>
        <div class="vh-f4t-note"><b>*</b> Window audio depends on OS/browser support (Linux/macOS may limit tab-only audio).</div>
      </div>`, () => {
      $("ssSrcDesk").onclick = () => { ssSource = "desktop"; render(); };
      $("ssSrcMob").onclick = () => { ssSource = "mobile"; render(); };
      $("ssStartBtn").onclick = async () => {
        if (isScreenSharing) { stopScreenShare(); resetSpotlightHint(); render(); }
        else {
          const ok = await startScreenShare({ audio: Boolean($("ssChkAudio")?.checked) });
          if (ok) render();
        }
      };
    });
  };
  render();
}

function openWhiteboardPanel() {
  let mode = "view";
  let pass = "";
  const render = () => {
    const note = mode === "edit"
      ? "Everyone in the room can <b>View</b> and <b>Draw</b> together."
      : mode === "password"
      ? "Anyone can <b>View</b>. Entering the password unlocks <b>Drawing</b>."
      : "Other members can <b>View</b> only. Only the <b>Owner</b> can draw.";
    openAppPanel("whiteboard", "Whiteboard Studio", `
      <div class="vh-f4t-panel">
        <div class="vh-f4t-sub">Pro Canvas with Layers, Shapes &amp; Export</div>
        <div class="vh-ss-card">
          <div class="vh-ss-card-head"><span>Share Permission</span></div>
          <div class="vh-f4t-radios">
            <label><input type="radio" name="wbMode" value="view" ${mode === "view" ? "checked" : ""}/> View</label>
            <label><input type="radio" name="wbMode" value="edit" ${mode === "edit" ? "checked" : ""}/> Edit</label>
            <label><input type="radio" name="wbMode" value="password" ${mode === "password" ? "checked" : ""}/> Password</label>
          </div>
          ${mode === "password" ? `<input type="password" id="wbSharePass" class="vh-f4t-pass-input" placeholder="Set edit password..." value="${escapeHtml(pass)}" />` : ""}
          <div class="vh-f4t-note">${note}</div>
        </div>
        <button type="button" class="app-btn" id="wbOpenBtn">✎ Launch Pro Whiteboard</button>
      </div>`, () => {
      document.querySelectorAll('input[name="wbMode"]').forEach(r => { r.onchange = () => { mode = r.value; render(); }; });
      $("wbSharePass")?.addEventListener("input", e => { pass = e.target.value; });
      $("wbOpenBtn").onclick = () => launchWhiteboardStage(mode, pass.trim());
    });
  };
  render();
}
function launchWhiteboardStage(mode = "view", sharePass = "") {
  closeTilePhotoPreview(); chessGame = null; isGameActive = true; syncGameStopBtn();
  if (!$("spotlightArea")) return;
  const isOwner = typeof isRoomOwner === "boolean" ? isRoomOwner : true;
  let unlocked = mode === "edit" || (mode === "view" && isOwner) || (mode === "password" && (isOwner || !sharePass));
  let tool = "pencil";
  let color = "#f2a33a";
  let size = 8;
  let opacity = 1;
  let showLayers = true;
  let showExportMenu = false;
  let showSettingsMenu = false;
  let showStickerMenu = false;
  let showGrid = false;
  let activePass = sharePass;
  const swatches = ["#f2a33a", "#ef4444", "#0a84ff", "#22c55e", "#a855f7", "#0f172a", "#ffffff"];
  const stickers = ["⭐", "❤️", "🔥", "👍", "👏", "🎯", "💡", "✅", "😂", "🎉", "📌", "👑"];
  let layerSeq = 3;
  const layers = [
    { id: 1, name: "Layer 1", visible: true, canvas: null, undo: [], redo: [] },
    { id: 2, name: "Layer 2", visible: true, canvas: null, undo: [], redo: [] }
  ];
  let activeLayerId = 1;

  const ensureCanvas = l => {
    if (l.canvas) return l.canvas;
    const c = document.createElement("canvas");
    c.width = 760; c.height = 460;
    l.canvas = c;
    return c;
  };
  const getActiveLayer = () => layers.find(l => l.id === activeLayerId) || layers[0];
  const pushUndo = l => {
    const c = ensureCanvas(l);
    l.undo.push(c.toDataURL());
    if (l.undo.length > 20) l.undo.shift();
    l.redo = [];
  };
  const restoreSnap = (l, url) => new Promise(res => {
    const img = new Image();
    img.onload = () => {
      const ctx = l.canvas.getContext("2d");
      ctx.clearRect(0, 0, l.canvas.width, l.canvas.height);
      ctx.drawImage(img, 0, 0);
      res();
    };
    img.src = url;
  });

  $("spotlightArea").innerHTML = `
    <div class="vh-wb-pro">
      <div class="vh-wb-top">
        <div class="vh-wb-top-group">
          <strong style="font-size:12.5px;">🎨 Pro Canvas</strong>
          <span class="vh-wb-pill-btn" style="cursor:default;">${escapeHtml(mode.toUpperCase())}</span>
          <button type="button" class="vh-wb-pill-btn" id="wbUndoBtn" title="Undo">↩ Undo</button>
          <button type="button" class="vh-wb-pill-btn" id="wbRedoBtn" title="Redo">↪ Redo</button>
        </div>
        <div class="vh-wb-top-group">
          <button type="button" class="vh-wb-pill-btn" id="wbExportBtn">⬆ Export</button>
          <button type="button" class="vh-wb-pill-btn" id="wbSettingsBtn">⚙ Settings</button>
          <button type="button" class="vh-wb-pill-btn active" id="wbLayersBtn">📚 Layers</button>
          <button type="button" class="vh-wb-pill-btn" onclick="stopActiveGame()">✕</button>
          <div class="vh-wb-popover" id="wbExportPop" style="display:none;">
            <button type="button" class="vh-wb-pill-btn" id="wbSaveJpg">⬇ Export as JPG</button>
            <button type="button" class="vh-wb-pill-btn" id="wbSavePng">⬇ Export as PNG</button>
          </div>
          <div class="vh-wb-popover" id="wbSettingsPop" style="display:none;">
            <label style="display:flex;align-items:center;gap:6px;cursor:pointer;"><input type="checkbox" id="wbGridChk" style="width:auto;" /> Show Canvas Grid</label>
            <div style="font-size:11px;color:#94a3b8;margin-top:2px;">Edit Password Lock</div>
            <input type="password" id="wbSetPassInput" class="vh-f4t-pass-input" placeholder="Optional password" value="${escapeHtml(activePass)}" />
            <button type="button" class="vh-wb-pill-btn" id="wbApplyPassBtn">Apply Lock</button>
          </div>
        </div>
      </div>
      <div class="vh-wb-body">
        <div class="vh-wb-left-dock">
          <button type="button" class="vh-wb-tool-btn active" data-wb-tool="pencil"><span class="ico">✏️</span><span>Pencil</span></button>
          <button type="button" class="vh-wb-tool-btn" data-wb-tool="marker"><span class="ico">🖌️</span><span>Marker</span></button>
          <button type="button" class="vh-wb-tool-btn" data-wb-tool="fill"><span class="ico">🪣</span><span>Fill</span></button>
          <button type="button" class="vh-wb-tool-btn" data-wb-tool="eraser"><span class="ico">🧽</span><span>Erase</span></button>
          <button type="button" class="vh-wb-tool-btn" data-wb-tool="line"><span class="ico">╱</span><span>Line</span></button>
          <button type="button" class="vh-wb-tool-btn" data-wb-tool="rect"><span class="ico">▭</span><span>Rect</span></button>
          <button type="button" class="vh-wb-tool-btn" data-wb-tool="circle"><span class="ico">◯</span><span>Circle</span></button>
          <button type="button" class="vh-wb-tool-btn" id="wbStickerBtn"><span class="ico">⭐</span><span>Sticker</span></button>
          <button type="button" class="vh-wb-tool-btn" id="wbClearBtn"><span class="ico">🗑️</span><span>Clear</span></button>
        </div>
        <div class="vh-wb-canvas-area">
          <div class="vh-wb-canvas-stack" id="wbCanvasStack">
            <canvas id="wbOverlayCanvas" width="760" height="460" style="z-index:8;pointer-events:none;"></canvas>
          </div>
          <div class="vh-wb-popover" id="wbStickerPop" style="display:none;left:12px;right:auto;top:12px;width:176px;">
            <div style="font-size:11px;font-weight:700;color:#cbd5e1;">Pick Sticker (click canvas)</div>
            <div style="display:grid;grid-template-columns:repeat(4,1fr);gap:4px;">
              ${stickers.map(s => `<button type="button" class="vh-wb-pill-btn wb-stk-pick" data-stk="${s}" style="justify-content:center;font-size:15px;padding:4px;">${s}</button>`).join("")}
            </div>
          </div>
          ${!unlocked ? `
          <div class="vh-wb-lock-bar" id="wbLockBar">
            <div style="font-size:13px;font-weight:700;">${mode === "password" ? "🔒 Password Protected Whiteboard" : "👀 View Only Mode"}</div>
            ${mode === "password" ? `<div style="display:flex;gap:6px;"><input type="password" id="wbUnlockInput" class="vh-f4t-pass-input" placeholder="Enter password to draw" style="width:170px;" /><button type="button" class="vh-wb-pill-btn active" id="wbUnlockBtn">Unlock</button></div>` : `<div style="font-size:11.5px;color:#cbd5e1;">Only the room Owner can edit this canvas.</div>`}
          </div>` : ""}
          <div class="vh-wb-bottom-bar">
            <label class="vh-wb-slider-lbl">Size <input type="range" id="wbSize" min="1" max="42" value="${size}" /><span id="wbSizeVal">${size}px</span></label>
            <label class="vh-wb-slider-lbl">Opacity <input type="range" id="wbOpacity" min="10" max="100" value="100" /><span id="wbOpVal">100%</span></label>
            <div style="display:flex;align-items:center;gap:5px;">
              ${swatches.map(sw => `<button type="button" class="vh-wb-swatch ${sw === color ? "active" : ""}" data-sw="${sw}" style="background:${sw};"></button>`).join("")}
              <input type="color" id="wbColor" value="${color}" style="width:26px;height:22px;padding:0;border:none;background:transparent;cursor:pointer;" title="Custom Color" />
            </div>
          </div>
        </div>
        <div class="vh-wb-right-panel" id="wbRightPanel"></div>
      </div>
    </div>`;

  const stack = $("wbCanvasStack");
  const overlay = $("wbOverlayCanvas");
  const octx = overlay.getContext("2d");
  let activeSticker = "⭐";
  let drawing = false;
  let startPt = [0, 0];

  const syncLayerStack = () => {
    stack.querySelectorAll("canvas.wb-layer-cv").forEach(c => c.remove());
    layers.forEach((l, idx) => {
      const c = ensureCanvas(l);
      c.className = "wb-layer-cv";
      c.style.zIndex = String(idx + 1);
      c.style.display = l.visible ? "block" : "none";
      c.style.pointerEvents = l.id === activeLayerId ? "auto" : "none";
      stack.insertBefore(c, overlay);
      bindCanvasEvents(c);
    });
    renderLayersPanel();
  };

  const renderLayersPanel = () => {
    const panel = $("wbRightPanel");
    if (!panel) return;
    panel.style.display = showLayers ? "flex" : "none";
    panel.innerHTML = `
      <div style="display:flex;align-items:center;justify-content:space-between;">
        <strong>Layers (${layers.length})</strong>
        <button type="button" class="vh-wb-pill-btn" id="wbAddLayerBtn" style="padding:3px 8px;">+ Add</button>
      </div>
      <div style="display:flex;flex-direction:column;gap:5px;">
        ${[...layers].reverse().map(l => `
          <div class="vh-wb-layer-row ${l.id === activeLayerId ? "active" : ""}" data-lid="${l.id}">
            <button type="button" class="vh-wb-pill-btn wb-eye-btn" data-eye="${l.id}" style="padding:2px 6px;">${l.visible ? "👁" : "🙈"}</button>
            <span style="flex:1;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${escapeHtml(l.name)}</span>
            ${layers.length > 1 ? `<button type="button" class="vh-wb-pill-btn wb-del-layer" data-del="${l.id}" style="padding:2px 6px;">✕</button>` : ""}
          </div>`).join("")}
      </div>`;
    $("wbAddLayerBtn").onclick = () => {
      const nl = { id: layerSeq++, name: `Layer ${layerSeq - 1}`, visible: true, canvas: null, undo: [], redo: [] };
      layers.push(nl);
      activeLayerId = nl.id;
      syncLayerStack();
    };
    panel.querySelectorAll(".wb-layer-row").forEach(row => {
      row.onclick = e => {
        if (e.target.closest("button")) return;
        activeLayerId = Number(row.dataset.lid);
        syncLayerStack();
      };
    });
    panel.querySelectorAll(".wb-eye-btn").forEach(b => {
      b.onclick = () => {
        const l = layers.find(x => x.id === Number(b.dataset.eye));
        if (l) { l.visible = !l.visible; syncLayerStack(); }
      };
    });
    panel.querySelectorAll(".wb-del-layer").forEach(b => {
      b.onclick = () => {
        if (layers.length <= 1) return;
        const idx = layers.findIndex(x => x.id === Number(b.dataset.del));
        if (idx >= 0) layers.splice(idx, 1);
        activeLayerId = layers[Math.max(0, idx - 1)].id;
        syncLayerStack();
      };
    });
  };

  const pt = (c, e) => {
    const r = c.getBoundingClientRect();
    return [(e.clientX - r.left) * (c.width / r.width), (e.clientY - r.top) * (c.height / r.height)];
  };

  const drawShape = (ctx, t, [x0, y0], [x1, y1]) => {
    ctx.save();
    ctx.globalAlpha = opacity;
    ctx.strokeStyle = color;
    ctx.lineWidth = size;
    ctx.lineCap = "round";
    ctx.beginPath();
    if (t === "line") { ctx.moveTo(x0, y0); ctx.lineTo(x1, y1); }
    else if (t === "rect") { ctx.strokeRect(x0, y0, x1 - x0, y1 - y0); ctx.restore(); return; }
    else if (t === "circle") {
      const rx = (x1 - x0) / 2, ry = (y1 - y0) / 2;
      ctx.ellipse(x0 + rx, y0 + ry, Math.abs(rx), Math.abs(ry), 0, 0, Math.PI * 2);
    }
    ctx.stroke();
    ctx.restore();
  };

  function bindCanvasEvents(c) {
    c.onpointerdown = e => {
      if (!unlocked) return;
      const l = getActiveLayer();
      if (!l || !l.visible) return;
      pushUndo(l);
      const ctx = c.getContext("2d");
      const [x, y] = pt(c, e);
      startPt = [x, y];
      if (tool === "fill") {
        ctx.save(); ctx.globalAlpha = opacity; ctx.fillStyle = color; ctx.fillRect(0, 0, c.width, c.height); ctx.restore();
        return;
      }
      if (tool === "sticker") {
        ctx.save(); ctx.globalAlpha = opacity; ctx.font = `${Math.max(20, size * 3)}px sans-serif`;
        ctx.textAlign = "center"; ctx.textBaseline = "middle";
        ctx.fillText(activeSticker, x, y); ctx.restore();
        return;
      }
      drawing = true;
      if (tool === "pencil" || tool === "marker" || tool === "eraser") {
        ctx.beginPath(); ctx.moveTo(x, y);
      }
    };
    c.onpointermove = e => {
      if (!drawing || !unlocked) return;
      const [x, y] = pt(c, e);
      if (tool === "line" || tool === "rect" || tool === "circle") {
        octx.clearRect(0, 0, overlay.width, overlay.height);
        drawShape(octx, tool, startPt, [x, y]);
        return;
      }
      const ctx = c.getContext("2d");
      ctx.save();
      ctx.globalCompositeOperation = tool === "eraser" ? "destination-out" : "source-over";
      ctx.globalAlpha = tool === "marker" ? opacity * 0.45 : opacity;
      ctx.strokeStyle = color;
      ctx.lineWidth = tool === "eraser" ? size * 2.5 : tool === "marker" ? size * 1.8 : size;
      ctx.lineCap = "round";
      ctx.lineJoin = "round";
      ctx.lineTo(x, y);
      ctx.stroke();
      ctx.restore();
    };
    c.onpointerup = e => {
      if (!drawing) return;
      drawing = false;
      if (tool === "line" || tool === "rect" || tool === "circle") {
        octx.clearRect(0, 0, overlay.width, overlay.height);
        drawShape(c.getContext("2d"), tool, startPt, pt(c, e));
      }
    };
  }

  document.querySelectorAll("[data-wb-tool]").forEach(b => {
    b.onclick = () => {
      tool = b.dataset.wbTool;
      showStickerMenu = false; $("wbStickerPop").style.display = "none";
      document.querySelectorAll("[data-wb-tool], #wbStickerBtn").forEach(x => x.classList.toggle("active", x === b));
    };
  });
  $("wbStickerBtn").onclick = () => {
    tool = "sticker";
    showStickerMenu = !showStickerMenu;
    $("wbStickerPop").style.display = showStickerMenu ? "flex" : "none";
    document.querySelectorAll("[data-wb-tool]").forEach(x => x.classList.remove("active"));
    $("wbStickerBtn").classList.add("active");
  };
  document.querySelectorAll(".wb-stk-pick").forEach(b => {
    b.onclick = () => { activeSticker = b.dataset.stk; showStickerMenu = false; $("wbStickerPop").style.display = "none"; };
  });
  $("wbSize").oninput = e => { size = Number(e.target.value); $("wbSizeVal").textContent = `${size}px`; };
  $("wbOpacity").oninput = e => { opacity = Number(e.target.value) / 100; $("wbOpVal").textContent = `${e.target.value}%`; };
  $("wbColor").oninput = e => { color = e.target.value; document.querySelectorAll(".vh-wb-swatch").forEach(s => s.classList.remove("active")); };
  document.querySelectorAll(".vh-wb-swatch").forEach(s => {
    s.onclick = () => {
      color = s.dataset.sw; $("wbColor").value = color;
      document.querySelectorAll(".vh-wb-swatch").forEach(x => x.classList.toggle("active", x === s));
    };
  });
  $("wbUndoBtn").onclick = async () => {
    const l = getActiveLayer();
    if (!l || !l.undo.length) return;
    l.redo.push(l.canvas.toDataURL());
    await restoreSnap(l, l.undo.pop());
  };
  $("wbRedoBtn").onclick = async () => {
    const l = getActiveLayer();
    if (!l || !l.redo.length) return;
    l.undo.push(l.canvas.toDataURL());
    await restoreSnap(l, l.redo.pop());
  };
  $("wbClearBtn").onclick = () => {
    if (!unlocked) return;
    const l = getActiveLayer();
    if (!l) return;
    pushUndo(l);
    l.canvas.getContext("2d").clearRect(0, 0, l.canvas.width, l.canvas.height);
  };
  $("wbLayersBtn").onclick = () => { showLayers = !showLayers; $("wbLayersBtn").classList.toggle("active", showLayers); renderLayersPanel(); };
  $("wbExportBtn").onclick = () => {
    showExportMenu = !showExportMenu; showSettingsMenu = false;
    $("wbExportPop").style.display = showExportMenu ? "flex" : "none";
    $("wbSettingsPop").style.display = "none";
  };
  $("wbSettingsBtn").onclick = () => {
    showSettingsMenu = !showSettingsMenu; showExportMenu = false;
    $("wbSettingsPop").style.display = showSettingsMenu ? "flex" : "none";
    $("wbExportPop").style.display = "none";
  };
  $("wbGridChk").onchange = e => {
    showGrid = e.target.checked;
    stack.style.backgroundImage = showGrid
      ? "linear-gradient(to right, rgba(15,23,42,.08) 1px, transparent 1px), linear-gradient(to bottom, rgba(15,23,42,.08) 1px, transparent 1px)"
      : "none";
    stack.style.backgroundSize = "24px 24px";
  };
  $("wbApplyPassBtn").onclick = () => {
    activePass = ($("wbSetPassInput")?.value || "").trim();
    roomToast(activePass ? "Whiteboard password lock updated." : "Password lock cleared.");
    showSettingsMenu = false; $("wbSettingsPop").style.display = "none";
  };
  const exportMerged = (type, ext) => {
    const tmp = document.createElement("canvas");
    tmp.width = 760; tmp.height = 460;
    const tctx = tmp.getContext("2d");
    if (ext === "jpg") { tctx.fillStyle = "#faf6eb"; tctx.fillRect(0, 0, tmp.width, tmp.height); }
    layers.forEach(l => { if (l.visible && l.canvas) tctx.drawImage(l.canvas, 0, 0); });
    const a = document.createElement("a");
    a.download = `whiteboard.${ext}`;
    a.href = tmp.toDataURL(type, 0.94);
    a.click();
    showExportMenu = false; $("wbExportPop").style.display = "none";
  };
  $("wbSaveJpg").onclick = () => exportMerged("image/jpeg", "jpg");
  $("wbSavePng").onclick = () => exportMerged("image/png", "png");
  $("wbUnlockBtn")?.addEventListener("click", () => {
    const entered = ($("wbUnlockInput")?.value || "").trim();
    if (entered === activePass) {
      unlocked = true; $("wbLockBar")?.remove(); roomToast("Whiteboard unlocked for editing!");
    } else roomToast("Incorrect password.");
  });
  syncLayerStack();
}

function openDocumentPanel() {
  let mode = "view";
  let pass = "";
  const render = () => {
    const note = mode === "edit"
      ? "Everyone in the room can <b>View</b> and <b>Edit</b>."
      : mode === "password"
      ? "Anyone can <b>View</b>. Entering the password unlocks <b>Editing</b>."
      : "Other members can <b>View</b> only. Only the <b>Owner</b> can edit.";
    openAppPanel("document", "Document Studio", `
      <div class="vh-f4t-panel">
        <div class="vh-f4t-sub">MS Word-Style Editor, Excel Sheet &amp; PDF Viewer</div>
        <div class="vh-ss-card">
          <div class="vh-ss-card-head"><span>Share Permission</span></div>
          <div class="vh-f4t-radios">
            <label><input type="radio" name="docMode" value="view" ${mode === "view" ? "checked" : ""}/> View</label>
            <label><input type="radio" name="docMode" value="edit" ${mode === "edit" ? "checked" : ""}/> Edit</label>
            <label><input type="radio" name="docMode" value="password" ${mode === "password" ? "checked" : ""}/> Password</label>
          </div>
          ${mode === "password" ? `<input type="password" id="docSharePass" class="vh-f4t-pass-input" placeholder="Set edit password..." value="${escapeHtml(pass)}" />` : ""}
          <div class="vh-f4t-note">${note}</div>
        </div>
        <button type="button" class="app-btn" id="docOpenBtn">📄 Open Document Studio</button>
      </div>`, () => {
      document.querySelectorAll('input[name="docMode"]').forEach(r => { r.onchange = () => { mode = r.value; render(); }; });
      $("docSharePass")?.addEventListener("input", e => { pass = e.target.value; });
      $("docOpenBtn").onclick = () => launchDocumentStage(mode, pass.trim());
    });
  };
  render();
}
function launchDocumentStage(mode = "view", sharePass = "") {
  closeTilePhotoPreview(); chessGame = null; isGameActive = true; syncGameStopBtn();
  if (!$("spotlightArea")) return;
  const isOwner = typeof isRoomOwner === "boolean" ? isRoomOwner : true;
  let unlocked = mode === "edit" || (mode === "view" && isOwner) || (mode === "password" && (isOwner || !sharePass));
  let activeTab = "doc";
  let docHtml = `<h2>Shared Room Document (${escapeHtml(mode.toUpperCase())})</h2><p>Start typing notes, vocabulary, or lesson materials here...</p>`;

  const renderDoc = () => {
    const existingEditor = $("vhDocEditor");
    if (existingEditor) docHtml = existingEditor.innerHTML;
    const cols = ["A","B","C","D","E","F"];
    let sheetRows = `<tr><th></th>${cols.map(c => `<th>${c}</th>`).join("")}</tr>`;
    for (let r = 1; r <= 8; r++) sheetRows += `<tr><th>${r}</th>${cols.map(() => `<td contenteditable="${unlocked ? "true" : "false"}"></td>`).join("")}</tr>`;
    $("spotlightArea").innerHTML = `
      <div class="vh-doc-stage">
        <div class="vh-doc-toolbar">
          <strong style="margin-right:4px;">📘 Word Studio</strong>
          <button type="button" class="${activeTab === "doc" ? "active" : ""}" id="docTabWord">📝 Document</button>
          <button type="button" class="${activeTab === "sheet" ? "active" : ""}" id="docTabSheet">📊 Excel Sheet</button>
          <button type="button" id="docUploadPdfBtn">📁 Open PDF / File</button>
          <input type="file" id="docFileInput" accept=".pdf,.txt,.csv,.md,image/*" style="display:none;" />
          <button type="button" id="docExportDocBtn">⬇ .DOC</button>
          <button type="button" style="margin-left:auto;" onclick="stopActiveGame()">✕</button>
        </div>
        ${activeTab === "doc" ? `
        <div class="vh-word-ribbon">
          <select id="docFontFamily" ${!unlocked ? "disabled" : ""}>
            <option value="Segoe UI">Calibri / Segoe</option>
            <option value="Georgia">Georgia</option>
            <option value="Arial">Arial</option>
            <option value="Courier New">Courier New</option>
          </select>
          <select id="docFontSize" ${!unlocked ? "disabled" : ""}>
            <option value="2">10pt</option>
            <option value="3" selected>12pt</option>
            <option value="4">14pt</option>
            <option value="5">18pt</option>
            <option value="6">24pt</option>
          </select>
          <button type="button" data-cmd="bold" ${!unlocked ? "disabled" : ""}><b>B</b></button>
          <button type="button" data-cmd="italic" ${!unlocked ? "disabled" : ""}><i>I</i></button>
          <button type="button" data-cmd="underline" ${!unlocked ? "disabled" : ""}><u>U</u></button>
          <button type="button" data-cmd="strikeThrough" ${!unlocked ? "disabled" : ""}><s>S</s></button>
          <input type="color" id="docTextColor" value="#0f172a" title="Text Color" style="width:26px;height:24px;padding:0;border:1px solid #cbd5e1;border-radius:4px;" ${!unlocked ? "disabled" : ""} />
          <button type="button" data-cmd="justifyLeft" ${!unlocked ? "disabled" : ""}>≡L</button>
          <button type="button" data-cmd="justifyCenter" ${!unlocked ? "disabled" : ""}>≡C</button>
          <button type="button" data-cmd="justifyRight" ${!unlocked ? "disabled" : ""}>≡R</button>
          <button type="button" data-cmd="insertUnorderedList" ${!unlocked ? "disabled" : ""}>• List</button>
          <button type="button" data-cmd="insertOrderedList" ${!unlocked ? "disabled" : ""}>1. List</button>
        </div>` : ""}
        ${!unlocked ? `
        <div class="vh-doc-lock-banner">
          <span>${mode === "password" ? "🔒 Password required to edit this document." : "👀 View Only — Only the Owner can edit."}</span>
          ${mode === "password" ? `<span style="display:inline-flex;gap:6px;"><input type="password" id="docUnlockInput" placeholder="Enter password" style="padding:3px 8px;border-radius:5px;border:1px solid #d97706;font-size:11.5px;" /><button type="button" id="docUnlockBtn" style="padding:3px 9px;border-radius:5px;border:none;background:#185abd;color:#fff;cursor:pointer;">Unlock</button></span>` : ""}
        </div>` : ""}
        ${activeTab === "doc"
          ? `<div class="vh-word-page-wrap"><div class="vh-doc-editor" id="vhDocEditor" contenteditable="${unlocked ? "true" : "false"}">${docHtml}</div></div>`
          : activeTab === "sheet"
          ? `<div class="vh-sheet-wrap"><table class="vh-sheet-table">${sheetRows}</table></div>`
          : `<div id="docFilePreview" style="padding:14px;max-height:46vh;overflow:auto;background:#ffffff;"></div>`}
      </div>`;
    $("docTabWord").onclick = () => { activeTab = "doc"; renderDoc(); };
    $("docTabSheet").onclick = () => { activeTab = "sheet"; renderDoc(); };
    $("docUploadPdfBtn").onclick = () => $("docFileInput")?.click();
    document.querySelectorAll(".vh-word-ribbon [data-cmd]").forEach(btn => {
      btn.onclick = () => { if (unlocked) document.execCommand(btn.dataset.cmd, false, null); };
    });
    $("docFontFamily")?.addEventListener("change", e => { if (unlocked) document.execCommand("fontName", false, e.target.value); });
    $("docFontSize")?.addEventListener("change", e => { if (unlocked) document.execCommand("fontSize", false, e.target.value); });
    $("docTextColor")?.addEventListener("input", e => { if (unlocked) document.execCommand("foreColor", false, e.target.value); });
    $("docExportDocBtn").onclick = () => {
      const content = $("vhDocEditor")?.innerHTML || docHtml;
      const blob = new Blob([`<html><body>${content}</body></html>`], { type: "application/msword" });
      const a = document.createElement("a");
      a.href = URL.createObjectURL(blob);
      a.download = "voicehub-document.doc";
      a.click();
    };
    $("docUnlockBtn")?.addEventListener("click", () => {
      const entered = ($("docUnlockInput")?.value || "").trim();
      if (entered === sharePass) {
        unlocked = true; roomToast("Document unlocked for editing!"); renderDoc();
      } else roomToast("Incorrect password.");
    });
    $("docFileInput")?.addEventListener("change", async e => {
      const file = e.target.files?.[0];
      if (!file) return;
      const url = URL.createObjectURL(file);
      activeTab = "file";
      renderDoc();
      const box = $("docFilePreview");
      if (!box) return;
      if (file.type === "application/pdf") box.innerHTML = `<iframe src="${url}" style="width:100%;height:340px;border:none;"></iframe>`;
      else if (file.type.startsWith("image/")) box.innerHTML = `<img src="${url}" style="max-width:100%;border-radius:8px;" alt=""/>`;
      else { const txt = await file.text(); box.innerHTML = `<pre style="white-space:pre-wrap;font-size:12.5px;">${escapeHtml(txt)}</pre>`; }
    });
  };
  renderDoc();
}

function openStreamingPanel() {
  openAppPanel("streaming", "Streaming", `
    <div class="vh-f4t-panel">
      <div class="vh-f4t-sub">Sharing Video with Subtitles.</div>
      <div class="vh-f4t-div"><span>(1) Add Video From</span></div>
      <div><span class="vh-f4t-field-lbl">URL</span><input type="url" id="streamUrlInput" class="rs-select" placeholder="https://storage.com/video.mp4" /></div>
      <div><span class="vh-f4t-field-lbl">MP4</span><button type="button" class="btn-glass rs-wide-btn" id="streamPickMp4">Upload MP4</button><input type="file" id="streamMp4Input" accept="video/*" style="display:none;" /></div>
      <div class="vh-f4t-div"><span>(2) Add Subtitles (optional)</span></div>
      <button type="button" class="app-btn" id="streamSubBtn">Add</button>
      <div class="vh-f4t-div"><span>(3) Start Sharing</span></div>
      <button type="button" class="app-btn" id="streamStartBtn">🎬 Start Sharing</button>
    </div>`, () => {
    let pickedVideoUrl = "";
    $("streamPickMp4").onclick = () => $("streamMp4Input")?.click();
    $("streamMp4Input").onchange = e => {
      const f = e.target.files?.[0];
      if (f) { pickedVideoUrl = URL.createObjectURL(f); $("streamPickMp4").textContent = f.name; }
    };
    $("streamSubBtn").onclick = () => roomToast("Subtitles ready (.vtt/.srt supported)");
    $("streamStartBtn").onclick = () => {
      const url = ($("streamUrlInput")?.value || "").trim() || pickedVideoUrl;
      if (!url) { roomToast("Enter a video URL or upload an MP4 first."); return; }
      closeTilePhotoPreview(); chessGame = null; isGameActive = true; syncGameStopBtn();
      $("spotlightArea").innerHTML = `<video src="${escapeHtml(url)}" controls autoplay style="width:min(92%,740px);max-height:60vh;border-radius:14px;background:#000;"></video>`;
    };
  });
}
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
let autoModCfg = { enabled: false, favStar: false, friendRole: "None", followingRole: "None" };
let kickedListCache = [];
function openModerationTab(mode) {
  const room = currentRoom(), members = (room?.members || []).filter(m => !isMeMember(m));
  let search = "", showAutoMod = false, autoKick = false;
  const renderMod = () => {
    const q = search.toLowerCase();
    if (mode === "mod") {
      const list = members.filter(m => !q || (m.name || "").toLowerCase().includes(q) || (m.uid || "").toLowerCase().includes(q));
      const autoHtml = showAutoMod ? `
        <div class="automod-card">
          <div style="font-size:11.5px;color:#cbd5e1;">Auto Set Mod for <b style="color:#f59e0b;">Friend</b> and <b style="color:#f59e0b;">Following</b> when they are not <b style="color:#f59e0b;">Co-Owner</b> and <b style="color:#f59e0b;">Guest</b></div>
          <div style="display:flex;justify-content:space-between;align-items:center;"><span style="color:#f59e0b;">Using Favorite Star</span><label class="tgl"><input type="checkbox" id="amFavStar" ${autoModCfg.favStar?"checked":""}/><span class="tgl-slider"></span></label></div>
          <div style="display:flex;justify-content:space-between;align-items:center;"><span style="color:#f59e0b;">Friend</span><div class="automod-seg">${["None","Co-Owner","Guest"].map(r=>`<button type="button" data-amf="${r}" class="${autoModCfg.friendRole===r?"active":""}">${r}</button>`).join("")}</div></div>
          <div style="display:flex;justify-content:space-between;align-items:center;"><span style="color:#f59e0b;">Following</span><div class="automod-seg">${["None","Co-Owner","Guest"].map(r=>`<button type="button" data-amfol="${r}" class="${autoModCfg.followingRole===r?"active":""}">${r}</button>`).join("")}</div></div>
          <div style="display:flex;gap:8px;"><button type="button" class="btn-glass" style="flex:1;padding:6px;" id="amCloseBtn">Close</button><button type="button" class="btn-primary" style="flex:1;padding:6px;" id="amTurnOnBtn">${autoModCfg.enabled?"Turn OFF":"Turn ON"}</button></div>
        </div>` : "";
      const body = `
        <div class="mod-panel-top">
          <input type="text" id="modSearchInp" value="${escapeHtml(search)}" placeholder="Search by Id or Name" />
          <label class="tgl"><input type="checkbox" id="modAutoToggle" ${showAutoMod||autoModCfg.enabled?"checked":""}/><span class="tgl-slider"></span></label>
        </div>
        ${autoHtml}
        <div class="mod-toolbar-row">
          <input type="checkbox" id="modSelAll" style="width:auto;" />
          <button type="button" class="mod-tb-btn" id="modSetCoBtn">⟪ Co-Owner</button>
          <button type="button" class="mod-tb-btn" id="modSetGuestBtn">⟪ Guest</button>
          <button type="button" class="mod-tb-btn" id="modUnsetBtn">⟫ Unset</button>
        </div>
        <div style="display:flex;flex-direction:column;gap:6px;">
          ${list.length ? list.map(m => `<div class="mod-list-item"><input type="checkbox" class="mod-chk" data-uid="${escapeHtml(m.uid||"")}" style="width:auto;"/><img src="${escapeHtml(m.img||FALLBACK_IMG)}" onerror="this.src='${FALLBACK_IMG}'" alt=""/><div style="flex:1;min-width:0;"><div>${escapeHtml(m.name)}</div><small style="color:#94a3b8;">${escapeHtml(m.role||"Guest")}</small></div></div>`).join("") : `<div class="chat-msg system">No members found.</div>`}
        </div>`;
      openAppPanel("mod-mod", "Mod List", body, () => {
        $("modSearchInp").oninput = e => { search = e.target.value; renderMod(); };
        $("modAutoToggle").onchange = () => { showAutoMod = !showAutoMod; renderMod(); };
        $("amCloseBtn")?.addEventListener("click", () => { showAutoMod = false; renderMod(); });
        $("amTurnOnBtn")?.addEventListener("click", () => { autoModCfg.enabled = !autoModCfg.enabled; showAutoMod = false; roomToast(`Auto Mod ${autoModCfg.enabled?"ON":"OFF"}`); renderMod(); });
        document.querySelectorAll("[data-amf]").forEach(b => { b.onclick = () => { autoModCfg.friendRole = b.dataset.amf; renderMod(); }; });
        document.querySelectorAll("[data-amfol]").forEach(b => { b.onclick = () => { autoModCfg.followingRole = b.dataset.amfol; renderMod(); }; });
        const applyRole = r => {
          document.querySelectorAll(".mod-chk:checked").forEach(c => { if (c.dataset.uid) moderate("role", { targetUid: c.dataset.uid, role: r }); });
          roomToast(`Updated selected to ${r}`);
        };
        $("modSetCoBtn").onclick = () => applyRole("Co-Owner");
        $("modSetGuestBtn").onclick = () => applyRole("Guest");
        $("modUnsetBtn").onclick = () => applyRole("Guest");
      });
    } else if (mode === "block") {
      const list = blockedList().filter(u => !q || (u.name || "").toLowerCase().includes(q) || (u.uid || "").toLowerCase().includes(q));
      const body = `
        <div class="mod-panel-top">
          <input type="text" id="modSearchInp" value="${escapeHtml(search)}" placeholder="Search by Id or Name" />
          <label class="tgl"><input type="checkbox" id="blkAutoKick" ${autoKick?"checked":""}/><span class="tgl-slider"></span></label>
        </div>
        <div class="mod-toolbar-row">
          <input type="checkbox" id="blkSelAll" style="width:auto;" />
          <button type="button" class="mod-tb-btn" id="blkImportBtn">⬇ Import</button>
          <button type="button" class="mod-tb-btn" id="blkExportBtn">⬆ Export</button>
          <button type="button" class="mod-tb-btn" id="blkRemoveBtn">🗑 Remove</button>
        </div>
        <div style="font-size:11px;color:#f59e0b;margin-bottom:6px;">Users: ${list.length}/300 Auto remove when limit is exceeded</div>
        <div style="display:flex;flex-direction:column;gap:6px;">
          ${list.length ? list.map(u => `<div class="mod-list-item"><input type="checkbox" class="blk-chk" data-uid="${escapeHtml(u.uid)}" data-name="${escapeHtml(u.name)}" style="width:auto;"/><div style="flex:1;"><div>${escapeHtml(u.name)}</div><small style="color:#94a3b8;">${escapeHtml(u.uid)}</small></div></div>`).join("") : `<div class="chat-msg system">Block list is empty.</div>`}
        </div>`;
      openAppPanel("mod-block", "Block List", body, () => {
        $("modSearchInp").oninput = e => { search = e.target.value; renderMod(); };
        $("blkAutoKick").onchange = e => { autoKick = e.target.checked; };
        $("blkRemoveBtn").onclick = () => {
          document.querySelectorAll(".blk-chk:checked").forEach(c => setBlocked(c.dataset.uid, c.dataset.name, false));
          renderMod();
        };
        $("blkExportBtn").onclick = () => copyText(JSON.stringify(blockedList()));
        $("blkImportBtn").onclick = () => roomToast("Paste exported block IDs in settings");
      });
    } else {
      const list = kickedListCache.filter(u => !q || (u.name || "").toLowerCase().includes(q) || (u.uid || "").toLowerCase().includes(q));
      const body = `
        <div class="mod-panel-top"><input type="text" id="modSearchInp" value="${escapeHtml(search)}" placeholder="Search by Id or Name" /></div>
        <div class="mod-toolbar-row"><input type="checkbox" id="kckSelAll" style="width:auto;" /><button type="button" class="mod-tb-btn" id="kckRemoveBtn">🗑 Remove</button></div>
        <div style="display:flex;flex-direction:column;gap:6px;">
          ${list.length ? list.map((u, idx) => `<div class="mod-list-item"><input type="checkbox" class="kck-chk" data-idx="${idx}" style="width:auto;"/><img src="${escapeHtml(u.img||FALLBACK_IMG)}" onerror="this.src='${FALLBACK_IMG}'" alt=""/><div style="flex:1;"><div>${escapeHtml(u.name)}</div><small style="color:#94a3b8;">${escapeHtml(u.uid||"GUEST")}</small></div></div>`).join("") : `<div class="chat-msg system">Kick list is empty.</div>`}
        </div>`;
      openAppPanel("mod-kick", "Kick List", body, () => {
        $("modSearchInp").oninput = e => { search = e.target.value; renderMod(); };
        $("kckRemoveBtn").onclick = () => {
          const toDel = new Set(Array.from(document.querySelectorAll(".kck-chk:checked")).map(c => Number(c.dataset.idx)));
          kickedListCache = kickedListCache.filter((_, i) => !toDel.has(i));
          renderMod();
        };
      });
    }
  };
  renderMod();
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
  socket.on("room-notice", ({ text, kind }) => { if (text) { if (kind === "system") vhNotifyRoomEvent("system", text); pushRoomMsg({ type: kind === "mod" ? "mod" : "notice", text }); } });
  socket.on("room-join-pending", ({ reason }) => { roomToast(reason || "Waiting for Owner approval..."); });
  socket.on("join-request-received", ({ roomId, requesterSocketId, user }) => {
    vhNotifyRoomEvent("requested", `${user?.name || "Someone"} requested to join.`);
    confirmRoomAction("Join Request", `${user?.name || "Someone"} wants to join this locked room.`, "Approve", () => {
      socket?.emit("approve-join-request", { roomId, requesterSocketId });
    });
  });
  socket.on("join-request-approved", ({ roomId }) => { roomToast("Join request approved!"); joinRoom(roomId, { approved: true }); });
  socket.on("chat-react", ({ msgId, emoji }) => {
    const msg = roomChatMsgs.find(m => m.id && String(m.id) === String(msgId));
    if (msg && emoji) {
      msg.reactions = msg.reactions || {};
      msg.reactions[emoji] = (msg.reactions[emoji] || 0) + 1;
      renderRoomChat();
    }
  });
  socket.on("game-sync", ({ game, state }) => {
    if (game === "chess" && chessGame && state?.board) {
      chessGame.board = state.board;
      chessGame.castle = state.castle || chessGame.castle;
      chessGame.turn = state.turn || chessGame.turn;
      chessGame.lastMove = state.lastMove || null;
      chessGame.over = state.over || null;
      renderChessStage();
    }
  });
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
    const a = currentRoom(); if (a) { const me = a.members.find(isMeMember); if (me && myHandRaised !== Boolean(me.hand)) { myHandRaised = Boolean(me.hand); syncRaiseHandUi(); } enforceRoomMediaPerms(a); renderRoomStage(a.members); $("myRoleBadge").textContent = myRoleInRoom(a); renderSettingsPane(); }
    updateSignal();
  });
}
function bindRoomUi() {
  $("chatForm")?.addEventListener("submit", e => { e.preventDefault(); sendChat(); });
  vhInitNotifyPrefs();
  $("tilePhotoPreviewClose")?.addEventListener("click", () => closeTilePhotoPreview());
  $("tilePhotoPreview")?.addEventListener("click", e => { if (e.target === $("tilePhotoPreview") || e.target.closest(".tile-photo-preview-card")) closeTilePhotoPreview(); });
  document.addEventListener("keydown", e => { if (e.key === "Escape" && $("tilePhotoPreview")?.style.display === "flex") closeTilePhotoPreview(); });
  $("chatInput")?.addEventListener("input", () => {
    if (!currentRoomId) return;
    const now = Date.now();
    if (now - lastTypingSent > 1500) { lastTypingSent = now; socket?.emit("typing", { roomId: currentRoomId }); }
    const val = $("chatInput").value;
    const match = val.match(/(?:^|\s)@([^\s]*)$/);
    const menu = $("chatMentionMenu");
    if (menu && match) {
      const q = match[1].toLowerCase();
      const members = (currentRoom()?.members || []).filter(m => !q || (m.name || "").toLowerCase().includes(q));
      if (members.length) {
        menu.innerHTML = members.map(m => `<button type="button" class="chat-mention-item" data-mention-name="${escapeHtml(m.name)}"><img src="${escapeHtml(m.img || FALLBACK_IMG)}" onerror="this.src='${FALLBACK_IMG}'" alt=""/><span>${escapeHtml(m.name)}</span></button>`).join("");
        menu.style.display = "flex";
      } else menu.style.display = "none";
    } else if (menu) menu.style.display = "none";
  });
  $("chatMentionMenu")?.addEventListener("click", e => {
    const item = e.target.closest("[data-mention-name]");
    if (!item || !$("chatInput")) return;
    $("chatInput").value = $("chatInput").value.replace(/(?:^|\s)@([^\s]*)$/, (full) => (full.startsWith(" ") ? " " : "") + `@${item.dataset.mentionName} `);
    $("chatMentionMenu").style.display = "none";
    $("chatInput").focus();
  });
  $("replyBarCloseBtn")?.addEventListener("click", () => setReplyTarget(null));
  $("emojiBtn")?.addEventListener("click", e => { e.stopPropagation(); buildEmojiPicker(); const p = $("emojiPicker"), open = p.style.display === "none"; vhCloseComposerPopovers(); p.style.display = open ? "grid" : "none"; });
  const makeMascotStickerSvg = (mood, label = "") => {
    const faceMap = {
      dance: `<circle cx="24" cy="23" r="3" fill="#7c2d12"/><circle cx="40" cy="23" r="3" fill="#7c2d12"/><path d="M25 31q7 6 14 0" fill="none" stroke="#7c2d12" stroke-width="3" stroke-linecap="round"/>`,
      happy: `<path d="M20 22q4-4 8 0M36 22q4-4 8 0" fill="none" stroke="#7c2d12" stroke-width="2.8" stroke-linecap="round"/><path d="M24 30q8 8 16 0Z" fill="#ef4444" stroke="#7c2d12" stroke-width="2"/>`,
      love: `<text x="20" y="25" font-size="9">❤️</text><text x="36" y="25" font-size="9">❤️</text><path d="M26 32q6 5 12 0" fill="none" stroke="#7c2d12" stroke-width="2.5" stroke-linecap="round"/>`,
      cry: `<path d="M20 24l6-3M44 24l-6-3" stroke="#7c2d12" stroke-width="2.6" stroke-linecap="round"/><path d="M21 27v11M43 27v11" stroke="#38bdf8" stroke-width="3.5" stroke-linecap="round"/><ellipse cx="32" cy="34" rx="6" ry="4" fill="#ef4444"/>`,
      shy: `<circle cx="24" cy="24" r="2.6" fill="#7c2d12"/><circle cx="40" cy="24" r="2.6" fill="#7c2d12"/><circle cx="19" cy="29" r="4" fill="#fb7185" opacity=".75"/><circle cx="45" cy="29" r="4" fill="#fb7185" opacity=".75"/><path d="M29 31q3 3 6 0" fill="none" stroke="#7c2d12" stroke-width="2.5" stroke-linecap="round"/>`,
      cool: `<rect x="17" y="19" width="12" height="7" rx="2" fill="#0f172a"/><rect x="35" y="19" width="12" height="7" rx="2" fill="#0f172a"/><line x1="29" y1="22" x2="35" y2="22" stroke="#0f172a" stroke-width="2.5"/><path d="M26 32q6 4 12 0" fill="none" stroke="#7c2d12" stroke-width="2.5" stroke-linecap="round"/>`,
      sleep: `<path d="M20 24q4 3 8 0M36 24q4 3 8 0" fill="none" stroke="#7c2d12" stroke-width="2.5" stroke-linecap="round"/><circle cx="32" cy="32" r="3" fill="#7c2d12"/><text x="45" y="14" font-size="9" fill="#38bdf8" font-weight="800">zZ</text>`,
      hi: `<circle cx="24" cy="23" r="2.8" fill="#7c2d12"/><circle cx="40" cy="23" r="2.8" fill="#7c2d12"/><path d="M25 31q7 7 14 0" fill="none" stroke="#7c2d12" stroke-width="2.8" stroke-linecap="round"/><text x="42" y="14" font-size="10" fill="#ef4444" font-weight="900">Hi</text>`
    };
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><path d="M12 36q-8-6-2-13 5 2 7 8zM52 36q8-6 2-13-5 2-7 8z" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.5"/><ellipse cx="32" cy="39" rx="17" ry="18" fill="#facc15" stroke="#ca8a04" stroke-width="2"/><circle cx="32" cy="24" r="15" fill="#fde047" stroke="#ca8a04" stroke-width="2"/>${faceMap[mood] || faceMap.dance}${label ? `<rect x="6" y="46" width="52" height="15" rx="5" fill="#0a84ff"/><text x="32" y="57" text-anchor="middle" font-size="9.5" font-family="sans-serif" font-weight="800" fill="#ffffff">${label}</text>` : ""}</svg>`;
    return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;
  };
  const danceStickers = [
    { mood: "dance", tag: "Dance" }, { mood: "happy", tag: "Cheer" }, { mood: "shy", tag: "Blush" }, { mood: "hi", tag: "Hi!" },
    { mood: "love", tag: "Love" }, { mood: "cool", tag: "Cool" }, { mood: "cry", tag: "Cry" }, { mood: "sleep", tag: "Good Night" },
    { mood: "happy", tag: "Party" }, { mood: "dance", tag: "Groove" }, { mood: "love", tag: "Hug" }, { mood: "shy", tag: "Cute" },
    { mood: "hi", tag: "Wave" }, { mood: "cool", tag: "Vibe" }, { mood: "dance", tag: "Bounce" }, { mood: "sleep", tag: "Sleepy" }
  ].map((s, idx) => ({ url: makeMascotStickerSvg(s.mood, idx === 7 ? "Good Night" : ""), title: s.tag }));
  const lineStickerUrl = id => `https://stickershop.line-scdn.net/stickershop/v1/sticker/${id}/android/sticker.png;compress=true`;
  const GIPHY_TRENDING_STICKER = "https://media3.giphy.com/media/EsyMHISJPGWzBfhOQK/200w.gif?cid=512a190c8jxrgd6u4w5ii5ubpo1gpp86461c9stlqcl60k5i&ep=v1_stickers_trending&rid=200w.gif&ct=s";
  const GIPHY_TRENDING_GIF = "https://media2.giphy.com/media/hf1nrlW7pvsE18NfE3/200w.gif?cid=512a190c6on80zwiawb1xqmh3f73sk83ivphsmdulkd6f425&ep=v1_gifs_trending&rid=200w.gif&ct=g";
  const STICKER_PACKS = [
    {
      id: "qoobee-dance",
      name: "QooBee Animated 01",
      type: "ANIMATED",
      cover: danceStickers[0].url,
      items: danceStickers
    },
    {
      id: "line-qoobee-02",
      name: "QooBee Animated 02",
      type: "STATIC",
      cover: lineStickerUrl(12690687),
      items: Array.from({ length: 16 }, (_, i) => ({ url: lineStickerUrl(12690687 + i), title: `Sticker ${i + 1}`, fallback: danceStickers[i % danceStickers.length].url }))
    },
    {
      id: "giphy-trending",
      name: "Giphy Trending Stickers",
      type: "ANIMATED",
      cover: GIPHY_TRENDING_STICKER,
      items: [
        { url: GIPHY_TRENDING_STICKER, title: "Trending Sticker" },
        { url: GIPHY_TRENDING_GIF, title: "Trending GIF" },
        ...danceStickers.slice(0, 10)
      ]
    },
    {
      id: "line-cute-girl",
      name: "QooBee Cute Girl",
      type: "STATIC",
      cover: lineStickerUrl(12690703),
      items: Array.from({ length: 12 }, (_, i) => ({ url: lineStickerUrl(12690703 + i), title: `Cute ${i + 1}`, fallback: danceStickers[(i + 2) % danceStickers.length].url }))
    }
  ];
  let installedPackIds = (() => {
    try {
      const saved = JSON.parse(localStorage.getItem("vh_installed_sticker_packs") || '["qoobee-dance","line-qoobee-02"]');
      return Array.isArray(saved) && saved.length ? saved : ["qoobee-dance"];
    } catch { return ["qoobee-dance"]; }
  })();
  let recentStickers = (() => {
    try { return JSON.parse(localStorage.getItem("vh_recent_stickers") || "[]"); } catch { return []; }
  })();
  let stickerSoundOn = localStorage.getItem("vh_sticker_sound") === "1";
  let activeStickerView = "qoobee-dance", storeOpen = false, storeTab = "search", storeQuery = "";

  const saveStickerState = () => {
    try {
      localStorage.setItem("vh_installed_sticker_packs", JSON.stringify(installedPackIds));
      localStorage.setItem("vh_recent_stickers", JSON.stringify(recentStickers.slice(0, 20)));
      localStorage.setItem("vh_sticker_sound", stickerSoundOn ? "1" : "0");
    } catch {}
  };
  const sendStickerUrl = url => {
    if (!currentRoomId || !url) return;
    if (stickerSoundOn) vhTriggerAlarmSound(false, 1046, 0.14);
    recentStickers = [{ url, title: "Recent" }, ...recentStickers.filter(x => x.url !== url)].slice(0, 20);
    saveStickerState();
    if (socket?.connected) {
      socket.emit("chat-message", { roomId: currentRoomId, user: currentUser.name, text: "", sticker: url, replyTo: replyingToMsg || null });
    } else {
      pushRoomMsg({ type: "user", socketId: socket?.id, uid: currentUser.uid, name: currentUser.name, img: currentUser.img, role: myRoleInRoom(), text: "", sticker: url, replyTo: replyingToMsg || null });
    }
    setReplyTarget(null);
    vhCloseComposerPopovers();
  };
  const renderStickerGrid = items => {
    const grid = $("vhStickerGrid");
    if (!grid) return;
    grid.style.display = "grid";
    grid.innerHTML = items.length
      ? items.map((s, i) => `<button type="button" class="vh-sticker-card" data-stk-idx="${i}" title="${escapeHtml(s.title || "Sticker")}"><img class="vh-dance-anim" src="${escapeHtml(s.url)}" ${s.fallback ? `onerror="this.src='${escapeHtml(s.fallback)}'"` : ""} alt=""/></button>`).join("")
      : `<div style="grid-column:1/-1;text-align:center;color:#94a3b8;font-size:12px;padding:24px;">No recent stickers yet.</div>`;
    grid.querySelectorAll("[data-stk-idx]").forEach(btn => {
      btn.onclick = () => sendStickerUrl(items[Number(btn.dataset.stkIdx)].url);
    });
  };
  const renderStickerPanel = () => {
    const strip = $("vhStickerPackStrip"), tabsEl = $("vhStickerStoreTabs"), bodyEl = $("vhStickerStoreBody"), gridEl = $("vhStickerGrid");
    if (!strip || !tabsEl || !bodyEl || !gridEl) return;
    const installed = STICKER_PACKS.filter(p => installedPackIds.includes(p.id));
    strip.innerHTML = `<button type="button" class="vh-sticker-pack-tab ${!storeOpen && activeStickerView === "recent" ? "active" : ""}" data-stk-view="recent" title="Recent">🕒</button>` +
      installed.map(p => `<button type="button" class="vh-sticker-pack-tab ${!storeOpen && activeStickerView === p.id ? "active" : ""}" data-stk-view="${p.id}" title="${escapeHtml(p.name)}" style="padding:2px 5px;"><img src="${escapeHtml(p.cover)}" style="width:20px;height:20px;object-fit:contain;vertical-align:middle;" alt=""/></button>`).join("");
    strip.querySelectorAll("[data-stk-view]").forEach(b => {
      b.onclick = () => { storeOpen = false; activeStickerView = b.dataset.stkView; renderStickerPanel(); };
    });
    if ($("vhStkInstalledTab")) $("vhStkInstalledTab").textContent = `Installed (${installed.length})`;
    tabsEl.style.display = storeOpen ? "flex" : "none";
    tabsEl.querySelectorAll("[data-stk-tab]").forEach(t => {
      t.classList.toggle("active", t.dataset.stkTab === storeTab);
      t.onclick = () => { storeTab = t.dataset.stkTab; renderStickerPanel(); };
    });
    if (!storeOpen) {
      bodyEl.innerHTML = "";
      const pack = STICKER_PACKS.find(p => p.id === activeStickerView) || installed[0] || STICKER_PACKS[0];
      renderStickerGrid(activeStickerView === "recent" ? recentStickers : (pack?.items || danceStickers));
      return;
    }
    gridEl.style.display = "none";
    if (storeTab === "settings") {
      bodyEl.innerHTML = `<div class="vh-stk-toggle-row"><span>Sticker Sound</span><label class="tgl"><input type="checkbox" id="vhStkSoundChk" ${stickerSoundOn ? "checked" : ""}/><span class="tgl-slider"></span></label></div>`;
      $("vhStkSoundChk").onchange = e => { stickerSoundOn = e.target.checked; saveStickerState(); };
      return;
    }
    const pool = storeTab === "installed" ? installed : STICKER_PACKS.filter(p => !storeQuery || p.name.toLowerCase().includes(storeQuery.toLowerCase()));
    bodyEl.innerHTML = `
      ${storeTab === "search" ? `<input type="text" id="vhStickerSearchInput" class="vh-pop-search" placeholder="Search more stickers" value="${escapeHtml(storeQuery)}" style="margin-bottom:8px;" />` : ""}
      <div class="vh-stk-store-grid thin-scroll">
        ${pool.map(p => {
          const isInst = installedPackIds.includes(p.id);
          return `<div class="vh-stk-pack-card" title="${escapeHtml(p.name)}"><span class="badge">${p.type}</span><img src="${escapeHtml(p.cover)}" alt=""/><button type="button" class="${isInst ? "installed" : ""}" data-toggle-pack="${p.id}">${isInst ? "Uninstall" : "Install"}</button></div>`;
        }).join("")}
      </div>`;
    $("vhStickerSearchInput")?.addEventListener("input", e => { storeQuery = e.target.value; renderStickerPanel(); $("vhStickerSearchInput")?.focus(); });
    bodyEl.querySelectorAll("[data-toggle-pack]").forEach(b => {
      b.onclick = ev => {
        ev.stopPropagation();
        const pid = b.dataset.togglePack;
        if (installedPackIds.includes(pid)) installedPackIds = installedPackIds.filter(x => x !== pid);
        else { installedPackIds.push(pid); activeStickerView = pid; }
        saveStickerState();
        renderStickerPanel();
      };
    });
  };
  $("chatStickerPicker")?.addEventListener("click", e => e.stopPropagation());
  $("vhGifSearchPopover")?.addEventListener("click", e => e.stopPropagation());
  $("chatStickerBtn")?.addEventListener("click", e => {
    e.stopPropagation();
    storeOpen = false;
    vhToggleComposerPopover("chatStickerPicker", e.currentTarget);
    renderStickerPanel();
  });
  $("vhAddStickersBtn")?.addEventListener("click", () => { storeOpen = !storeOpen; renderStickerPanel(); });

  let gifMode = "gifs";
  const loadGifs = async (query = "comedy") => {
    const grid = $("vhGifGrid");
    if (!grid) return;
    grid.innerHTML = `<div style="grid-column:1/-1;text-align:center;color:#94a3b8;font-size:11.5px;padding:18px;">Loading ${gifMode === "stickers" ? "Stickers" : "GIFs"}...</div>`;
    let items = [];
    const q = gifMode === "stickers" ? `${query} sticker` : query;
    try {
      const r = await fetch(`https://g.tenor.com/v1/search?q=${encodeURIComponent(q)}&key=LIVDSRZULELA&limit=24`);
      const d = await r.json();
      items = (d?.results || []).map(x => ({ url: x.media?.[0]?.tinygif?.url || x.media?.[0]?.gif?.url, title: x.content_description || query })).filter(x => x.url);
    } catch {}
    if (!items.length) {
      items = [
        { url: GIPHY_TRENDING_GIF, title: "Trending GIF" },
        { url: GIPHY_TRENDING_STICKER, title: "Trending Sticker" },
        ...danceStickers.slice(0, 10)
      ];
    }
    grid.innerHTML = items.map((g, i) => `<button type="button" class="vh-gif-card" data-gif-idx="${i}" title="${escapeHtml(g.title || "GIF")}"><img src="${escapeHtml(g.url)}" alt=""/></button>`).join("");
    grid.querySelectorAll("[data-gif-idx]").forEach(btn => {
      btn.onclick = () => sendStickerUrl(items[Number(btn.dataset.gifIdx)].url);
    });
  };
  $("chatGifBtn")?.addEventListener("click", e => {
    e.stopPropagation();
    vhToggleComposerPopover("vhGifSearchPopover", e.currentTarget);
    loadGifs($("vhGifSearchInput")?.value.trim() || "comedy");
    $("vhTabGifs").onclick = () => { gifMode = "gifs"; $("vhTabGifs").classList.add("active"); $("vhTabStickers").classList.remove("active"); loadGifs($("vhGifSearchInput")?.value.trim() || "comedy"); };
    $("vhTabStickers").onclick = () => { gifMode = "stickers"; $("vhTabStickers").classList.add("active"); $("vhTabGifs").classList.remove("active"); loadGifs($("vhGifSearchInput")?.value.trim() || "comedy"); };
    $("vhGifSearchBtn").onclick = () => loadGifs($("vhGifSearchInput")?.value.trim() || "comedy");
    if ($("vhGifSearchInput")) {
      let gifT = null;
      $("vhGifSearchInput").oninput = ev => {
        clearTimeout(gifT);
        gifT = setTimeout(() => loadGifs(ev.target.value.trim() || "comedy"), 320);
      };
    }
  });
  $("chatPhotoBtn")?.addEventListener("click", e => { e.stopPropagation(); vhToggleComposerPopover("vhImageUploadPopover", e.currentTarget); });
  $("vhPickImgBtn")?.addEventListener("click", () => $("chatFileInput")?.click());
  $("vhSendImgBtn")?.addEventListener("click", () => { vhCloseComposerPopovers(); sendChat(); });
  $("chatInput")?.addEventListener("paste", async e => {
    const file = Array.from(e.clipboardData?.files || []).find(f => f.type.startsWith("image/"));
    if (file) { chatAttach = await resizeImage(file); renderAttachPreview(); }
  });
  $("chatInput")?.addEventListener("dragover", e => e.preventDefault());
  $("chatInput")?.addEventListener("drop", async e => {
    e.preventDefault();
    const file = Array.from(e.dataTransfer?.files || []).find(f => f.type.startsWith("image/"));
    if (file) { chatAttach = await resizeImage(file); renderAttachPreview(); }
  });
  let voiceRec = null, voiceChunks = [], voiceInt = null;
  const getVoiceLimitKey = () => `vh_voice_daily_${currentUser.uid || "guest"}_${new Date().toISOString().slice(0, 10)}`;
  const getVoiceCountToday = () => Number(localStorage.getItem(getVoiceLimitKey()) || "0");
  $("chatVoiceRecBtn")?.addEventListener("click", async () => {
    if (voiceRec && voiceRec.state === "recording") { voiceRec.stop(); return; }
    if (getVoiceCountToday() >= 10) {
      roomToast("Daily limit reached: You can send up to 10 voice messages per day.");
      return;
    }
    try {
      const st = await navigator.mediaDevices.getUserMedia({ audio: true });
      voiceChunks = [];
      voiceRec = new MediaRecorder(st);
      let secs = 30, elapsed = 0;
      const timerEl = $("chatVoiceTimer"), micBtn = $("chatVoiceRecBtn");
      if (timerEl) { timerEl.style.display = "inline"; timerEl.textContent = "0:30"; }
      micBtn?.classList.add("is-recording", "has-timer");
      voiceInt = setInterval(() => {
        secs--; elapsed++;
        if (timerEl) timerEl.textContent = `0:${String(secs).padStart(2, "0")}`;
        if (secs <= 0 && voiceRec?.state === "recording") voiceRec.stop();
      }, 1000);
      voiceRec.ondataavailable = ev => { if (ev.data.size) voiceChunks.push(ev.data); };
      voiceRec.onstop = () => {
        clearInterval(voiceInt);
        st.getTracks().forEach(t => t.stop());
        if (timerEl) timerEl.style.display = "none";
        micBtn?.classList.remove("is-recording", "has-timer");
        const durText = `0:${String(Math.max(1, elapsed)).padStart(2, "0")}`;
        const blob = new Blob(voiceChunks, { type: "audio/webm" });
        const reader = new FileReader();
        reader.onload = () => {
          if (typeof reader.result === "string") {
            try { localStorage.setItem(getVoiceLimitKey(), String(getVoiceCountToday() + 1)); } catch {}
            if (socket?.connected && currentRoomId) {
              socket.emit("chat-message", { roomId: currentRoomId, user: currentUser.name, text: "", audio: reader.result, audioDur: durText });
            } else {
              pushRoomMsg({ type: "user", socketId: socket?.id, uid: currentUser.uid, name: currentUser.name, img: currentUser.img, role: myRoleInRoom(), text: "", audio: reader.result, audioDur: durText });
            }
          }
        };
        reader.readAsDataURL(blob);
      };
      voiceRec.start();
    } catch (err) { roomToast("Microphone permission needed for voice message."); }
  });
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
    if (!e.target.closest("#tilePhotoPreview .tile-photo-preview-card, .strip-tile") && $("tilePhotoPreview")?.style.display === "flex") closeTilePhotoPreview();
    if (!e.target.closest("#learnerPopover") && !e.target.closest(".strip-gear")) $("learnerPopover")?.classList.remove("open");
    if (!e.target.closest("#statusPopover") && !e.target.closest("#my-strip-tile") && !e.target.closest("#emojiDockBtn") && !e.target.closest("#learnerPopover")) $("statusPopover")?.classList.remove("open");
    if (!e.target.closest("#vhHandPopover") && !e.target.closest("#raiseHandBtn")) $("vhHandPopover")?.classList.remove("open");
    if (!e.target.closest("#emojiPicker") && !e.target.closest("#emojiBtn")) { if ($("emojiPicker")) $("emojiPicker").style.display = "none"; }
    if (!e.target.closest("#chatStickerPicker, #chatStickerBtn, #vhAiBotPopover, #chatAiBtn, #vhAlarmPopover, #chatAlarmBtn, #vhImageUploadPopover, #chatPhotoBtn, #vhGifSearchPopover, #chatGifBtn")) vhCloseComposerPopovers();
  });
  document.addEventListener("keydown", e => { if (e.key === "Escape") { closeMinimizedLeavePopover(); vhCloseComposerPopovers(); closeLayoutModal(); closeModalById("vhGroupInfoModal"); closeModalById("vhRoomSettingsModal"); closeModalById("vhDeviceModal"); } });
  $("chatMessages")?.addEventListener("click", async e => {
    const report = e.target.closest("[data-report-uid]");
    if (report) {
      socket?.emit("report", { roomId: currentRoomId, targetUid: report.dataset.reportUid, targetName: report.dataset.reportName, text: "Reported from room chat" });
      roomToast(`Reported ${report.dataset.reportName || "member"}.`);
      return;
    }
    const reactToggle = e.target.closest("[data-rc-react]");
    if (reactToggle) {
      const i = Number(reactToggle.dataset.rcReact);
      openChatTranslateIdx = null;
      openChatReactIdx = openChatReactIdx === i ? null : i;
      renderRoomChat();
      return;
    }
    const pickEm = e.target.closest("[data-rc-pick-em], [data-rc-react-chip]");
    if (pickEm) {
      const i = Number(pickEm.dataset.rcPickEm ?? pickEm.dataset.rcReactChip);
      const em = pickEm.dataset.em;
      const msg = roomChatMsgs[i];
      if (msg && em) {
        openChatReactIdx = null;
        if (socket?.connected && msg.id) {
          socket.emit("chat-react", { roomId: currentRoomId, msgId: msg.id, emoji: em });
        } else {
          msg.reactions = msg.reactions || {};
          msg.reactions[em] = (msg.reactions[em] || 0) + 1;
          renderRoomChat();
        }
      }
      return;
    }
    const replyBtn = e.target.closest("[data-rc-reply]");
    if (replyBtn) {
      const msg = roomChatMsgs[Number(replyBtn.dataset.rcReply)];
      if (msg) setReplyTarget(msg);
      return;
    }
    const pmBtn = e.target.closest("[data-rc-pm]");
    if (pmBtn) {
      const msg = roomChatMsgs[Number(pmBtn.dataset.rcPm)];
      if (msg) openPmSession({ socketId: msg.socketId, uid: msg.uid || null, name: msg.name || "Member", img: msg.img || FALLBACK_IMG, role: msg.role || "Guest" });
      return;
    }
    const folBtn = e.target.closest("[data-rc-fol]");
    if (folBtn) {
      const msg = roomChatMsgs[Number(folBtn.dataset.rcFol)];
      if (!msg?.uid) return;
      if (!currentUser.uid) { roomToast("Please sign in to follow users."); return; }
      if (myFollowing.some(f => f.uid === msg.uid)) await unfollowUser(msg.uid);
      else await followUser({ uid: msg.uid, name: msg.name, img: msg.img });
      renderRoomChat();
      return;
    }
    const trBtn = e.target.closest("[data-rc-tr]");
    if (trBtn) {
      const i = Number(trBtn.dataset.rcTr);
      openChatReactIdx = null;
      openChatTranslateIdx = openChatTranslateIdx === i ? null : i;
      renderRoomChat();
      return;
    }
    const trLang = e.target.closest("[data-rc-tr-lang]");
    if (trLang) {
      const i = Number(trLang.dataset.rcTrLang), lang = trLang.dataset.lang;
      const msg = roomChatMsgs[i];
      if (!msg?.text) return;
      openChatTranslateIdx = null;
      msg.translatedText = "Translating...";
      renderRoomChat();
      try {
        const res = await fetch(`https://translate.googleapis.com/translate_a/single?client=gtx&sl=auto&tl=${encodeURIComponent(lang)}&dt=t&q=${encodeURIComponent(msg.text)}`);
        const data = await res.json();
        const out = Array.isArray(data?.[0]) ? data[0].map(x => x[0]).join("") : "";
        msg.translatedText = out ? `[${lang.toUpperCase()}] ${out}` : "Translation unavailable";
      } catch (err) {
        msg.translatedText = `[${lang.toUpperCase()}] ${msg.text}`;
      }
      renderRoomChat();
    }
  });
  document.querySelectorAll("[data-room-social-tab]").forEach(b => b.addEventListener("click", () => setRoomSocialView(b.dataset.roomSocialTab)));
  document.querySelectorAll('input[name="roomSocialFilter"]').forEach(r => r.addEventListener("change", () => { roomShowingFollowersMode = false; $("roomFollowersBtn")?.classList.remove("active"); document.querySelector("#roomSocialPeople .social-filter-row")?.classList.remove("followers-active"); roomSocialFilter = r.value; renderRoomSocial(); }));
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
  $("roomUnfollowYes")?.addEventListener("click", async () => { const uid = roomPendingUnfollowUid, fUser = roomPendingFollowUser; roomPendingUnfollowUid = null; roomPendingFollowUser = null; $("roomUnfollowBar")?.classList.remove("is-follow"); $("roomUnfollowBar").style.display = "none"; if (fUser) await followUser(fUser); else if (uid) await unfollowUser(uid); });
  $("roomUnfollowNo")?.addEventListener("click", () => { roomPendingUnfollowUid = null; roomPendingFollowUser = null; $("roomUnfollowBar")?.classList.remove("is-follow"); $("roomUnfollowBar").style.display = "none"; renderRoomSocial(); });
  $("roomSocialList")?.addEventListener("click", e => {
    const mail = e.target.closest("[data-room-mail-uid]");
    if (mail) {
      const row = mail.closest(".social-item")?.querySelector("[data-room-pm]");
      if (row) seatRoomSocialDm(row);
      return;
    }
    const follow = e.target.closest("[data-follow-uid]");
    if (follow) {
      roomPendingUnfollowUid = null;
      roomPendingFollowUser = { uid: follow.dataset.followUid, name: follow.dataset.followName, img: follow.dataset.followImg };
      $("roomUnfollowBar")?.classList.add("is-follow");
      $("roomUnfollowYes").textContent = "Follow";
      $("roomUnfollowText").textContent = `Confirm to follow ${roomPendingFollowUser.name || "user"}?`;
      $("roomUnfollowBar").style.display = "flex";
      renderRoomSocial();
      return;
    }
    const pin = e.target.closest("[data-room-pin]"); if (pin) { togglePinFriend(pin.dataset.roomPin); return; }
    const preview = e.target.closest("[data-preview-room]"); if (preview) { openRoomPreviewModal(preview.dataset.previewRoom); return; }
    const unf = e.target.closest("[data-room-unfollow]"); if (unf) { roomPendingFollowUser = null; roomPendingUnfollowUid = unf.dataset.roomUnfollow; $("roomUnfollowBar")?.classList.remove("is-follow"); $("roomUnfollowYes").textContent = "Unfollow"; $("roomUnfollowText").textContent = `Unfollow ${unf.dataset.roomUnfollowName || "user"}?`; $("roomUnfollowBar").style.display = "flex"; renderRoomSocial(); return; }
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
  document.querySelectorAll("[data-rsm-tab]").forEach(b => b.addEventListener("click", () => openRoomSettingsModal(b.dataset.rsmTab)));
  document.querySelectorAll("[data-dev-tab]").forEach(b => b.addEventListener("click", () => openDeviceSettingsModal(b.dataset.devTab)));
  document.querySelectorAll("[data-perm-kind]").forEach(btn => btn.addEventListener("click", () => {
    const kind = btn.dataset.permKind, role = btn.dataset.permRole;
    const nextOn = !btn.classList.contains("on");
    if (role === "all") {
      syncRsmPermGrid(kind, nextOn ? { all: true, owner: false, co: false, guest: false } : { all: false, owner: false, co: false, guest: false });
    } else {
      btn.classList.toggle("on", nextOn);
      btn.textContent = nextOn ? "Enabled" : "Disabled";
      const allBtn = document.querySelector(`[data-perm-kind="${kind}"][data-perm-role="all"]`);
      if (allBtn) { allBtn.classList.remove("on"); allBtn.textContent = "Disabled"; }
    }
  }));
  document.querySelectorAll(".vh-ext-pill").forEach(btn => btn.addEventListener("click", () => btn.classList.toggle("on")));
  $("rsmPreviewWelcomeBtn")?.addEventListener("click", () => {
    const txt = ($("rsmWelcomeInput")?.value || "").replace(/\[username\]/gi, currentUser.name || "Guest");
    roomToast(txt || "No welcome message set.");
  });
  $("rsmUpdateBtn")?.addEventListener("click", () => {
    const r = currentRoom();
    roomSettings.welcomeMsg = $("rsmWelcomeInput")?.value || "";
    roomSettings.roomKey = $("rsmRoomKeyInput")?.value || "761819";
    roomSettings.shareKeyCo = Boolean($("rsmShareKeyCo")?.checked);
    roomSettings.autoApprove = Boolean($("rsmAutoApprove")?.checked);
    saveRoomSettings();
    const extMap = { emojis: "emojiBtn", stickers: "chatStickerBtn", gifs: "chatGifBtn", images: "chatPhotoBtn", ai: "chatAiBtn" };
    Object.entries(extMap).forEach(([k, id]) => {
      const btn = document.querySelector(`[data-app-ext="${k}"]`);
      if ($(id) && btn) $(id).style.display = btn.classList.contains("on") ? "" : "none";
    });
    if (r && currentUser.uid && r.ownerUid === currentUser.uid) {
      const readRoles = kind => ({
        all: Boolean(document.querySelector(`[data-perm-kind="${kind}"][data-perm-role="all"]`)?.classList.contains("on")),
        owner: Boolean(document.querySelector(`[data-perm-kind="${kind}"][data-perm-role="owner"]`)?.classList.contains("on")),
        co: Boolean(document.querySelector(`[data-perm-kind="${kind}"][data-perm-role="co"]`)?.classList.contains("on")),
        guest: Boolean(document.querySelector(`[data-perm-kind="${kind}"][data-perm-role="guest"]`)?.classList.contains("on"))
      });
      const toPermStr = o => o.all ? "all" : (o.owner && o.co && !o.guest) ? "roles" : (o.owner && !o.co && !o.guest) ? "owner" : "none";
      r.micRoles = readRoles("mic");
      r.camRoles = readRoles("cam");
      r.micPerm = toPermStr(r.micRoles);
      r.camPerm = toPermStr(r.camRoles);
      enforceRoomMediaPerms(r);
      socket?.emit("update-room", { id: r.id, actorUid: currentUser.uid, micPerm: r.micPerm, camPerm: r.camPerm, micRoles: r.micRoles, camRoles: r.camRoles, welcomeMsg: roomSettings.welcomeMsg, roomKey: roomSettings.roomKey, autoApprove: roomSettings.autoApprove });
      renderRooms();
    }
    closeModalById("vhRoomSettingsModal");
    roomToast("Room settings updated");
  });
  $("devResetMicBtn")?.addEventListener("click", () => { roomSettings.micDeviceId = ""; saveRoomSettings(); if ($("rsMicDevice")) $("rsMicDevice").value = ""; applyMicSettings(); roomToast("Microphone reset to default"); });
  $("devResetCamBtn")?.addEventListener("click", () => { roomSettings.camDeviceId = ""; saveRoomSettings(); if ($("rsCamDevice")) $("rsCamDevice").value = ""; roomToast("Camera reset to default"); });
  $("devResetSpkBtn")?.addEventListener("click", () => { roomSettings.spkDeviceId = ""; saveRoomSettings(); if ($("rsSpkDevice")) $("rsSpkDevice").value = ""; roomToast("Speaker reset to default"); });
  $("devFeedbackVol")?.addEventListener("input", e => {
    const v = Number(e.target.value);
    if (monitorGain) monitorGain.gain.value = v / 100;
    const b = $("devFeedbackMuteBtn");
    if (b) { b.classList.toggle("muted", v === 0); b.textContent = v === 0 ? "🔇" : "🔊"; }
  });
  $("devFeedbackMuteBtn")?.addEventListener("click", () => {
    const sl = $("devFeedbackVol"), cur = Number(sl?.value || 0), next = cur > 0 ? 0 : 75;
    if (sl) sl.value = String(next);
    if (monitorGain) monitorGain.gain.value = next / 100;
    $("devFeedbackMuteBtn").classList.toggle("muted", next === 0);
    $("devFeedbackMuteBtn").textContent = next === 0 ? "🔇" : "🔊";
  });
  $("devSpkVol")?.addEventListener("input", e => {
    const v = Number(e.target.value);
    if (masterGain && !isDeafened) masterGain.gain.value = v / 100;
    const b = $("devSpkMuteBtn");
    if (b) { b.classList.toggle("muted", v === 0); b.textContent = v === 0 ? "🔇" : "🔊"; }
  });
  $("devSpkMuteBtn")?.addEventListener("click", () => {
    const sl = $("devSpkVol"), cur = Number(sl?.value || 0), next = cur > 0 ? 0 : 100;
    if (sl) sl.value = String(next);
    if (masterGain && !isDeafened) masterGain.gain.value = next / 100;
    $("devSpkMuteBtn").classList.toggle("muted", next === 0);
    $("devSpkMuteBtn").textContent = next === 0 ? "🔇" : "🔊";
  });
  ["vhGroupInfoModal", "vhRoomSettingsModal", "vhDeviceModal"].forEach(id => {
    $(id)?.addEventListener("click", e => { if (e.target === $(id)) closeModalById(id); });
  });
  ["setJoinMsg", "setLeaveMsg", "setSystemMsg", "setMyVoice", "setPartVoice", "setJoinSound", "setLeaveSound", "setAec", "setKrisp", "setAgc"].forEach(id => {
    const map = { setJoinMsg: "chatJoin", setLeaveMsg: "chatLeave", setSystemMsg: "chatSystem", setMyVoice: "myVoice", setPartVoice: "partVoice", setJoinSound: "joinSound", setLeaveSound: "leaveSound", setAec: "aec", setKrisp: "krisp", setAgc: "agc" };
    $(id)?.addEventListener("change", e => {
      roomSettings[map[id]] = Boolean(e.target.checked);
      saveRoomSettings();
      if (id === "setMyVoice" && monitorGain) monitorGain.gain.value = roomSettings.myVoice ? 0.9 : 0;
      if (id === "setPartVoice" && masterGain) masterGain.gain.value = (roomSettings.partVoice && !isDeafened) ? 1 : 0;
      if (["setAec", "setKrisp", "setAgc"].includes(id)) applyMicSettings();
    });
  });
  $("rsMicDevice")?.addEventListener("change", e => { roomSettings.micDeviceId = e.target.value; saveRoomSettings(); applyMicSettings(); });
  $("rsCamDevice")?.addEventListener("change", e => { roomSettings.camDeviceId = e.target.value; saveRoomSettings(); });
  $("rsSpkDevice")?.addEventListener("change", e => { roomSettings.spkDeviceId = e.target.value; saveRoomSettings(); });
  $("applyLayoutBtn")?.addEventListener("click", applyLayout);
  document.querySelectorAll('input[name="layoutPos"], input[name="layoutArr"]').forEach(r => r.addEventListener("change", renderLayoutPreview));
  $("layoutModal")?.addEventListener("click", e => { if (e.target === $("layoutModal")) closeLayoutModal(); });
  $("blockCancelBtn")?.addEventListener("click", () => { pendingBlock = null; $("blockConfirmModal").classList.remove("show"); });
  $("blockOkBtn")?.addEventListener("click", () => { if (pendingBlock) setBlocked(pendingBlock.uid, pendingBlock.name, true); pendingBlock = null; $("blockConfirmModal").classList.remove("show"); });
  $("verifiedUpgradeBtn")?.addEventListener("click", () => { closeModalById("verifiedModal"); openPremiumModal(); });
  $("roomConfirmCancelBtn")?.addEventListener("click", () => { roomConfirmCb = null; $("roomConfirmModal").classList.remove("show"); });
  $("roomConfirmOkBtn")?.addEventListener("click", () => { const cb = roomConfirmCb; roomConfirmCb = null; $("roomConfirmModal").classList.remove("show"); cb?.(); });
  window.addEventListener("resize", () => { closeMinimizedLeavePopover(); updateStageLayout(); });
  syncDeafenUi(); syncSettingsToggles();
}
