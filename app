(() => {
  // === 1. Single-Tab Conflict Guard (from Free4Talk CID_ logic) ===
  const TAB_ID = 'vh_' + Date.now() + '_' + Math.random().toString(36).slice(2);
  localStorage.setItem('vh_active_tab', TAB_ID);

  window.addEventListener('storage', (e) => {
    if (e.key === 'vh_active_tab' && e.newValue && e.newValue !== TAB_ID) {
      socket.disconnect();
      document.getElementById('tab-conflict-overlay').classList.remove('hidden');
    }
  });

  document.getElementById('btn-takeover-tab').addEventListener('click', () => {
    localStorage.setItem('vh_active_tab', TAB_ID);
    window.location.reload();
  });

  // === 2. Socket Connection & Safe State ===
  const socket = io({
    reconnection: true,
    reconnectionDelay: 2000,
    reconnectionDelayMax: 8000
  });

  let currentRoom = null;
  let isMinimized = false;
  let isMuted = false;
  let unreadCount = 0;
  let roomTimerInterval = null;
  let roomJoinedAt = null;
  let activeVideoId = null;

  // Helpers
  const $ = (id) => document.getElementById(id);

  function showToast(msg) {
    const el = document.createElement('div');
    el.className = 'toast';
    el.textContent = msg;
    $('toast-container').appendChild(el);
    setTimeout(() => el.remove(), 3000);
  }

  // Fallback SVG Avatar generator (from ImageProxy concept)
  function makeAvatarUrl(name) {
    const letter = (name || 'G').trim().charAt(0).toUpperCase() || 'G';
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="80" height="80" viewBox="0 0 80 80">
      <rect width="80" height="80" rx="40" fill="#1d4ed8"/>
      <text x="50%" y="54%" dominant-baseline="middle" text-anchor="middle" fill="#fff" font-size="36" font-family="sans-serif" font-weight="bold">${letter}</text>
    </svg>`;
    return 'data:image/svg+xml;charset=UTF-8,' + encodeURIComponent(svg);
  }

  function getUserName() {
    let val = $('user-name-input').value.trim();
    if (!val) {
      val = localStorage.getItem('vh_name') || 'Guest_' + Math.floor(Math.random() * 900 + 100);
      $('user-name-input').value = val;
    }
    localStorage.setItem('vh_name', val);
    return val;
  }

  $('user-name-input').value = localStorage.getItem('vh_name') || '';

  // Connection Status UI
  socket.on('connect', () => {
    $('conn-status').textContent = 'Online';
    $('conn-status').className = 'status-pill status-online';
    socket.emit('get-rooms');
  });

  socket.on('disconnect', () => {
    $('conn-status').textContent = 'Reconnecting...';
    $('conn-status').className = 'status-pill status-offline';
  });

  // === 3. Lobby Rendering ===
  function renderRooms(list) {
    const grid = $('rooms-grid');
    if (!list || list.length === 0) {
      grid.innerHTML = '<div class="empty-state meta-text">No live rooms yet. Create one to start talking!</div>';
      return;
    }
    grid.innerHTML = '';
    list.forEach((r) => {
      const card = document.createElement('div');
      card.className = 'glass-card room-card';
      const avatars = (r.users || []).map(u => `<img class="avatar-sm" src="${u.avatar || makeAvatarUrl(u.name)}" title="${u.name}">`).join('');
      card.innerHTML = `
        <h3>${r.title}</h3>
        <div class="meta-text">${r.language} • ${r.userCount}/${r.maxUsers} people</div>
        <div class="room-avatars">${avatars}</div>
        <button class="btn btn-primary btn-block btn-join" data-id="${r.id}">Join Room</button>
      `;
      card.querySelector('.btn-join').addEventListener('click', (e) => {
        const btn = e.currentTarget;
        btn.disabled = true;
        btn.textContent = 'Joining...';
        socket.emit('join-room', {
          roomId: r.id,
          userName: getUserName(),
          userAvatar: ''
        }, (res) => {
          btn.disabled = false;
          btn.textContent = 'Join Room';
          if (res && res.success) enterRoom(res.room);
          else showToast((res && res.error) || 'Could not join room');
        });
      });
      grid.appendChild(card);
    });
  }

  socket.on('rooms-list', renderRooms);

  $('btn-refresh-rooms').addEventListener('click', () => {
    socket.emit('get-rooms');
    showToast('Rooms refreshed');
  });

  // === 4. Create Room Modal ===
  $('btn-open-create').addEventListener('click', () => $('create-modal').classList.remove('hidden'));
  $('btn-close-create').addEventListener('click', () => $('create-modal').classList.add('hidden'));

  $('create-room-form').addEventListener('submit', (e) => {
    e.preventDefault();
    const btn = $('btn-submit-create');
    btn.disabled = true;
    btn.textContent = 'Creating...';

    socket.emit('create-room', {
      title: $('create-title').value,
      language: $('create-lang').value,
      maxUsers: $('create-max').value,
      userName: getUserName()
    }, (res) => {
      btn.disabled = false;
      btn.textContent = 'Create & Join';
      if (res && res.success) {
        $('create-modal').classList.add('hidden');
        $('create-title').value = '';
        enterRoom(res.room);
      } else {
        showToast((res && res.error) || 'Error creating room');
      }
    });
  });

  // === 5. Enter / Render Active Room ===
  function enterRoom(room) {
    currentRoom = room;
    isMinimized = false;
    unreadCount = 0;
    updateUnreadBadges();

    $('lobby-view').classList.add('hidden');
    $('minimized-bar').classList.add('hidden');
    $('room-view').classList.remove('hidden');

    $('active-room-title').textContent = room.title;
    $('min-room-title').textContent = room.title;
    $('active-room-meta').textContent = `${room.language} • ${room.level} • ${room.users.length}/${room.maxUsers}`;

    renderSeats(room.users, room.ownerId);

    $('chat-messages').innerHTML = '';
    (room.messages || []).forEach(appendChatMessage);

    // Room timer
    roomJoinedAt = Date.now();
    clearInterval(roomTimerInterval);
    roomTimerInterval = setInterval(() => {
      const sec = Math.floor((Date.now() - roomJoinedAt) / 1000);
      const m = String(Math.floor(sec / 60)).padStart(2, '0');
      const s = String(sec % 60).padStart(2, '0');
      $('room-timer').textContent = `${m}:${s}`;
    }, 1000);

    // Restore YouTube state if active
    if (room.youtubeState && room.youtubeState.videoId) {
      loadYouTubeLocal(room.youtubeState.videoId);
    } else {
      stopYouTubeLocal();
    }
  }

  function renderSeats(users, ownerId) {
    const grid = $('seats-grid');
    grid.innerHTML = '';
    (users || []).forEach((u) => {
      const isHost = u.socketId === ownerId || u.role === 'host';
      const seat = document.createElement('div');
      seat.className = `seat-card ${isHost ? 'is-host' : ''}`;
      seat.innerHTML = `
        <span class="seat-mute-pill">${u.isMuted ? '🔇' : '🎙️'}</span>
        <div class="seat-avatar-wrap">
          <img src="${u.avatar || makeAvatarUrl(u.name)}" alt="${u.name}" />
        </div>
        <div class="seat-name">${u.name}</div>
        ${isHost ? '<div class="seat-badge">★ Host</div>' : ''}
      `;
      grid.appendChild(seat);
    });
  }

  // Room Socket Updates
  socket.on('user-joined', ({ user, users }) => {
    if (!currentRoom) return;
    currentRoom.users = users;
    renderSeats(users, currentRoom.ownerId);
    $('active-room-meta').textContent = `${currentRoom.language} • ${currentRoom.level} • ${users.length}/${currentRoom.maxUsers}`;
    showToast(`${user.name} joined the room`);
  });

  socket.on('user-left', ({ socketId, users, ownerId }) => {
    if (!currentRoom) return;
    currentRoom.users = users;
    currentRoom.ownerId = ownerId;
    renderSeats(users, ownerId);
    $('active-room-meta').textContent = `${currentRoom.language} • ${currentRoom.level} • ${users.length}/${currentRoom.maxUsers}`;
  });

  socket.on('user-mute-changed', ({ socketId, isMuted: m }) => {
    if (!currentRoom) return;
    const u = currentRoom.users.find(x => x.socketId === socketId);
    if (u) {
      u.isMuted = m;
      renderSeats(currentRoom.users, currentRoom.ownerId);
    }
  });

  // === 6. Controls: Mic, Minimize, Leave (Inside), Stop Stream (Far End) ===
  $('btn-toggle-mic').addEventListener('click', () => {
    if (!currentRoom) return;
    isMuted = !isMuted;
    $('btn-toggle-mic').classList.toggle('active', !isMuted);
    $('mic-icon').textContent = isMuted ? '🔇' : '🎙️';
    $('mic-label').textContent = isMuted ? 'Muted' : 'Mic On';
    socket.emit('toggle-mute', { roomId: currentRoom.id, isMuted });
  });

  $('btn-minimize-room').addEventListener('click', () => {
    if (!currentRoom) return;
    isMinimized = true;
    $('room-view').classList.add('hidden');
    $('lobby-view').classList.remove('hidden');
    $('minimized-bar').classList.remove('hidden');
  });

  $('btn-restore-room').addEventListener('click', () => {
    if (!currentRoom) return;
    isMinimized = false;
    unreadCount = 0;
    updateUnreadBadges();
    $('lobby-view').classList.add('hidden');
    $('minimized-bar').classList.add('hidden');
    $('room-view').classList.remove('hidden');
  });

  $('btn-leave-room').addEventListener('click', () => {
    if (!currentRoom) return;
    socket.emit('leave-room', () => {
      clearInterval(roomTimerInterval);
      stopYouTubeLocal();
      currentRoom = null;
      isMinimized = false;
      $('room-view').classList.add('hidden');
      $('minimized-bar').classList.add('hidden');
      $('lobby-view').classList.remove('hidden');
      showToast('Left the room');
    });
  });

  // === 7. Chat & Unread Badge ===
  function appendChatMessage(msg) {
    const box = $('chat-messages');
    const div = document.createElement('div');
    div.className = `chat-msg ${msg.system ? 'system' : ''}`;
    div.innerHTML = `<div class="msg-meta"><strong>${msg.senderName}</strong> • ${msg.time}</div><div>${msg.text}</div>`;
    box.appendChild(div);
    box.scrollTop = box.scrollHeight;
  }

  function updateUnreadBadges() {
    const show = unreadCount > 0;
    ['chat-unread-badge', 'min-unread-badge'].forEach(id => {
      const el = $(id);
      el.textContent = unreadCount;
      el.classList.toggle('hidden', !show);
    });
  }

  socket.on('chat-message', (msg) => {
    if (!currentRoom) return;
    appendChatMessage(msg);
    if (isMinimized) {
      unreadCount += 1;
      updateUnreadBadges();
    }
  });

  $('chat-form').addEventListener('submit', (e) => {
    e.preventDefault();
    const input = $('chat-input');
    const text = input.value.trim();
    if (!text || !currentRoom) return;
    input.value = '';
    socket.emit('chat-message', { roomId: currentRoom.id, text });
  });

  // Sidebar Tabs
  document.querySelectorAll('.tab-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
      document.querySelectorAll('.tab-panel').forEach(p => p.classList.remove('active'));
      btn.classList.add('active');
      $(`tab-${btn.dataset.tab}`).classList.add('active');
      if (btn.dataset.tab === 'chat') {
        unreadCount = 0;
        updateUnreadBadges();
      }
    });
  });

  // === 8. YouTube IFrame Player Sync (from dmBridge concept) ===
  function extractYouTubeId(url) {
    if (!url) return null;
    const match = url.match(/(?:v=|youtu\.be\/|embed\/)([a-zA-Z0-9_-]{11})/);
    if (match) return match[1];
    return /^[a-zA-Z0-9_-]{11}$/.test(url.trim()) ? url.trim() : null;
  }

  function sendYTCommand(func, args = []) {
    const iframe = $('yt-iframe');
    if (iframe && iframe.contentWindow) {
      iframe.contentWindow.postMessage(JSON.stringify({ event: 'command', func, args }), '*');
    }
  }

  function loadYouTubeLocal(videoId) {
    activeVideoId = videoId;
    $('yt-stage').classList.remove('hidden');
    $('btn-yt-stop').classList.remove('hidden');
    $('yt-iframe').src = `https://www.youtube-nocookie.com/embed/${videoId}?enablejsapi=1&autoplay=1`;
  }

  function stopYouTubeLocal() {
    activeVideoId = null;
    $('yt-stage').classList.add('hidden');
    $('btn-yt-stop').classList.add('hidden');
    $('yt-iframe').src = '';
  }

  $('btn-yt-load').addEventListener('click', () => {
    if (!currentRoom) return;
    const vid = extractYouTubeId($('yt-url-input').value);
    if (!vid) return showToast('Enter a valid YouTube link or 11-char ID');
    loadYouTubeLocal(vid);
    socket.emit('yt-sync', { roomId: currentRoom.id, action: 'load', videoId: vid, currentTime: 0 });
  });

  $('btn-yt-play').addEventListener('click', () => {
    sendYTCommand('playVideo');
    if (currentRoom) socket.emit('yt-sync', { roomId: currentRoom.id, action: 'play' });
  });

  $('btn-yt-pause').addEventListener('click', () => {
    sendYTCommand('pauseVideo');
    if (currentRoom) socket.emit('yt-sync', { roomId: currentRoom.id, action: 'pause' });
  });

  // Red Stop Stream Button (placed at the far end of the bar)
  $('btn-yt-stop').addEventListener('click', () => {
    stopYouTubeLocal();
    if (currentRoom) socket.emit('yt-sync', { roomId: currentRoom.id, action: 'stop', videoId: null });
    showToast('YouTube stream stopped');
  });

  socket.on('yt-sync', ({ action, videoId }) => {
    if (action === 'load' && videoId) loadYouTubeLocal(videoId);
    else if (action === 'play') sendYTCommand('playVideo');
    else if (action === 'pause') sendYTCommand('pauseVideo');
    else if (action === 'stop') stopYouTubeLocal();
  });
})();
