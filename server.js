const express = require('express');
const http = require('http');
const socketIo = require('socket.io');
const path = require('path');
const { v4: uuidv4 } = require('uuid');

const app = express();
const server = http.createServer(app);
const io = socketIo(server);

// Serve static files
app.use(express.static(path.join(__dirname, 'public')));

// Store connected users
const users = new Map();
const rooms = new Map();

io.on('connection', (socket) => {
  console.log('User connected:', socket.id);

  // Handle user joining
  socket.on('join', (userData) => {
    const user = {
      id: socket.id,
      username: userData.username,
      avatar: userData.avatar || `https://api.dicebear.com/7.x/avataaars/svg?seed=${userData.username}`,
      joinedAt: new Date()
    };
    
    users.set(socket.id, user);
    socket.broadcast.emit('userJoined', user);
    
    // Send current users list to new user
    socket.emit('usersList', Array.from(users.values()));
    
    console.log(`${user.username} joined the chat`);
  });

  // Handle new message
  socket.on('message', (messageData) => {
    const user = users.get(socket.id);
    if (user) {
      const message = {
        id: uuidv4(),
        text: messageData.text,
        user: user,
        timestamp: new Date(),
        type: 'message'
      };
      
      io.emit('message', message);
      console.log(`Message from ${user.username}: ${messageData.text}`);
    }
  });

  // Handle typing indicator
  socket.on('typing', (isTyping) => {
    const user = users.get(socket.id);
    if (user) {
      socket.broadcast.emit('userTyping', { user, isTyping });
    }
  });

  // Handle disconnect
  socket.on('disconnect', () => {
    const user = users.get(socket.id);
    if (user) {
      users.delete(socket.id);
      socket.broadcast.emit('userLeft', user);
      console.log(`${user.username} left the chat`);
    }
  });
});

const PORT = process.env.PORT || 3000;
server.listen(PORT, () => {
  console.log(`Chat server running on port ${PORT}`);
  console.log(`Open http://localhost:${PORT} in your browser`);
});