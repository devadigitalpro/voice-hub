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
  { id: 1, isPermanent: true, owner: "VoiceHub Admin", ownerUid: "admin", ownerImg: "https://i.pravatar.cc/120?img=12", createdAt: Date.now(), language: "Tamil", level: "Any Level", topic: "Live Tamil Voice Practice", maxUsers: 0, members: [] },
  { id: 2, isPermanent: true, owner: "VoiceHub Admin", ownerUid: "admin", ownerImg: "https://i.pravatar.cc/120?img=11", createdAt: Date.now(), language: "English", level: "Any Level", topic: "Live English Voice Practice", maxUsers: 0, members: [] },
  { id: 3, isPermanent: true, owner: "VoiceHub Admin", ownerUid: "admin", ownerImg: "https://i.pravatar.cc/120?img=33", createdAt: Date.now(), language: "Hindi", level: "Any Level", topic: "Live Hindi Voice Practice", maxUsers: 0, members: [] }
];

let selectedLang = "All";
let searchQuery = "";
let showFullRooms = true;
let notifEnabled = true;
let selectedPlan = "supporter";

let currentUser = { uid: null, name: "Guest", email: "", initials: "GU", img: "https://i.pravatar.cc/120?img=11" };
let myFollowing = [];
let myFollowers = [];
let socialFilter = "all";
let socialSearch = "";
let friendsChatMsgs = [];
let unsubscribeFriendsChat = null;

let currentRoomId = null;
let activeSpotlightKey = null;
let myYtVideo = null;
let localStream = null;
let localVideoStream = null;
let screenStream = null;
let isCamOn = false;
let isScreenSharing = false;
let audioCtx = null;
let analyser = null;
let meterAnim = null;
const peerConnections = {};
const remoteVideoStreams = {};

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
  if (typeof io !== "undefined") {
    socket = io({ reconnection: true, reconnectionDelay: 2000, reconnectionDelayMax: 8000 });
  }
} catch (err) { console.error("Socket init error:", err); }

window.addEventListener("storage", (e) => {
  if (e.key === "vh_active_tab" && e.newValue && e.newValue !== TAB_ID) {
    if (socket) socket.disconnect();
    alert("VoiceHub is active in another tab. This tab has been disconnected to prevent audio echo.");
  }
});

// ===== Support Us / Premium Modal & Dual Gateway Wiring =====
function openPremiumModal() {
  $("profileDropdown")?.classList.remove("open");
  $("premiumModal")?.classList.add("show");
}
function closePremiumModal() {
  $("premiumModal")?.classList.remove("show");
}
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
          const expiry = Date.now() + 30 * 24 * 60 * 60 * 1000;
          await db.collection("users").doc(currentUser.uid).set({
            isSupporter: true,
            supporterPlan: selectedPlan,
            paymentGateway: "razorpay",
            supporterExpiry: expiry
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
  try {
    const res = await fetch("/api/paypal/config");
    const cfg = await res.json();
    serverConfigured = !!cfg.configured;
  } catch (e) {}

  if (!hasLocalKey && !serverConfigured) {
    setPaymentStatus("PayPal sandbox/live Client ID not added yet. Add PAYPAL_CLIENT_ID in Render Environment or script.js marker.", true);
    return;
  }
  const amountUsd = selectedPlan === "plus" ? "$10" : "$5";
  setPaymentStatus(`PayPal ready for ${amountUsd} (30 days). Connect PayPal JS SDK order capture on server.`);
}

// ===== YouTube Sync Helpers =====
function extractYouTubeId(url) {
  if (!url) return null;
  const match = url.match(/(?:v=|youtu\.be\/|embed\/)([a-zA-Z0-9_-]{11})/);
  if (match) return match[1];
  return /^[a-zA-Z0-9_-]{11}$/.test(url.trim()) ? url.trim() : null;
}
function sendYTCommand(func, args = []) {
  const iframe = $("yt-iframe");
  if (iframe && iframe.contentWindow) {
    iframe.contentWindow.postMessage(JSON.stringify({ event: "command", func, args }), "*");
  }
}
function formatTime(ts) {
  if (!ts) return "Just now";
  return new Date(ts).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
}
function resetSpotlightHint() {
  activeSpotlightKey = null;
  document.querySelectorAll(".strip-tile").forEach(t => t.classList.remove("selected"));
  if ($("spotlightArea")) $("spotlightArea").innerHTML = `<p class="spotlight-hint">Click any profile below to view photo, video, or YouTube stream</p>`;
}

function openRoomPopover(event, id) {
  event.stopPropagation();
  const pop = $("roomInfoPopover");
  const r = rooms.find(x => String(x.id) === String(id));
  if (!pop || !r) return;
  const limitText = (!r.maxUsers || Number(r.maxUsers) === 0) ? "Unlimited" : `${r.members.length} / ${r.maxUsers}`;
  pop.innerHTML = `
    <div class="rip-header">
      <img src="${r.ownerImg || 'https://i.pravatar.cc/120?img=11'}" class="rip-avatar" onerror="this.src='https://i.pravatar.cc/120?img=11'" />
      <div style="overflow:hidden;">
        <div class="rip-owner-name">${r.owner || "VoiceHub Admin"}</div>
        <div class="rip-owner-sub">Room Creator</div>
      </div>
    </div>
    <div class="rip-row"><span>Language:</span><strong>${r.language}</strong></div>
    <div class="rip-row"><span>Level:</span><strong>${r.level}</strong></div>
    <div class="rip-row"><span>Capacity:</span><strong>${limitText}</strong></div>
    <div class="rip-row"><span>Created:</span><strong>${formatTime(r.createdAt)}</strong></div>`;
  const rect = event.currentTarget.getBoundingClientRect();
  let top = rect.bottom + 8, left = rect.right - 245;
  if (left < 12) left = 12;
  if (top + 190 > window.innerHeight) top = rect.top - 190;
  pop.style.top = `${top}px`; pop.style.left = `${left}px`; pop.classList.add("open");
}
function openActiveRoomPopover(event) { if (currentRoomId) openRoomPopover(event, currentRoomId); }

function openYoutubeSearch() {
  if ($("appsGridMenu")) $("appsGridMenu").style.display = "none";
  if ($("ytSearchContainer")) $("ytSearchContainer").style.display = "flex";
  $("ytSearchInput")?.focus();
}
function closeYoutubeSearch() {
  if ($("ytSearchContainer")) $("ytSearchContainer").style.display = "none";
  if ($("appsGridMenu")) $("appsGridMenu").style.display = "grid";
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
  area.innerHTML = `
    <iframe id="yt-iframe" class="spotlight-yt-frame" src="https://www.youtube-nocookie.com/embed/${video.videoId}?enablejsapi=1&autoplay=1&rel=0" allow="autoplay; encrypted-media; picture-in-picture" allowfullscreen></iframe>
    <div style="font-size:13px; color:#f87171; font-weight:600;">${streamerName} is playing: ${video.title || "YouTube Video"}</div>`;
}

function setScrollArrow(isUp) {
  const btn = $("scrollFabBtn"), tip = $("scrollTooltip");
  if (!btn) return;
  btn.innerHTML = isUp
    ? `<svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><polyline points="18 15 12 9 6 15"/></svg>`
    : `<svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><polyline points="6 9 12 15 18 9"/></svg>`;
  if (tip) tip.textContent = isUp ? "Scroll To Top" : "Scroll To Bottom";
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
  unsubscribeFriendsChat = db.collection("friendsChat").orderBy("createdAt", "asc").limitToLast(50).onSnapshot((snap) => {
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
  if (list.length === 0) {
    el.innerHTML = socialFilter === "friends"
      ? `<div class="empty-hint-box">You have no one in your friend list.<strong>To be friend with someone, both of you must be following each other.</strong></div>`
      : `<div class="empty-hint-box">No users found here yet.</div>`;
    return;
  }
  el.innerHTML = list.map(f => `<div class="social-item"><div class="social-item-left"><img src="${f.img}" onerror="this.src='https://i.pravatar.cc/100?img=11'" /><span>${f.name}</span></div><button type="button" class="btn-unfollow" onclick="unfollowUser('${f.uid}')">Unfollow</button></div>`).join("");
}
function renderRoomFriends() {
  const el = $("roomFriendsList"); if (!el) return;
  const mutual = getMutualFriends();
  if (!currentUser.uid || mutual.length === 0) { el.innerHTML = `<div class="empty-hint-box">You have no friends yet.<strong>Mutual following is required.</strong></div>`; return; }
  el.innerHTML = mutual.map(f => `<div class="social-item"><div class="social-item-left"><img src="${f.img}" onerror="this.src='https://i.pravatar.cc/100?img=11'" /><span>${f.name}</span></div><button type="button" class="btn-unfollow" onclick="unfollowUser('${f.uid}')">Unfollow</button></div>`).join("");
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

function buildLanguageUI() {
  const tabs = $("filterTabs"), sel = $("roomLang"); if (!tabs || !sel) return;
  tabs.innerHTML = ""; sel.innerHTML = "";
  const allTab = document.createElement("button");
  allTab.type = "button"; allTab.className = `tab ${selectedLang === "All" ? "active" : ""}`;
  allTab.textContent = `All (${rooms.length})`; allTab.onclick = () => selectLanguage("All");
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

function renderRooms() {
  const container = $("roomsContainer"); if (!container) return;
  container.innerHTML = "";
  const filtered = rooms.filter(room => {
    const isUnlimited = !room.maxUsers || Number(room.maxUsers) === 0;
    const isFull = !isUnlimited && room.members.length >= Number(room.maxUsers);
    if (!showFullRooms && isFull) return false;
    return (selectedLang === "All" || room.language === selectedLang) &&
      (room.topic.toLowerCase().includes(searchQuery) || room.language.toLowerCase().includes(searchQuery) || room.level.toLowerCase().includes(searchQuery));
  });
  filtered.sort((a, b) => {
    const aMine = currentUser.uid && a.ownerUid === currentUser.uid ? 1 : 0;
    const bMine = currentUser.uid && b.ownerUid === currentUser.uid ? 1 : 0;
    if (aMine !== bMine) return bMine - aMine;
    return (b.createdAt || 0) - (a.createdAt || 0);
  });
  if (filtered.length === 0) {
    container.innerHTML = `<p style="color:#94a3b8; grid-column:1/-1; text-align:center; padding:30px;">No rooms found. Create a new group!</p>`;
    return;
  }
  filtered.forEach(room => {
    const isUnlimited = !room.maxUsers || Number(room.maxUsers) === 0;
    const isFull = !isUnlimited && room.members.length >= Number(room.maxUsers);
    const isMine = currentUser.uid && room.ownerUid === currentUser.uid;
    let avatarsHTML = "";
    room.members.forEach((m, idx) => {
      const color = avatarColors[idx % avatarColors.length];
      avatarsHTML += `<div class="member-slot"><img src="${m.img}" alt="${m.initials}" class="avatar-img-circle" onerror="this.style.display='none'; this.nextElementSibling.style.display='flex';" /><div class="avatar-fallback-circle" style="display:none; background:${color};">${m.initials}</div><span class="likes-count">♥ ${m.likes || 0}</span></div>`;
    });
    if (isUnlimited) { if (room.members.length === 0) avatarsHTML += `<div class="unlimited-pill">Unlimited spots open</div>`; }
    else { for (let i = 0; i < Math.max(0, Number(room.maxUsers) - room.members.length); i++) avatarsHTML += `<div class="avatar-empty"></div>`; }
    const card = document.createElement("div"); card.className = `room-card ${isMine ? "my-room" : ""}`;
    card.innerHTML = `
      <div>
        <div class="card-header">
          <div class="card-title-group"><div class="mini-ring"></div><div><span class="card-lang">${room.language}</span><span class="card-level">${room.level}</span>${isMine ? `<span class="card-badge-you">Yours</span>` : ""}</div></div>
          <button type="button" class="card-gear-btn" title="Room Creator & Info" onclick="openRoomPopover(event, '${room.id}')">⚙</button>
        </div>
        <div class="card-topic">${room.topic}</div>
        <div class="avatars-row">${avatarsHTML}</div>
      </div>
      <button type="button" class="btn-join-dashed" ${isFull ? "disabled" : `onclick="joinRoom('${room.id}')"`}>${isFull ? "This group is full." : "Join and talk now"}</button>`;
    container.appendChild(card);
  });
}

function showVideoInSpotlight(stream, label, muted = true) {
  const area = $("spotlightArea"); if (!area) return;
  area.innerHTML = `<video class="spotlight-video" id="spotlightLiveVideo" autoplay playsinline ${muted ? "muted" : ""}></video><div style="font-size:13px; color:#7dd3fc; font-weight:600; margin-top:4px;">${label}</div>`;
  if ($("spotlightLiveVideo")) $("spotlightLiveVideo").srcObject = stream;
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
    $("spotlightArea").innerHTML = `<div class="spotlight-card"><img src="${member.img}" class="spotlight-avatar" onerror="this.style.display='none'; this.nextElementSibling.style.display='flex';" /><div class="spotlight-fallback" style="display:none; background:${color};">${member.initials}</div><div class="spotlight-name">${member.name || member.initials}</div>${friendBtn}</div>`;
    if ($("spotFriendBtn") && !isFollowing) $("spotFriendBtn").onclick = async () => { await followUser(member); $("spotFriendBtn").textContent = "Following"; $("spotFriendBtn").classList.add("added"); };
  }
}

function renderRoomStage(membersList) {
  const strip = $("stageMembers"); if (!strip) return;
  strip.innerHTML = "";
  const list = (membersList && membersList.length > 0) ? membersList : [{ socketId: socket?.id || "me", uid: currentUser.uid, name: currentUser.name, initials: currentUser.initials, img: currentUser.img, ytVideo: myYtVideo }];
  list.forEach((m, idx) => {
    const color = avatarColors[idx % avatarColors.length];
    const isMe = (socket && m.socketId === socket.id) || (currentUser.uid && m.uid === currentUser.uid);
    const key = m.socketId || m.uid || m.name;
    const isYtLive = isMe ? !!myYtVideo : !!m.ytVideo;
    const tile = document.createElement("div");
    tile.className = `strip-tile ${activeSpotlightKey === key ? "selected" : ""}`;
    if (isMe) tile.id = "my-strip-tile";
    tile.innerHTML = `
      <img src="${m.img}" onerror="this.style.display='none'; this.nextElementSibling.style.display='flex';" />
      <div class="strip-fallback" style="display:none; background:${color};">${m.initials}</div>
      ${isYtLive ? `<span class="yt-live-badge">YT</span>` : ""}
      <span class="strip-name">${m.name || m.initials}</span>
      <div class="eq-bars" ${isMe ? 'id="my-eq-bars"' : ""}>
        <div class="eq-bar"></div><div class="eq-bar"></div><div class="eq-bar"></div><div class="eq-bar"></div><div class="eq-bar"></div>
      </div>`;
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
      let sum = 0;
      const eq = $("my-eq-bars");
      if (eq) {
        eq.querySelectorAll(".eq-bar").forEach((b, i) => {
          const val = data[i * 2 + 1] || 0;
          sum += val;
          b.style.height = Math.max(4, Math.min(18, Math.round(val / 12))) + "px";
        });
      }
      const myTile = $("my-strip-tile");
      if (myTile) myTile.classList.toggle("speaking", (sum / 5) > 22);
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
  peerConnections[targetId] = pc;
  return pc;
}

async function joinRoom(id) {
  const room = rooms.find(r => String(r.id) === String(id)); if (!room) return;
  if (String(currentRoomId) === String(id)) { restoreRoomView(); return; }
  currentRoomId = String(id);
  activeSpotlightKey = null;
  $("roomInfoPopover")?.classList.remove("open");
  if ($("minimizedRoomBar")) $("minimizedRoomBar").style.display = "none";
  if ($("lobbyView")) $("lobbyView").style.display = "none";
  if ($("roomView")) $("roomView").style.display = "flex";
  if ($("lobbyFabs")) $("lobbyFabs").style.display = "none";
  $("socialPanel")?.classList.remove("open");
  if ($("activeRoomTitle")) $("activeRoomTitle").textContent = room.topic;
  if ($("activeRoomMeta")) $("activeRoomMeta").textContent = `${room.language} • ${room.level}`;
  if ($("chatMessages")) $("chatMessages").innerHTML = `<div class="chat-msg system">Welcome to ${room.topic}!</div>`;
  resetSpotlightHint();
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
  buildLanguageUI();
  renderRooms();

  if ($("premiumBtn")) $("premiumBtn").addEventListener("click", openPremiumModal);

  window.addEventListener("scroll", () => setScrollArrow((window.innerHeight + window.scrollY) >= (document.body.offsetHeight - 120)));
  if ($("scrollFabBtn")) {
    setScrollArrow(false);
    $("scrollFabBtn").addEventListener("click", () => {
      const nearBottom = (window.innerHeight + window.scrollY) >= (document.body.offsetHeight - 120);
      window.scrollTo({ top: nearBottom ? 0 : document.body.scrollHeight, behavior: "smooth" });
    });
  }

  if ($("ytSearchForm")) {
    $("ytSearchForm").addEventListener("submit", async (e) => {
      e.preventDefault();
      const q = $("ytSearchInput")?.value.trim();
      const list = $("ytResultsList");
      if (!q || !list) return;
      const directId = extractYouTubeId(q);
      if (directId && (q.includes("youtube.com") || q.includes("youtu.be"))) {
        playYoutubeAsStream({ videoId: directId, title: "YouTube Video" });
        return;
      }
      list.innerHTML = `<div class="chat-msg system">Searching YouTube...</div>`;
      try {
        const res = await fetch(`/api/yt-search?q=${encodeURIComponent(q)}`);
        const videos = await res.json();
        if (!Array.isArray(videos) || videos.length === 0) { list.innerHTML = `<div class="chat-msg system">No videos found.</div>`; return; }
        list.innerHTML = videos.map(v => `
          <button type="button" class="yt-item" onclick='playYoutubeAsStream(${JSON.stringify(v).replace(/'/g, "&#39;")})'>
            <img src="${v.thumbnail}" alt="" />
            <div class="yt-item-meta"><div class="yt-item-title">${v.title}</div><div class="yt-item-sub">${v.author} • ${v.timestamp}</div></div>
          </button>`).join("");
      } catch (err) { list.innerHTML = `<div class="chat-msg system">Search failed. Check server deploy.</div>`; }
    });
  }

  if ($("loginBtn") && auth && provider) $("loginBtn").addEventListener("click", () => auth.signInWithPopup(provider).catch(err => alert("Login error: " + err.message)));
  if ($("userPill") && $("profileDropdown")) $("userPill").addEventListener("click", (e) => { e.stopPropagation(); $("profileDropdown").classList.toggle("open"); });
  document.addEventListener("click", (e) => {
    if ($("profileDropdown") && !$("profileDropdown").contains(e.target) && $("userPill") && !$("userPill").contains(e.target)) $("profileDropdown").classList.remove("open");
    if ($("roomInfoPopover") && !$("roomInfoPopover").contains(e.target) && !e.target.closest(".card-gear-btn")) $("roomInfoPopover").classList.remove("open");
  });
  if ($("copyIdBtn")) $("copyIdBtn").addEventListener("click", () => {
    if (!currentUser.uid) return;
    navigator.clipboard.writeText(currentUser.uid.slice(0, 12).toUpperCase());
    $("copyIdBtn").textContent = "Copied!"; setTimeout(() => ($("copyIdBtn").textContent = "Copy ID"), 1500);
  });
  if ($("openLogoutConfirmBtn")) $("openLogoutConfirmBtn").addEventListener("click", () => { $("profileDropdown")?.classList.remove("open"); $("logoutModal")?.classList.add("show"); });
  if ($("cancelLogoutBtn")) $("cancelLogoutBtn").addEventListener("click", () => $("logoutModal")?.classList.remove("show"));
  if ($("confirmLogoutBtn")) $("confirmLogoutBtn").addEventListener("click", () => { $("logoutModal")?.classList.remove("show"); if (auth) auth.signOut(); });

  if ($("socialFabBtn")) $("socialFabBtn").addEventListener("click", () => $("socialPanel")?.classList.toggle("open"));
  if ($("closeSocialBtn")) $("closeSocialBtn").addEventListener("click", () => $("socialPanel")?.classList.remove("open"));
  document.querySelectorAll(".social-tab").forEach(tab => {
    tab.addEventListener("click", () => {
      document.querySelectorAll(".social-tab").forEach(t => t.classList.remove("active")); tab.classList.add("active");
      const isPeople = tab.dataset.tab === "people";
      if ($("socialPeopleView")) $("socialPeopleView").style.display = isPeople ? "flex" : "none";
      if ($("socialChatView")) $("socialChatView").style.display = isPeople ? "none" : "flex";
      if (!isPeople) renderSocialChat();
    });
  });
  document.querySelectorAll('input[name="socialFilter"]').forEach(r => r.addEventListener("change", (e) => { socialFilter = e.target.value; renderSocialList(); }));
  if ($("socialSearchInput")) $("socialSearchInput").addEventListener("input", (e) => { socialSearch = e.target.value.toLowerCase(); renderSocialList(); });
  if ($("socialChatForm")) $("socialChatForm").addEventListener("submit", async (e) => {
    e.preventDefault();
    const input = $("socialChatInput"), text = input?.value.trim(); if (!text || !currentUser.uid) return;
    input.value = "";
    if (db) await db.collection("friendsChat").add({ uid: currentUser.uid, user: currentUser.name, text, createdAt: firebase.firestore.FieldValue.serverTimestamp() });
  });

  if ($("photoInput")) $("photoInput").addEventListener("change", (e) => { if (e.target.files[0]) sendQuickNote(`Selected photo: ${e.target.files[0].name}`); });
  if ($("chatForm")) $("chatForm").addEventListener("submit", (e) => {
    e.preventDefault();
    const i = $("chatInput"), t = i?.value.trim();
    if (!t || !currentRoomId || !socket) return;
    socket.emit("chat-message", { roomId: currentRoomId, user: currentUser.name, text: t }); i.value = "";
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

  if ($("createRoomForm")) $("createRoomForm").addEventListener("submit", (e) => {
    e.preventDefault();
    const newRoom = {
      id: Date.now(), isPermanent: false,
      owner: currentUser.name || "Guest", ownerUid: currentUser.uid || null,
      ownerImg: currentUser.img || "https://i.pravatar.cc/120?img=11", createdAt: Date.now(),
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
            await db.collection("users").doc(user.uid).set({
              uid: user.uid, name: currentUser.name, email: currentUser.email,
              initials: currentUser.initials, img: currentUser.img,
              lastSeen: firebase.firestore.FieldValue.serverTimestamp()
            }, { merge: true });
            const doc = await db.collection("users").doc(user.uid).get();
            const data = doc.exists ? doc.data() : {};
            myFollowing = Array.isArray(data.following) ? data.following : (Array.isArray(data.friends) ? data.friends : []);
            myFollowers = Array.isArray(data.followers) ? data.followers : [];
            updateProfileStats(); renderSocialList(); renderRoomFriends(); renderSocialChat(); startFriendsChatListener();
          } catch (err) { console.error("Firestore error:", err); }
        }
        renderRooms();
      } else {
        if (unsubscribeFriendsChat) { unsubscribeFriendsChat(); unsubscribeFriendsChat = null; }
        currentUser = { uid: null, name: "Guest", email: "", initials: "GU", img: "https://i.pravatar.cc/120?img=11" };
        myFollowing = []; myFollowers = []; friendsChatMsgs = [];
        if ($("loginBtn")) $("loginBtn").style.display = "inline-block";
        if ($("userPill")) $("userPill").style.display = "none";
        $("profileDropdown")?.classList.remove("open");
        updateProfileStats(); renderSocialList(); renderRoomFriends(); renderSocialChat(); renderRooms();
      }
    });
  }

  if (socket) {
    socket.on("connect", () => {
      const el = $("conn-status");
      if (el) { el.textContent = "Online"; el.style.color = "#10b981"; }
    });
    socket.on("disconnect", () => {
      const el = $("conn-status");
      if (el) { el.textContent = "Reconnecting..."; el.style.color = "#ef4444"; }
    });
    socket.on("yt-sync", ({ action, videoId }) => {
      const iframe = $("yt-iframe");
      if (!iframe) return;
      if (action === "load" && videoId) {
        iframe.src = `https://www.youtube-nocookie.com/embed/${videoId}?enablejsapi=1&autoplay=1`;
      } else if (action === "play") sendYTCommand("playVideo");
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
          const active = rooms.find(r => String(r.id) === String(currentRoomId));
          if (active) renderRoomStage(active.members);
        }
      }
    });
  }
}

document.addEventListener("DOMContentLoaded", initApp);
