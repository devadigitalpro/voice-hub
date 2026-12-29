const express = require('express');
const http = require('http');
const { Server } = require('socket.io');
const path = require('path');

const app = express();
const server = http.createServer(app);
const io = new Server(server, {
  cors: { origin: '*' },
  pingTimeout: 20000,
  pingInterval: 10000
});

// Prevent browser cache stuck issues after Render deployments
app.use((req, res, next) => {
  res.setHeader('Cache-Control', 'no-store, no-cache, must-revalidate, proxy-revalidate');
  res.setHeader('Pragma', 'no-cache');
  res.setHeader('Expires', '0');
  next();
});

app.use(express.static(path.join(__dirname, 'public')));

// Health check for UptimeRobot
app.get('/health', (req, res) => {
  res.json({ status: 'ok', time: Date.now() });
});

// In-memory store (keeps all existing functionality intact)
const rooms = new Map(); // roomId -> roomData

function getPublicRooms() {
  const list = [];
  for (const [id, r] of rooms.entries()) {
    list.push({
      id,
      title: r.title,
      language: r.language,
      level: r.level,
      maxUsers: r.maxUsers,
      ownerId: r.ownerId,
      ownerName: r.ownerName,
      userCount: r.users.length,
      users: r.users.map(u => ({
        socketId: u.socketId,
        name: u.name,
        avatar: u.avatar,
        isMuted: u.isMuted,
        role: u.role,
        joinedAt: u.joinedAt
      })),
      createdAt: r.createdAt
    });
  }
  return list;
}

io.on('connection', (socket) => {
  console.log('Connected:', socket.id);

  // Send initial room list
  socket.emit('rooms-list', getPublicRooms());

  // Request room list refresh
  socket.on('get-rooms', (cb) => {
    const data = getPublicRooms();
    if (typeof cb === 'function') cb({ success: true, data });
    else socket.emit('rooms-list', data);
  });

  // Create a room
  socket.on('create-room', (payload, cb) => {
    try {
      const roomId = 'room_' + Date.now() + '_' + Math.random().toString(36).slice(2, 7);
      const user = {
        socketId: socket.id,
        name: (payload.userName || 'Guest').trim(),
        avatar: payload.userAvatar || '',
        isMuted: false,
        role: 'host',
        joinedAt: Date.now()
      };

      const room = {
        id: roomId,
        title: (payload.title || 'VoiceHub Room').trim(),
        language: payload.language || 'Tamil',
        level: payload.level || 'Any Level',
        maxUsers: Math.min(Math.max(parseInt(payload.maxUsers) || 6, 2), 12),
        ownerId: socket.id,
        ownerName: user.name,
        users: [user],
        messages: [],
        welcomeEnabled: payload.welcomeEnabled !== false,
        welcomeMessage: payload.welcomeMessage || 'Welcome {name}! Feel free to speak.',
        youtubeState: { videoId: null, isPlaying: false, currentTime: 0, updatedAt: Date.now() },
        createdAt: Date.now()
      };

      rooms.set(roomId, room);
      socket.join(roomId);
      socket.data.roomId = roomId;
      socket.data.userName = user.name;

      io.emit('rooms-list', getPublicRooms());
      if (typeof cb === 'function') cb({ success: true, room });
      else socket.emit('room-created', room);
    } catch (err) {
      if (typeof cb === 'function') cb({ success: false, error: err.message });
    }
  });

  // Join a room
  socket.on('join-room', (payload, cb) => {
    try {
      const { roomId, userName, userAvatar } = payload || {};
      const room = rooms.get(roomId);
      if (!room) {
        if (typeof cb === 'function') return cb({ success: false, error: 'Room not found' });
        return socket.emit('room-error', 'Room not found');
      }

      if (room.users.length >= room.maxUsers) {
        if (typeof cb === 'function') return cb({ success: false, error: 'Room is full' });
        return socket.emit('room-error', 'Room is full');
      }

      // Remove duplicate socket if reconnecting
      room.users = room.users.filter(u => u.socketId !== socket.id);

      const user = {
        socketId: socket.id,
        name: (userName || 'Guest').trim(),
        avatar: userAvatar || '',
        isMuted: false,
        role: socket.id === room.ownerId ? 'host' : 'member',
        joinedAt: Date.now()
      };

      room.users.push(user);
      socket.join(roomId);
      socket.data.roomId = roomId;
      socket.data.userName = user.name;

      // Notify existing peers for WebRTC
      socket.to(roomId).emit('user-joined', { user, users: room.users });
      io.emit('rooms-list', getPublicRooms());

      if (typeof cb === 'function') cb({ success: true, room });

      // Auto-Welcome Message (from F4T Tools concept)
      if (room.welcomeEnabled && user.role !== 'host') {
        setTimeout(() => {
          if (!rooms.has(roomId)) return;
          const stillIn = rooms.get(roomId).users.some(u => u.socketId === socket.id);
          if (!stillIn) return;
          const welcomeMsg = {
            id: 'sys_' + Date.now(),
            senderId: 'system',
            senderName: 'VoiceHub Bot',
            text: room.welcomeMessage.replace('{name}', user.name),
            time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
            system: true
          };
          room.messages.push(welcomeMsg);
          io.to(roomId).emit('chat-message', welcomeMsg);
        }, 2000);
      }
    } catch (err) {
      if (typeof cb === 'function') cb({ success: false, error: err.message });
    }
  });

  // WebRTC Signaling
  socket.on('webrtc-offer', ({ to, offer }) => {
    io.to(to).emit('webrtc-offer', { from: socket.id, offer });
  });

  socket.on('webrtc-answer', ({ to, answer }) => {
    io.to(to).emit('webrtc-answer', { from: socket.id, answer });
  });

  socket.on('webrtc-ice', ({ to, candidate }) => {
    io.to(to).emit('webrtc-ice', { from: socket.id, candidate });
  });

  // Mute status toggle
  socket.on('toggle-mute', ({ roomId, isMuted }) => {
    const room = rooms.get(roomId);
    if (!room) return;
    const u = room.users.find(x => x.socketId === socket.id);
    if (u) {
      u.isMuted = !!isMuted;
      io.to(roomId).emit('user-mute-changed', { socketId: socket.id, isMuted: u.isMuted });
    }
  });

  // Chat messages
  socket.on('chat-message', ({ roomId, text, image }, cb) => {
    try {
      const room = rooms.get(roomId);
      if (!room) return;
      const msg = {
        id: 'm_' + Date.now() + '_' + Math.random().toString(36).slice(2, 6),
        senderId: socket.id,
        senderName: socket.data.userName || 'Guest',
        text: text || '',
        image: image || null,
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };
      room.messages.push(msg);
      if (room.messages.length > 100) room.messages.shift();
      io.to(roomId).emit('chat-message', msg);
      if (typeof cb === 'function') cb({ success: true });
    } catch (err) {
      if (typeof cb === 'function') cb({ success: false, error: err.message });
    }
  });

  // YouTube Real-Time Sync (from dmBridge concept)
  socket.on('yt-sync', ({ roomId, action, videoId, currentTime }) => {
    const room = rooms.get(roomId);
    if (!room) return;
    room.youtubeState = {
      videoId: videoId !== undefined ? videoId : room.youtubeState.videoId,
      isPlaying: action === 'play' ? true : action === 'pause' || action === 'stop' ? false : room.youtubeState.isPlaying,
      currentTime: typeof currentTime === 'number' ? currentTime : room.youtubeState.currentTime,
      updatedAt: Date.now()
    };
    socket.to(roomId).emit('yt-sync', { action, videoId: room.youtubeState.videoId, currentTime: room.youtubeState.currentTime });
  });

  // Leave room cleanly
  function leaveCurrentRoom() {
    const roomId = socket.data.roomId;
    if (!roomId) return;
    const room = rooms.get(roomId);
    if (room) {
      room.users = room.users.filter(u => u.socketId !== socket.id);
      socket.leave(roomId);
      socket.data.roomId = null;

      if (room.users.length === 0) {
        rooms.delete(roomId);
      } else {
        if (room.ownerId === socket.id) {
          room.ownerId = room.users[0].socketId;
          room.ownerName = room.users[0].name;
          room.users[0].role = 'host';
        }
        io.to(roomId).emit('user-left', { socketId: socket.id, users: room.users, ownerId: room.ownerId });
      }
      io.emit('rooms-list', getPublicRooms());
    }
  }

  socket.on('leave-room', (cb) => {
    leaveCurrentRoom();
    if (typeof cb === 'function') cb({ success: true });
  });

  socket.on('disconnect', () => {
    console.log('Disconnected:', socket.id);
    leaveCurrentRoom();
  });
});

const PORT = process.env.PORT || 3000;
server.listen(PORT, () => {
  console.log(`VoiceHub Server running on port ${PORT}`);
});
