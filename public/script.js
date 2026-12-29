// === Single-Tab Conflict Guard ===
const TAB_ID = "vh_" + Date.now() + "_" + Math.random().toString(36).slice(2);
try { localStorage.setItem("vh_active_tab", TAB_ID); } catch (e) {}

// ============================================================================
// >>> RAZORPAY KEY PLACEHOLDER (Optional if using Render Env Variables) <<<
const RAZORPAY_PUBLIC_KEY_ID = /* >>> RAZORPAY_KEY_ID_START <<< */ "rzp_test_REPLACE_HERE" /* >>> RAZORPAY_KEY_ID_END <<< */;
// >>> PAYPAL CLIENT ID PLACEHOLDER (Optional if using Render Env Variables) <<<
const PAYPAL_PUBLIC_CLIENT_ID = /* >>> PAYPAL_CLIENT_ID_START <<< */ "sb_REPLACE_PAYPAL_CLIENT_ID_HERE" /* >>> PAYPAL_CLIENT_ID_END <<< */;
// ============================================================================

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

let rooms = [
  { id: 1, isPermanent: true, owner: "VoiceHub Admin", ownerUid: "admin", ownerImg: "[https://i.pravatar.cc/120?img=12](https://i.pravatar.cc/120?img=12)", createdAt: Date.now(), language: "Tamil", level: "Any Level", topic: "Live Tamil Voice Practice", maxUsers: 0, members: [] },
  { id: 2, isPermanent: true, owner: "VoiceHub Admin", ownerUid: "admin", ownerImg: "[https://i.pravatar.cc/120?img=11](https://i.pravatar.cc/120?img=11)", createdAt: Date.now(), language: "English", level: "Any Level", topic: "Live English Voice Practice", maxUsers: 0, members: [] },
  { id: 3, isPermanent: true, owner: "VoiceHub Admin", ownerUid: "admin", ownerImg: "[https://i.pravatar.cc/120?img=33](https://i.pravatar.cc/120?img=33)", createdAt: Date.now(), language: "Hindi", level: "Any Level", topic: "Live Hindi Voice Practice", maxUsers: 0, members: [] }
];

let selectedLang = "All";
let searchChips = [];
let searchQuery = "";
let showFullRooms = true;
let notifEnabled = true;
let selectedPlan = "supporter";

// Moderation & Magic Tools state
const roomRoles = {}; // uid -> "Owner" | "Co-Owner" | "Guest"
const blockedUsers = new Set();
const kickedUsers = new Set();
let magicMicEnabled = false;
let magicCamEnabled = false;
let ipShieldEnabled = true;
let activeDmPeer = null; // { uid, name }

let currentUser = { uid: null, name: "Guest", email: "", initials: "GU", img: "[https://i.pravatar.cc/120?img=11](https://i.pravatar.cc/120?img=11)" };
let myFollowing = [];
let myFollowers = [];
let onlineUsersMap = {}; // uid -> lastSeenMs
let socialFilter = "all";
let socialSearch = "";
let friendsChatMsgs = [];
let unsubscribeFriendsChat = null;
let unsubscribeUsersPresence = null;

let currentRoomId = null;
let activeSpotlightKey = null;
let myYtVideo = null;
let localStream = null;
let localVideoStream = null;
let screenStream = null;
let isCamOn = false;
let isScreenSharing = false;
let audioCtx = null, analyser = null, meterAnim = null;
const peerConnections = {}, remoteVideoStreams = {};

const $ = (id) => document.getElementById(id);

let auth = null, db = null, provider = null, socket = null;
try {
  if (typeof firebase !== "undefined" && firebase.auth) {
    auth = firebase.auth();
    provider = new firebase.auth.GoogleAuthProvider();
  }
  if (typeof firebase !== "undefined" && firebase.firestore) db = firebase.firestore();
} catch (err) { console.error("Firebase init error:", err); }

try {
  if (typeof io !== "undefined") socket = io({ reconnection: true, reconnectionDelay: 2000, reconnectionDelayMax: 8000 });
} catch (err) { console.error("Socket init error:", err); }

window.addEventListener("storage", (e) => {
  if (e.key === "vh_active_tab" && e.newValue && e.newValue !== TAB_ID) {
    if (socket) socket.disconnect();
    alert("VoiceHub is active in another tab. This tab has been disconnected to prevent audio echo.");
  }
});

// ===== Docs / MacBook Paper Modal =====
const DOC_CONTENT = {
  app: {
    title: "VoiceHub App (PWA)",
    html: "<p>Install VoiceHub from your browser menu (<strong>Add to Home Screen / Install App</strong>) for quick access. Native mobile builds can be wrapped later.</p>"
  },
  privacy: {
    title: "Privacy Policy",
    html: "<p>Google sign-in stores basic profile details (Name, Email, Avatar, Followers/Following) in Firestore. Voice and video streams are peer-to-peer via WebRTC.</p>"
  },
  contact: {
    title: "Contact Us",
    html: "<p>Support &amp; moderation inquiries: <strong>support@voicehub.local</strong> (update with your verified domain email before launch).</p>"
  },
  about: {
    title: "About Us",
    html: "<p>VoiceHub is a community platform for practicing spoken languages across India and global rooms with live audio, video, and shared media.</p>"
  },
  community: {
    title: "Community Guidelines",
    html: "<p>Be respectful, avoid spam or hate speech, and use Mod / Block / Kick controls responsibly inside rooms.</p>"
  }
};
function openDocModal(key) {
  const doc = DOC_CONTENT[key] || DOC_CONTENT.about;
  if ($("docModalTitle")) $("docModalTitle").textContent = doc.title;
  if ($("docModalBody")) $("docModalBody").innerHTML = doc.html;
  $("docModal")?.classList.add("show");
}
function closeDocModal() { $("docModal")?.classList.remove("show"); }

// ===== Search Chips =====
function renderSearchChips() {
  const box = $("searchChips");
  if (!box) return;
  box.innerHTML = searchChips.map((chip, idx) => `
    <span class="search-chip">${chip}<button type="button" onclick="removeSearchChip(${idx})">×</button></span>
  `).join("");
}
function addSearchChip(val) {
  const clean = (val || "").trim();
  if (!clean) return;
  if (!searchChips.includes(clean)) searchChips.push(clean);
  if ($("searchInput")) $("searchInput").value = "";
  searchQuery = "";
  renderSearchChips();
  renderRooms();
}
function removeSearchChip(idx) {
  searchChips.splice(idx, 1);
  renderSearchChips();
  renderRooms();
}

// ===== User Profile Popover (Lobby & Room) =====
function openMemberProfilePopover(event, member) {
  event.stopPropagation();
  const pop = $("userProfilePopover");
  if (!pop || !member) return;
  const uidShort = member.uid ? String(member.uid).slice(0, 12).toUpperCase() : "GUEST";
  const isFollowing = myFollowing.some(f => f.uid === member.uid);
  const role = roomRoles[member.uid] || "Guest";
  pop.innerHTML = `
    <div class="rip-header">
      <img src="${member.img || '[https://i.pravatar.cc/120?img=11](https://i.pravatar.cc/120?img=11)'}" class="rip-avatar" onerror="this.src='[https://i.pravatar.cc/120?img=11](https://i.pravatar.cc/120?img=11)'" />
      <div style="overflow:hidden;">
        <div class="rip-owner-name">${member.name || member.initials || "User"}</div>
        <div class="rip-owner-sub">ID: ${uidShort} • ${role}</div>
      </div>
    </div>
    <div class="rip-row"><span>Followers:</span><strong>${member.followersCount ?? 0}</strong></div>
    <div class="rip-row"><span>Friends:</span><strong>${member.friendsCount ?? 0}</strong></div>
    <div class="rip-row"><span>Following:</span><strong>${member.followingCount ?? 0}</strong></div>
    <div class="pop-actions-row">
      <button type="button" class="btn-report-sm" onclick="reportAndBlockUser('${member.uid || member.name}')">Report / Block</button>
      <button type="button" class="btn-follow-sm" id="popFollowBtn">${isFollowing ? "Following" : "+ Follow"}</button>
    </div>
  `;
  const rect = event.currentTarget.getBoundingClientRect();
  let top = rect.bottom + 8, left = rect.left;
  if (left + 290 > window.innerWidth) left = window.innerWidth - 295;
  if (left < 10) left = 10;
  pop.style.top = `${top}px`; pop.style.left = `${left}px`; pop.classList.add("open");
  if ($("popFollowBtn")) {
    $("popFollowBtn").onclick = async () => {
      await followUser(member);
      $("popFollowBtn").textContent = "Following";
    };
  }
}
function reportAndBlockUser(id) {
  if (!id) return;
  blockedUsers.add(String(id));
  $("userProfilePopover")?.classList.remove("open");
  sendQuickNote(`Added ${id} to Block List.`);
}

// ===== Premium / Razorpay & PayPal =====
function openPremiumModal() { $("profileDropdown")?.classList.remove("open"); $("premiumModal")?.classList.add("show"); }
function closePremiumModal() { $("premiumModal")?.classList.remove("show"); }
function selectPlan(plan) {
  selectedPlan = plan;
  $("planSupporterBtn")?.classList.toggle("active", plan === "supporter");
  $("planPlusBtn")?.classList.toggle("active", plan === "plus");
}
function setPaymentStatus(msg, isError = false) {
  const box = $("paymentStatusBox");
  if (!box) return;
  box.style.color = isError ? "#fca5a5" : "#fde68a";
  box.textContent = msg;
}
async function startRazorpayCheckout() {
  const targetType = $("upgradeTargetSelect")?.value || "self";
  setPaymentStatus("Creating Razorpay order on server...");
  try {
    const res = await fetch("/api/razorpay/create-order", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ plan: selectedPlan, uid: currentUser.uid, targetType })
    });
    const data = await res.json();
    if (!res.ok || !data.configured) {
      setPaymentStatus(data.message || "Add Razorpay keys in Render Environment to activate live checkout.", true);
      return;
    }
    const rzp = new Razorpay({
      key: data.keyId || RAZORPAY_PUBLIC_KEY_ID,
      amount: data.order.amount,
      currency: data.order.currency,
      name: "VoiceHub",
      description: `${selectedPlan === "plus" ? "Supporter Plus" : "Supporter"} (30 Days)`,
      order_id: data.order.id,
      prefill: { name: currentUser.name, email: currentUser.email },
      handler: async function (response) {
        setPaymentStatus(`Payment captured (${response.razorpay_payment_id}). Verifying via webhook...`);
        if (db && currentUser.uid && targetType === "self") {
          await db.collection("users").doc(currentUser.uid).set({
            isSupporter: true, supporterPlan: selectedPlan, paymentGateway: "razorpay",
            supporterExpiry: Date.now() + 30 * 24 * 60 * 60 * 1000
          }, { merge: true });
        }
      }
    });
    rzp.open();
  } catch (err) {
    setPaymentStatus("Could not reach Razorpay order endpoint.", true);
  }
}
async function startPaypalCheckout() {
  const hasLocalKey = !PAYPAL_PUBLIC_CLIENT_ID.includes("REPLACE_");
  let serverConfigured = false;
  try { const res = await fetch("/api/paypal/config"); const cfg = await res.json(); serverConfigured = !!cfg.configured; } catch (e) {}
  if (!hasLocalKey && !serverConfigured) {
    setPaymentStatus("PayPal Client ID not added yet. Add PAYPAL_CLIENT_ID in Render Environment or script.js marker.", true);
    return;
  }
  setPaymentStatus(`PayPal ready for ${selectedPlan === "plus" ? "$10" : "$5"} (30 days).`);
}

// ===== Room Apps & Tools (Krisp Magic Mic, Roles, Kick/Block, DM) =====
function openRoomAppPanel(kind) {
  if ($("appsGridMenu")) $("appsGridMenu").style.display = "none";
  if ($("ytSearchContainer")) $("ytSearchContainer").style.display = "none";
  const panel = $("appSubpanel"), title = $("appSubpanelTitle"), body = $("appSubpanelBody");
  if (!panel || !title || !body) return;
  panel.style.display = "flex";
  const labels = {
    spotify: "Spotify (Embed Link)",
    whiteboard: "Whiteboard",
    document: "Shared Document",
    streaming: "Live Streaming",
    games: "Video Game Party",
    watchparty: "Watch Party"
  };
  title.textContent = labels[kind] || "App";
  body.innerHTML = `<div class="chat-msg system">${title.textContent} ready inside room. Use Screen Share or YouTube for live sync.</div>`;
}
function closeRoomAppSubpanel() {
  if ($("appSubpanel")) $("appSubpanel").style.display = "none";
  if ($("ytSearchContainer")) $("ytSearchContainer").style.display = "none";
  if ($("appsGridMenu")) $("appsGridMenu").style.display = "block";
}
async function toggleMagicMic() {
  magicMicEnabled = !magicMicEnabled;
  $("magicMicTile")?.classList.toggle("active-tool", magicMicEnabled);
  if ($("magicMicLabel")) $("magicMicLabel").textContent = magicMicEnabled ? "Krisp ON" : "Magic Mic";
  if (localStream) {
    try {
      localStream.getTracks().forEach(t => t.stop());
      localStream = await navigator.mediaDevices.getUserMedia({
        audio: { echoCancellation: true, noiseSuppression: true, autoGainControl: magicMicEnabled }
      });
      Object.values(peerConnections).forEach(pc => {
        const sender = pc.getSenders().find(s => s.track && s.track.kind === "audio");
        if (sender && localStream.getAudioTracks()[0]) sender.replaceTrack(localStream.getAudioTracks()[0]);
      });
    } catch (e) {}
  }
}
function toggleMagicCamera() {
  magicCamEnabled = !magicCamEnabled;
  $("magicCamTile")?.classList.toggle("active-tool", magicCamEnabled);
  if ($("spotlightLiveVideo")) $("spotlightLiveVideo").style.filter = magicCamEnabled ? "contrast(1.12) saturate(1.2) brightness(1.06)" : "none";
}
function toggleIpShield() {
  ipShieldEnabled = !ipShieldEnabled;
  $("ipShieldTile")?.classList.toggle("active-tool", ipShieldEnabled);
}
function openModerationTab(mode) {
  if ($("appsGridMenu")) $("appsGridMenu").style.display = "none";
  if ($("ytSearchContainer")) $("ytSearchContainer").style.display = "none";
  const panel = $("appSubpanel"), title = $("appSubpanelTitle"), body = $("appSubpanelBody");
  if (!panel || !title || !body) return;
  panel.style.display = "flex";
  const room = rooms.find(r => String(r.id) === String(currentRoomId));
  const members = room?.members || [];
  if (mode === "mod") {
    title.textContent = "Mod List (Owner / Co-Owner / Guest)";
    body.innerHTML = members.length ? members.map(m => {
      const id = m.uid || m.socketId;
      const cur = roomRoles[id] || (id === room?.ownerUid ? "Owner" : "Guest");
      return `<div class="mod-row"><span>${m.name}</span><select onchange="setMemberRole('${id}', this.value)"><option ${cur==="Owner"?"selected":""}>Owner</option><option ${cur==="Co-Owner"?"selected":""}>Co-Owner</option><option ${cur==="Guest"?"selected":""}>Guest</option></select></div>`;
    }).join("") : `<div class="chat-msg system">No active members in room.</div>`;
  } else if (mode === "block") {
    title.textContent = "Block List";
    const arr = Array.from(blockedUsers);
    body.innerHTML = arr.length ? arr.map(u => `<div class="mod-row"><span>${u}</span><button type="button" onclick="unblockUser('${u}')">Unblock</button></div>`).join("") : `<div class="chat-msg system">Block list is empty.</div>`;
  } else {
    title.textContent = "Kick List";
    body.innerHTML = members.length ? members.map(m => {
      const id = m.uid || m.socketId;
      return `<div class="mod-row"><span>${m.name}</span><button type="button" onclick="kickMemberFromRoom('${id}','${m.name}')">Kick</button></div>`;
    }).join("") : `<div class="chat-msg system">No members to kick.</div>`;
  }
}
function setMemberRole(id, role) { roomRoles[id] = role; }
function unblockUser(id) { blockedUsers.delete(id); openModerationTab("block"); }
function kickMemberFromRoom(id, name) { kickedUsers.add(id); sendQuickNote(`${name} was kicked from room.`); openModerationTab("kick"); }
function startPrivateDm(uid, name) {
  activeDmPeer = { uid, name };
  switchRoomSidebar("chat");
  if ($("dmBanner")) $("dmBanner").style.display = "flex";
  if ($("dmTargetLabel")) $("dmTargetLabel").textContent = `Private DM: ${name}`;
}
function clearDmTarget() {
  activeDmPeer = null;
  if ($("dmBanner")) $("dmBanner").style.display = "none";
}

// ===== YouTube & Helpers =====
function extractYouTubeId(url) {
  if (!url) return null;
  const match = url.match(/(?:v=|youtu\.be\/|embed\/)([a-zA-Z0-9_-]{11})/);
  return match ? match[1] : (/^[a-zA-Z0-9_-]{11}$/.test(url.trim()) ? url.trim() : null);
}
function sendYTCommand(func, args = []) {
  const iframe = $("yt-iframe");
  if (iframe?.contentWindow) iframe.contentWindow.postMessage(JSON.stringify({ event: "command", func, args }), "*");
}
function formatTime(ts) { return ts ? new Date(ts).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }) : "Just now"; }
function resetSpotlightHint() {
  activeSpotlightKey = null;
  document.querySelectorAll(".strip-tile").forEach(t => t.classList.remove("selected"));
  if ($("spotlightArea")) $("spotlightArea").innerHTML = `<p class="spotlight-hint">Click any profile below to view photo, video, or YouTube stream</p>`;
}
function openRoomPopover(event, id) {
  event.stopPropagation();
  const pop = $("roomInfoPopover"), r = rooms.find(x => String(x.id) === String(id));
  if (!pop || !r) return;
  const limitText = (!r.maxUsers || Number(r.maxUsers) === 0) ? "Unlimited" : `${r.members.length} / ${r.maxUsers}`;
  pop.innerHTML = `<div class="rip-header"><img src="${r.ownerImg || '[https://i.pravatar.cc/120?img=11](https://i.pravatar.cc/120?img=11)'}" class="rip-avatar" /><div style="overflow:hidden;"><div class="rip-owner-name">${r.owner || "VoiceHub Admin"}</div><div class="rip-owner-sub">Room Creator</div></div></div><div class="rip-row"><span>Language:</span><strong>${r.language}</strong></div><div class="rip-row"><span>Level:</span><strong>${r.level}</strong></div><div class="rip-row"><span>Capacity:</span><strong>${limitText}</strong></div><div class="rip-row"><span>Created:</span><strong>${formatTime(r.createdAt)}</strong></div>`;
  const rect = event.currentTarget.getBoundingClientRect();
  pop.style.top = `${Math.min(window.innerHeight - 190, rect.bottom + 8)}px`;
  pop.style.left = `${Math.max(12, rect.right - 280)}px`;
  pop.classList.add("open");
}
function openActiveRoomPopover(event) { if (currentRoomId) openRoomPopover(event, currentRoomId); }
function openYoutubeSearch() {
  if ($("appsGridMenu")) $("appsGridMenu").style.display = "none";
  if ($("appSubpanel")) $("appSubpanel").style.display = "none";
  if ($("ytSearchContainer")) $("ytSearchContainer").style.display = "flex";
  $("ytSearchInput")?.focus();
}
function playYoutubeAsStream(video) {
  myYtVideo = video;
  if ($("stopYtBtn")) $("stopYtBtn").style.display = "flex";
  showYoutubeInSpotlight(video, currentUser.name);
  if (socket && currentRoomId) {
    socket.emit("yt-stream-update", { roomId: currentRoomId, video });
    socket.emit("yt-sync", { roomId: currentRoomId, action: "load", videoId: video.videoId });
  }
}
function stopMyYoutubeStream() {
  myYtVideo = null;
  if ($("stopYtBtn")) $("stopYtBtn").style.display = "none";
  resetSpotlightHint();
  if (socket && currentRoomId) {
    socket.emit("yt-stream-update", { roomId: currentRoomId, video: null });
    socket.emit("yt-sync", { roomId: currentRoomId, action: "stop" });
  }
}
function showYoutubeInSpotlight(video, streamerName) {
  const area = $("spotlightArea");
  if (!area || !video?.videoId) return;
  area.innerHTML = `<iframe id="yt-iframe" class="spotlight-yt-frame" src="[https://www.youtube-nocookie.com/embed/$](https://www.youtube-nocookie.com/embed/$){video.videoId}?enablejsapi=1&autoplay=1&rel=0" allow="autoplay; encrypted-media; picture-in-picture" allowfullscreen></iframe><div style="font-size:13px; color:#f87171; font-weight:600;">${streamerName} is playing: ${video.title || "YouTube Video"}</div>`;
}

// ===== Presence & Social / DM =====
function isUserOnline(uid) {
  const last = onlineUsersMap[uid];
  return typeof last === "number" && (Date.now() - last) < 120000;
}
function startPresenceListener() {
  if (!db) return;
  if (unsubscribeUsersPresence) unsubscribeUsersPresence();
  unsubscribeUsersPresence = db.collection("users").limit(100).onSnapshot((snap) => {
    const map = {};
    snap.forEach(doc => {
      const d = doc.data();
      if (d.lastSeen?.toMillis) map[doc.id] = d.lastSeen.toMillis();
    });
    onlineUsersMap = map;
    renderSocialList();
    renderRoomFriends();
  }, () => {});
}
function getMutualFriends() { return myFollowing.filter(f => myFollowers.includes(f.uid)); }
function updateProfileStats() {
  if ($("pdFollowers")) $("pdFollowers").textContent = myFollowers.length;
  if ($("pdFriends")) $("pdFriends").textContent = getMutualFriends().length;
  if ($("pdFollowing")) $("pdFollowing").textContent = myFollowing.length;
}
function startFriendsChatListener() {
  if (!db) return;
  if (unsubscribeFriendsChat) unsubscribeFriendsChat();
  unsubscribeFriendsChat = db.collection("friendsChat").orderBy("createdAt", "asc").limitToLast(80).onSnapshot((snap) => {
    friendsChatMsgs = snap.docs.map(d => d.data());
    renderSocialChat();
  }, (err) => console.error("Friends chat error:", err));
}
function renderSocialList() {
  const el = $("socialListContainer"); if (!el) return;
  if (!currentUser.uid) { el.innerHTML = `<div class="empty-hint-box">Please Sign in with Google to view your Following &amp; Friends list.</div>`; return; }
  const mutual = getMutualFriends();
  let list = socialFilter === "friends" ? mutual : socialFilter === "following" ? myFollowing.filter(f => !myFollowers.includes(f.uid)) : myFollowing;
  if (socialSearch) list = list.filter(u => (u.name || "").toLowerCase().includes(socialSearch));
  if (!list.length) {
    el.innerHTML = socialFilter === "friends"
      ? `<div class="empty-hint-box">You have no one in your friend list.<strong>To be friend with someone, both of you must be following each other.</strong></div>`
      : `<div class="empty-hint-box">No users found here yet.</div>`;
    return;
  }
  el.innerHTML = list.map(f => {
    const online = isUserOnline(f.uid);
    return `
      <div class="social-item">
        <div class="social-item-left" onclick="openFriendDm('${f.uid}','${f.name}')">
          <div class="avatar-status-wrap"><img src="${f.img}" onerror="this.src='[https://i.pravatar.cc/100?img=11](https://i.pravatar.cc/100?img=11)'" />${online ? `<span class="online-dot"></span>` : ""}</div>
          <span>${f.name}</span>
        </div>
        <div class="social-actions-mini">
          <button type="button" class="btn-dm-sm" onclick="openFriendDm('${f.uid}','${f.name}')">Chat</button>
          <button type="button" class="btn-unfollow" onclick="unfollowUser('${f.uid}')">Unfollow</button>
        </div>
      </div>`;
  }).join("");
}
function openFriendDm(uid, name) {
  activeDmPeer = { uid, name };
  document.querySelectorAll(".social-tab").forEach(t => t.classList.toggle("active", t.dataset.tab === "chat"));
  if ($("socialPeopleView")) $("socialPeopleView").style.display = "none";
  if ($("socialChatView")) $("socialChatView").style.display = "flex";
  renderSocialChat();
}
function renderRoomFriends() {
  const el = $("roomFriendsList"); if (!el) return;
  const mutual = getMutualFriends();
  if (!currentUser.uid || !mutual.length) { el.innerHTML = `<div class="empty-hint-box">You have no friends yet.<strong>Mutual following is required.</strong></div>`; return; }
  el.innerHTML = mutual.map(f => `<div class="social-item"><div class="social-item-left" onclick="startPrivateDm('${f.uid}','${f.name}')"><div class="avatar-status-wrap"><img src="${f.img}" />${isUserOnline(f.uid) ? `<span class="online-dot"></span>` : ""}</div><span>${f.name}</span></div><button type="button" class="btn-dm-sm" onclick="startPrivateDm('${f.uid}','${f.name}')">DM</button></div>`).join("");
}
function renderSocialChat() {
  const content = $("socialChatContent"), form = $("socialChatForm"), bar = $("socialDmPeerBar");
  if (!content || !form) return;
  const mutual = getMutualFriends();
  if (!currentUser.uid || !mutual.length) {
    form.style.display = "none";
    if (bar) bar.style.display = "none";
    content.innerHTML = `<div class="empty-hint-box">You have no one in your friend list.<strong>To be friend with someone, both of you must be following each other.</strong></div>`;
    return;
  }
  form.style.display = "flex";
  const filtered = activeDmPeer
    ? friendsChatMsgs.filter(m => (m.uid === currentUser.uid && m.toUid === activeDmPeer.uid) || (m.uid === activeDmPeer.uid && m.toUid === currentUser.uid))
    : friendsChatMsgs;
  if (bar) {
    if (activeDmPeer) {
      bar.style.display = "flex";
      bar.innerHTML = `<span>DM: ${activeDmPeer.name}</span><button type="button" onclick="activeDmPeer=null;renderSocialChat();">All Friends</button>`;
    } else bar.style.display = "none";
  }
  content.innerHTML = filtered.length
    ? filtered.map(m => `<div class="chat-msg"><strong>${m.user}:</strong> ${m.text}</div>`).join("")
    : `<div class="chat-msg system">Start chatting with ${activeDmPeer ? activeDmPeer.name : "your mutual friends"}!</div>`;
  content.scrollTop = content.scrollHeight;
}
async function followUser(member) {
  if (!currentUser.uid || !db || !member.uid || member.uid === currentUser.uid || myFollowing.some(f => f.uid === member.uid)) return;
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

// ===== Lobby & Rooms =====
function buildLanguageUI() {
  const tabs = $("filterTabs"), sel = $("roomLang"); if (!tabs || !sel) return;
  tabs.innerHTML = ""; sel.innerHTML = "";
  const hasSearch = searchChips.length > 0 || searchQuery.length > 0;
  if (hasSearch) {
    const sTab = document.createElement("button");
    sTab.type = "button"; sTab.className = "tab active";
    sTab.textContent = `Search (${getFilteredRooms().length})`;
    tabs.appendChild(sTab);
  }
  const allTab = document.createElement("button");
  allTab.type = "button"; allTab.className = `tab ${selectedLang === "All" && !hasSearch ? "active" : ""}`;
  allTab.textContent = `All (${rooms.length})`; allTab.onclick = () => { searchChips = []; searchQuery = ""; renderSearchChips(); selectLanguage("All"); };
  tabs.appendChild(allTab);
  ALL_LANGUAGES.forEach(lang => {
    const count = rooms.filter(r => r.language === lang).length;
    const tab = document.createElement("button");
    tab.type = "button"; tab.className = `tab ${selectedLang === lang ? "active" : ""}`;
    tab.textContent = count > 0 ? `${lang} (${count})` : lang; tab.onclick = () => selectLanguage(lang);
    tabs.appendChild(tab);
    const opt = document.createElement("option"); opt.value = lang; opt.textContent = lang; sel.appendChild(opt);
  });
}
function selectLanguage(lang) { selectedLang = lang; buildLanguageUI(); renderRooms(); }
function getFilteredRooms() {
  const terms = [...searchChips, searchQuery].filter(Boolean).map(t => t.toLowerCase());
  return rooms.filter(room => {
    const isUnlimited = !room.maxUsers || Number(room.maxUsers) === 0;
    const isFull = !isUnlimited && room.members.length >= Number(room.maxUsers);
    if (!showFullRooms && isFull) return false;
    const langMatch = selectedLang === "All" || room.language === selectedLang;
    const hay = `${room.topic} ${room.language} ${room.level} ${room.owner || ""}`.toLowerCase();
    const termMatch = terms.every(t => hay.includes(t));
    return langMatch && termMatch;
  });
}
function renderRooms() {
  const container = $("roomsContainer"); if (!container) return;
  container.innerHTML = "";
  const filtered = getFilteredRooms();
  filtered.sort((a, b) => {
    const aMine = currentUser.uid && a.ownerUid === currentUser.uid ? 1 : 0;
    const bMine = currentUser.uid && b.ownerUid === currentUser.uid ? 1 : 0;
    if (aMine !== bMine) return bMine - aMine;
    return (b.createdAt || 0) - (a.createdAt || 0);
  });
  if (!filtered.length) {
    container.innerHTML = `<p style="color:#94a3b8; grid-column:1/-1; text-align:center; padding:30px;">No groups match your search.</p>`;
    return;
  }
  filtered.forEach(room => {
    const isUnlimited = !room.maxUsers || Number(room.maxUsers) === 0;
    const isFull = !isUnlimited && room.members.length >= Number(room.maxUsers);
    const isMine = currentUser.uid && room.ownerUid === currentUser.uid;
    let avatarsHTML = "";
    room.members.forEach((m, idx) => {
      const color = avatarColors[idx % avatarColors.length];
      const safeData = encodeURIComponent(JSON.stringify(m));
      avatarsHTML += `<div class="member-slot" onclick="openMemberProfilePopover(event, JSON.parse(decodeURIComponent('${safeData}')))"><img src="${m.img}" alt="${m.initials}" class="avatar-img-circle" onerror="this.style.display='none'; this.nextElementSibling.style.display='flex';" /><div class="avatar-fallback-circle" style="display:none; background:${color};">${m.initials}</div><span class="member-name-mini">${m.name || m.initials}</span><span class="likes-count">♥ ${m.likes || 0}</span></div>`;
    });
    if (isUnlimited && !room.members.length) avatarsHTML += `<div class="unlimited-pill">Unlimited spots open</div>`;
    else if (!isUnlimited) {
      for (let i = 0; i < Math.max(0, Number(room.maxUsers) - room.members.length); i++) avatarsHTML += `<div class="avatar-empty"></div>`;
    }
    const card = document.createElement("div"); card.className = `room-card ${isMine ? "my-room" : ""}`;
    card.innerHTML = `<div><div class="card-header"><div class="card-title-group"><div class="mini-ring"></div><div><span class="card-lang">${room.language}</span><span class="card-level">${room.level}</span>${isMine ? `<span class="card-badge-you">Yours</span>` : ""}</div></div><button type="button" class="card-gear-btn" onclick="openRoomPopover(event, '${room.id}')">⚙</button></div><div class="card-topic">${room.topic}</div><div class="avatars-row">${avatarsHTML}</div></div><button type="button" class="btn-join-dashed" ${isFull ? "disabled" : `onclick="joinRoom('${room.id}')"`}>${isFull ? "This group is full." : "Join and talk now"}</button>`;
    container.appendChild(card);
  });
}

// ===== Room Stage & WebRTC =====
function showVideoInSpotlight(stream, label, muted = true) {
  const area = $("spotlightArea"); if (!area) return;
  area.innerHTML = `<video class="spotlight-video" id="spotlightLiveVideo" autoplay playsinline ${muted ? "muted" : ""}></video><div style="font-size:13px; color:#7dd3fc; font-weight:600;">${label}</div>`;
  if ($("spotlightLiveVideo")) {
    $("spotlightLiveVideo").srcObject = stream;
    if (magicCamEnabled) $("spotlightLiveVideo").style.filter = "contrast(1.12) saturate(1.2) brightness(1.06)";
  }
}
function spotlightMember(member, color, tileEl) {
  const key = member.socketId || member.uid || member.name;
  if (activeSpotlightKey === key) { resetSpotlightHint(); return; }
  activeSpotlightKey = key;
  document.querySelectorAll(".strip-tile").forEach(t => t.classList.remove("selected"));
  if (tileEl) tileEl.classList.add("selected");
  const isMe = (socket && member.socketId === socket.id) || (currentUser.uid && member.uid === currentUser.uid);
  if (isMe && myYtVideo) return showYoutubeInSpotlight(myYtVideo, currentUser.name);
  if (!isMe && member.ytVideo) return showYoutubeInSpotlight(member.ytVideo, member.name || member.initials);
  if (isMe && isScreenSharing && screenStream) return showVideoInSpotlight(screenStream, `${currentUser.name} (Screen Share)`, true);
  if (isMe && isCamOn && localVideoStream) return showVideoInSpotlight(localVideoStream, `${currentUser.name} (Camera)`, true);
  if (!isMe && member.socketId && remoteVideoStreams[member.socketId]) return showVideoInSpotlight(remoteVideoStreams[member.socketId], `${member.name} (Live Video)`, false);
  const isFollowing = myFollowing.some(f => f.uid === member.uid);
  const friendBtn = (!isMe && member.uid) ? `<button type="button" class="btn-add-friend ${isFollowing ? 'added' : ''}" id="spotFriendBtn">${isFollowing ? 'Following' : '+ Follow'}</button>` : "";
  if ($("spotlightArea")) {
    $("spotlightArea").innerHTML = `<div class="spotlight-card"><img src="${member.img}" class="spotlight-avatar" /><div class="spotlight-name">${member.name || member.initials}</div>${friendBtn}</div>`;
    if ($("spotFriendBtn") && !isFollowing) $("spotFriendBtn").onclick = async () => { await followUser(member); $("spotFriendBtn").textContent = "Following"; };
  }
}
function renderRoomStage(membersList) {
  const strip = $("stageMembers"); if (!strip) return;
  strip.innerHTML = "";
  const list = (membersList?.length) ? membersList : [{ socketId: socket?.id || "me", uid: currentUser.uid, name: currentUser.name, initials: currentUser.initials, img: currentUser.img, ytVideo: myYtVideo }];
  list.forEach((m, idx) => {
    const color = avatarColors[idx % avatarColors.length];
    const isMe = (socket && m.socketId === socket.id) || (currentUser.uid && m.uid === currentUser.uid);
    const key = m.socketId || m.uid || m.name;
    const tile = document.createElement("div");
    tile.className = `strip-tile ${activeSpotlightKey === key ? "selected" : ""}`;
    if (isMe) tile.id = "my-strip-tile";
    tile.innerHTML = `<img src="${m.img}" onerror="this.style.display='none'; this.nextElementSibling.style.display='flex';" /><div class="strip-fallback" style="display:none; background:${color};">${m.initials}</div>${(isMe ? myYtVideo : m.ytVideo) ? `<span class="yt-live-badge">YT</span>` : ""}${!isMe ? `<button type="button" class="strip-gear" title="DM / Kick / Block">⚙</button>` : ""}<span class="strip-name">${m.name || m.initials}</span><div class="eq-bars" ${isMe ? 'id="my-eq-bars"' : ""}><div class="eq-bar"></div><div class="eq-bar"></div><div class="eq-bar"></div><div class="eq-bar"></div><div class="eq-bar"></div></div>`;
    tile.onclick = () => spotlightMember(m, color, tile);
    const gear = tile.querySelector(".strip-gear");
    if (gear) gear.onclick = (e) => { e.stopPropagation(); startPrivateDm(m.uid || m.socketId, m.name || "User"); };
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
      let sum = 0;
      $("my-eq-bars")?.querySelectorAll(".eq-bar").forEach((b, i) => {
        const val = data[i * 2 + 1] || 0; sum += val;
        b.style.height = Math.max(4, Math.min(18, Math.round(val / 12))) + "px";
      });
      $("my-strip-tile")?.classList.toggle("speaking", (sum / 5) > 22);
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
function stopCamera() { localVideoStream?.getTracks().forEach(t => t.stop()); localVideoStream = null; isCamOn = false; $("camBtn")?.classList.remove("active"); }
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
function stopScreenShare() { screenStream?.getTracks().forEach(t => t.stop()); screenStream = null; isScreenSharing = false; $("shareBtn")?.classList.remove("active"); }
async function renegotiatePeers() {
  if (!socket) return;
  for (const [targetId, pc] of Object.entries(peerConnections)) {
    const offer = await pc.createOffer(); await pc.setLocalDescription(offer);
    socket.emit("webrtc-offer", { targetId, offer });
  }
}
function createPeerConnection(targetId) {
  const pc = new RTCPeerConnection({ iceServers: [{ urls: "stun:stun.l.google.com:19302" }, { urls: "stun:stun1.l.google.com:19302" }, { urls: "stun:stun.cloudflare.com:3478" }] });
  localStream?.getTracks().forEach(t => pc.addTrack(t, localStream));
  localVideoStream?.getTracks().forEach(t => pc.addTrack(t, localVideoStream));
  screenStream?.getTracks().forEach(t => pc.addTrack(t, screenStream));
  pc.onicecandidate = (e) => { if (e.candidate && socket) socket.emit("webrtc-ice-candidate", { targetId, candidate: e.candidate }); };
  pc.ontrack = (e) => {
    if (e.track.kind === "video") { remoteVideoStreams[targetId] = e.streams[0]; showVideoInSpotlight(e.streams[0], "Live Video / Screen", false); }
    else {
      let a = $(`audio-${targetId}`);
      if (!a) { a = document.createElement("audio"); a.id = `audio-${targetId}`; a.autoplay = true; document.body.appendChild(a); }
      a.srcObject = e.streams[0];
    }
  };
  peerConnections[targetId] = pc; return pc;
}
async function joinRoom(id) {
  const room = rooms.find(r => String(r.id) === String(id)); if (!room) return;
  if (currentUser.uid && kickedUsers.has(currentUser.uid)) { alert("You were kicked from this room."); return; }
  currentRoomId = String(id); activeSpotlightKey = null; clearDmTarget();
  $("roomInfoPopover")?.classList.remove("open");
  if ($("minimizedRoomBar")) $("minimizedRoomBar").style.display = "none";
  if ($("lobbyView")) $("lobbyView").style.display = "none";
  if ($("roomView")) $("roomView").style.display = "flex";
  if ($("lobbyFabs")) $("lobbyFabs").style.display = "none";
  $("socialPanel")?.classList.remove("open");
  if ($("myRoleBadge")) $("myRoleBadge").textContent = (currentUser.uid && room.ownerUid === currentUser.uid) ? "Owner" : "Guest";
  if ($("activeRoomTitle")) $("activeRoomTitle").textContent = room.topic;
  if ($("activeRoomMeta")) $("activeRoomMeta").textContent = `${room.language} • ${room.level}`;
  if ($("chatMessages")) $("chatMessages").innerHTML = `<div class="chat-msg system">Welcome to ${room.topic}!</div>`;
  resetSpotlightHint(); renderRoomStage(room.members); renderRoomFriends();
  try {
    localStream = await navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: true, noiseSuppression: true, autoGainControl: true } });
    $("micBtn")?.classList.add("active"); startVolumeMeter(localStream);
  } catch (e) { $("micBtn")?.classList.remove("active"); }
  if (socket) socket.emit("join-room", { roomId: id, user: currentUser });
}
function minimizeToLobby() {
  if (!currentRoomId) return;
  const r = rooms.find(x => String(x.id) === String(currentRoomId));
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
  stopCamera(); stopScreenShare(); stopMyYoutubeStream();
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
function openSocialFromMenu() { $("profileDropdown")?.classList.remove("open"); $("socialPanel")?.classList.add("open"); }
function openSettings() { $("profileDropdown")?.classList.remove("open"); $("settingsModal")?.classList.add("show"); }
function closeSettings() { showFullRooms = ($("showFullToggle")?.value || "yes") === "yes"; $("settingsModal")?.classList.remove("show"); renderRooms(); }
function switchRoomSidebar(tab) {
  $("rtChatTab")?.classList.toggle("active", tab === "chat");
  $("rtFriendsTab")?.classList.toggle("active", tab === "friends");
  $("rtAppsTab")?.classList.toggle("active", tab === "apps");
  if ($("roomChatPane")) $("roomChatPane").style.display = tab === "chat" ? "flex" : "none";
  if ($("roomFriendsPane")) $("roomFriendsPane").style.display = tab === "friends" ? "flex" : "none";
  if ($("roomAppsPane")) $("roomAppsPane").style.display = tab === "apps" ? "flex" : "none";
  if (tab === "friends") renderRoomFriends();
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

function initApp() {
  buildLanguageUI(); renderRooms();
  if ($("premiumBtn")) $("premiumBtn").addEventListener("click", openPremiumModal);
  if ($("scrollFabBtn")) $("scrollFabBtn").addEventListener("click", () => {
    const nearBottom = (window.innerHeight + window.scrollY) >= (document.body.offsetHeight - 120);
    window.scrollTo({ top: nearBottom ? 0 : document.body.scrollHeight, behavior: "smooth" });
  });
  if ($("searchInput")) {
    $("searchInput").addEventListener("keydown", (e) => {
      if (e.key === "Enter") { e.preventDefault(); addSearchChip(e.target.value); }
    });
    $("searchInput").addEventListener("input", (e) => { searchQuery = e.target.value.toLowerCase(); renderRooms(); });
  }
  if ($("searchBtn")) $("searchBtn").addEventListener("click", () => addSearchChip($("searchInput")?.value || ""));
  if ($("ytSearchForm")) {
    $("ytSearchForm").addEventListener("submit", async (e) => {
      e.preventDefault();
      const q = $("ytSearchInput")?.value.trim(), list = $("ytResultsList");
      if (!q || !list) return;
      const directId = extractYouTubeId(q);
      if (directId && (q.includes("youtube.com") || q.includes("youtu.be"))) { playYoutubeAsStream({ videoId: directId, title: "YouTube Video" }); return; }
      list.innerHTML = `<div class="chat-msg system">Searching YouTube...</div>`;
      try {
        const res = await fetch(`/api/yt-search?q=${encodeURIComponent(q)}`);
        const videos = await res.json();
        list.innerHTML = videos.length ? videos.map(v => `<button type="button" class="yt-item" onclick='playYoutubeAsStream(${JSON.stringify(v).replace(/'/g, "&#39;")})'><img src="${v.thumbnail}" alt="" /><div><div class="yt-item-title">${v.title}</div><div class="yt-item-sub">${v.author} • ${v.timestamp}</div></div></button>`).join("") : `<div class="chat-msg system">No videos found.</div>`;
      } catch (err) { list.innerHTML = `<div class="chat-msg system">Search failed.</div>`; }
    });
  }
  if ($("loginBtn") && auth && provider) $("loginBtn").addEventListener("click", () => auth.signInWithPopup(provider).catch(err => alert("Login error: " + err.message)));
  if ($("userPill") && $("profileDropdown")) $("userPill").addEventListener("click", (e) => { e.stopPropagation(); $("profileDropdown").classList.toggle("open"); });
  document.addEventListener("click", (e) => {
    if ($("profileDropdown") && !$("profileDropdown").contains(e.target) && !$("userPill")?.contains(e.target)) $("profileDropdown").classList.remove("open");
    if ($("roomInfoPopover") && !$("roomInfoPopover").contains(e.target) && !e.target.closest(".card-gear-btn")) $("roomInfoPopover").classList.remove("open");
    if ($("userProfilePopover") && !$("userProfilePopover").contains(e.target) && !e.target.closest(".member-slot")) $("userProfilePopover").classList.remove("open");
  });
  if ($("copyIdBtn")) $("copyIdBtn").addEventListener("click", () => {
    if (!currentUser.uid) return;
    navigator.clipboard.writeText(currentUser.uid.slice(0, 12).toUpperCase());
    $("copyIdBtn").textContent = "Copied!"; setTimeout(() => ($("copyIdBtn").textContent = "Copy ID"), 1500);
  });
  if ($("openLogoutConfirmBtn")) $("openLogoutConfirmBtn").addEventListener("click", () => { $("profileDropdown")?.classList.remove("open"); $("logoutModal")?.classList.add("show"); });
  if ($("cancelLogoutBtn")) $("cancelLogoutBtn").addEventListener("click", () => $("logoutModal")?.classList.remove("show"));
  if ($("confirmLogoutBtn")) $("confirmLogoutBtn").addEventListener("click", () => { $("logoutModal")?.classList.remove("show"); auth?.signOut(); });
  if ($("socialFabBtn")) $("socialFabBtn").addEventListener("click", () => $("socialPanel")?.classList.toggle("open"));
  if ($("closeSocialBtn")) $("closeSocialBtn").addEventListener("click", () => $("socialPanel")?.classList.remove("open"));
  document.querySelectorAll(".social-tab").forEach(tab => tab.addEventListener("click", () => {
    document.querySelectorAll(".social-tab").forEach(t => t.classList.remove("active")); tab.classList.add("active");
    const isPeople = tab.dataset.tab === "people";
    if ($("socialPeopleView")) $("socialPeopleView").style.display = isPeople ? "flex" : "none";
    if ($("socialChatView")) $("socialChatView").style.display = isPeople ? "none" : "flex";
    if (!isPeople) renderSocialChat();
  }));
  document.querySelectorAll('input[name="socialFilter"]').forEach(r => r.addEventListener("change", (e) => { socialFilter = e.target.value; renderSocialList(); }));
  if ($("socialSearchInput")) $("socialSearchInput").addEventListener("input", (e) => { socialSearch = e.target.value.toLowerCase(); renderSocialList(); });
  if ($("socialChatForm")) $("socialChatForm").addEventListener("submit", async (e) => {
    e.preventDefault();
    const input = $("socialChatInput"), text = input?.value.trim(); if (!text || !currentUser.uid || !db) return;
    input.value = "";
    await db.collection("friendsChat").add({
      uid: currentUser.uid, toUid: activeDmPeer?.uid || null, user: currentUser.name, text,
      createdAt: firebase.firestore.FieldValue.serverTimestamp()
    });
  });
  if ($("photoInput")) $("photoInput").addEventListener("change", (e) => { if (e.target.files[0]) sendQuickNote(`Selected photo: ${e.target.files[0].name}`); });
  if ($("chatForm")) $("chatForm").addEventListener("submit", (e) => {
    e.preventDefault();
    const i = $("chatInput"), t = i?.value.trim(); if (!t || !currentRoomId || !socket) return;
    const prefix = activeDmPeer ? `[DM → ${activeDmPeer.name}] ` : "";
    socket.emit("chat-message", { roomId: currentRoomId, user: currentUser.name, text: prefix + t }); i.value = "";
  });
  if ($("expandLangsBtn") && $("filterTabs")) $("expandLangsBtn").addEventListener("click", () => {
    const c = $("filterTabs").classList.toggle("collapsed");
    $("expandLangsBtn").textContent = c ? "▾ Expand" : "▴ Collapse";
  });
  document.querySelectorAll(".grid-btn").forEach(b => b.addEventListener("click", () => {
    document.querySelectorAll(".grid-btn").forEach(x => x.classList.remove("active")); b.classList.add("active");
    if ($("roomsContainer")) $("roomsContainer").className = `rooms-grid cols-${b.dataset.cols}`;
  }));
  if ($("openModalBtn")) $("openModalBtn").addEventListener("click", () => $("createModal")?.classList.add("show"));
  if ($("closeModalBtn")) $("closeModalBtn").addEventListener("click", () => $("createModal")?.classList.remove("show"));
  if ($("settingsBtn")) $("settingsBtn").addEventListener("click", openSettings);
  if ($("createRoomForm")) $("createRoomForm").addEventListener("submit", (e) => {
    e.preventDefault();
    const newRoom = {
      id: Date.now(), isPermanent: false, owner: currentUser.name || "Guest", ownerUid: currentUser.uid || null,
      ownerImg: currentUser.img || "[https://i.pravatar.cc/120?img=11](https://i.pravatar.cc/120?img=11)", createdAt: Date.now(),
      language: $("roomLang")?.value || "English", level: $("roomLevel")?.value || "Any Level",
      topic: $("roomTopic")?.value.trim() || "New Room", maxUsers: Number($("roomMax")?.value ?? 0), members: []
    };
    if (socket) socket.emit("create-room", newRoom);
    else { rooms.unshift(newRoom); buildLanguageUI(); renderRooms(); }
    $("createRoomForm").reset(); $("createModal")?.classList.remove("show");
  });
  if (auth) {
    auth.onAuthStateChanged(async (user) => {
      if (user) {
        currentUser = { uid: user.uid, name: user.displayName || "User", email: user.email || "", initials: (user.displayName || "U").slice(0, 2).toUpperCase(), img: user.photoURL || "[https://i.pravatar.cc/120?img=11](https://i.pravatar.cc/120?img=11)" };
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
            await db.collection("users").doc(user.uid).set({ uid: user.uid, name: currentUser.name, email: currentUser.email, initials: currentUser.initials, img: currentUser.img, lastSeen: firebase.firestore.FieldValue.serverTimestamp() }, { merge: true });
            const doc = await db.collection("users").doc(user.uid).get();
            const data = doc.exists ? doc.data() : {};
            myFollowing = Array.isArray(data.following) ? data.following : [];
            myFollowers = Array.isArray(data.followers) ? data.followers : [];
            updateProfileStats(); renderSocialList(); renderRoomFriends(); renderSocialChat(); startFriendsChatListener(); startPresenceListener();
          } catch (err) { console.error("Firestore error:", err); }
        }
        renderRooms();
      } else {
        currentUser = { uid: null, name: "Guest", email: "", initials: "GU", img: "[https://i.pravatar.cc/120?img=11](https://i.pravatar.cc/120?img=11)" };
        myFollowing = []; myFollowers = []; friendsChatMsgs = [];
        if ($("loginBtn")) $("loginBtn").style.display = "inline-block";
        if ($("userPill")) $("userPill").style.display = "none";
        updateProfileStats(); renderSocialList(); renderRoomFriends(); renderSocialChat(); renderRooms();
      }
    });
  }
  if (socket) {
    socket.on("connect", () => { if ($("conn-status")) { $("conn-status").textContent = "Online"; $("conn-status").style.color = "#10b981"; } });
    socket.on("disconnect", () => { if ($("conn-status")) { $("conn-status").textContent = "Reconnecting..."; $("conn-status").style.color = "#ef4444"; } });
    socket.on("yt-sync", ({ action, videoId }) => {
      const iframe = $("yt-iframe"); if (!iframe) return;
      if (action === "load" && videoId) iframe.src = `[https://www.youtube-nocookie.com/embed/$](https://www.youtube-nocookie.com/embed/$){videoId}?enablejsapi=1&autoplay=1`;
      else if (action === "play") sendYTCommand("playVideo");
      else if (action === "pause") sendYTCommand("pauseVideo");
      else if (action === "stop") iframe.src = "";
    });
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
    socket.on("webrtc-answer", async ({ senderId, answer }) => { if (peerConnections[senderId]) await peerConnections[senderId].setRemoteDescription(new RTCSessionDescription(answer)); });
    socket.on("webrtc-ice-candidate", async ({ senderId, candidate }) => { if (peerConnections[senderId] && candidate) await peerConnections[senderId].addIceCandidate(new RTCIceCandidate(candidate)); });
    socket.on("user-left", (id) => { peerConnections[id]?.close(); delete peerConnections[id]; delete remoteVideoStreams[id]; $(`audio-${id}`)?.remove(); });
    socket.on("chat-message", ({ user, text }) => {
      const box = $("chatMessages"); if (!box) return;
      const m = document.createElement("div"); m.className = "chat-msg"; m.innerHTML = `<strong>${user}:</strong> ${text}`;
      box.appendChild(m); box.scrollTop = box.scrollHeight;
    });
    socket.on("rooms-updated", (serverRooms) => {
      if (Array.isArray(serverRooms) && serverRooms.length) {
        rooms = serverRooms; buildLanguageUI(); renderRooms();
        if (currentRoomId) {
          const active = rooms.find(r => String(r.id) === String(currentRoomId));
          if (active) renderRoomStage(active.members);
        }
      }
    });
  }
}
document.addEventListener("DOMContentLoaded", initApp);
