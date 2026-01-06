class ChatApp {
    constructor() {
        this.socket = io();
        this.currentUser = null;
        this.users = new Map();
        this.typingTimer = null;
        this.isTyping = false;
        
        this.initializeElements();
        this.bindEvents();
        this.setupSocketListeners();
    }

    initializeElements() {
        // Modal elements
        this.loginModal = document.getElementById('loginModal');
        this.loginForm = document.getElementById('loginForm');
        this.usernameInput = document.getElementById('usernameInput');
        
        // Chat elements
        this.chatContainer = document.getElementById('chatContainer');
        this.messagesContainer = document.getElementById('messagesContainer');
        this.messageForm = document.getElementById('messageForm');
        this.messageInput = document.getElementById('messageInput');
        this.usersList = document.getElementById('usersList');
        this.onlineCount = document.getElementById('onlineCount');
        this.typingIndicator = document.getElementById('typingIndicator');
        this.typingText = document.getElementById('typingText');
    }

    bindEvents() {
        // Login form
        this.loginForm.addEventListener('submit', (e) => {
            e.preventDefault();
            this.joinChat();
        });

        // Message form
        this.messageForm.addEventListener('submit', (e) => {
            e.preventDefault();
            this.sendMessage();
        });

        // Typing indicator
        this.messageInput.addEventListener('input', () => {
            this.handleTyping();
        });

        // Focus on username input when modal is shown
        this.usernameInput.focus();
    }

    setupSocketListeners() {
        // User joined
        this.socket.on('userJoined', (user) => {
            this.users.set(user.id, user);
            this.updateUsersList();
            this.addSystemMessage(`${user.username} joined the chat`);
        });

        // User left
        this.socket.on('userLeft', (user) => {
            this.users.delete(user.id);
            this.updateUsersList();
            this.addSystemMessage(`${user.username} left the chat`);
        });

        // Users list
        this.socket.on('usersList', (usersList) => {
            this.users.clear();
            usersList.forEach(user => {
                this.users.set(user.id, user);
            });
            this.updateUsersList();
        });

        // New message
        this.socket.on('message', (message) => {
            this.addMessage(message);
        });

        // Typing indicator
        this.socket.on('userTyping', ({ user, isTyping }) => {
            this.updateTypingIndicator(user, isTyping);
        });

        // Connection events
        this.socket.on('connect', () => {
            console.log('Connected to server');
        });

        this.socket.on('disconnect', () => {
            console.log('Disconnected from server');
            this.addSystemMessage('Connection lost. Trying to reconnect...');
        });

        this.socket.on('reconnect', () => {
            console.log('Reconnected to server');
            this.addSystemMessage('Reconnected to server');
            if (this.currentUser) {
                this.socket.emit('join', this.currentUser);
            }
        });
    }

    joinChat() {
        const username = this.usernameInput.value.trim();
        if (!username) return;

        this.currentUser = {
            username: username,
            avatar: `https://api.dicebear.com/7.x/avataaars/svg?seed=${username}`
        };

        this.socket.emit('join', this.currentUser);
        
        // Hide modal and show chat
        this.loginModal.classList.add('hidden');
        this.chatContainer.classList.remove('hidden');
        
        // Focus on message input
        this.messageInput.focus();
        
        // Clear welcome message
        const welcomeMessage = this.messagesContainer.querySelector('.welcome-message');
        if (welcomeMessage) {
            welcomeMessage.remove();
        }
    }

    sendMessage() {
        const text = this.messageInput.value.trim();
        if (!text) return;

        this.socket.emit('message', { text });
        this.messageInput.value = '';
        
        // Stop typing indicator
        if (this.isTyping) {
            this.socket.emit('typing', false);
            this.isTyping = false;
        }
    }

    addMessage(message) {
        const messageElement = document.createElement('div');
        messageElement.className = 'message';
        
        const time = new Date(message.timestamp).toLocaleTimeString([], { 
            hour: '2-digit', 
            minute: '2-digit' 
        });

        messageElement.innerHTML = `
            <img src="${message.user.avatar}" alt="${message.user.username}" class="message-avatar">
            <div class="message-content">
                <div class="message-header">
                    <span class="message-author">${this.escapeHtml(message.user.username)}</span>
                    <span class="message-time">${time}</span>
                </div>
                <div class="message-text">${this.escapeHtml(message.text)}</div>
            </div>
        `;

        this.messagesContainer.appendChild(messageElement);
        this.scrollToBottom();
    }

    addSystemMessage(text) {
        const messageElement = document.createElement('div');
        messageElement.className = 'system-message';
        messageElement.textContent = text;
        
        this.messagesContainer.appendChild(messageElement);
        this.scrollToBottom();
    }

    updateUsersList() {
        this.usersList.innerHTML = '';
        this.onlineCount.textContent = this.users.size;

        this.users.forEach(user => {
            const userElement = document.createElement('div');
            userElement.className = 'user-item';
            
            const joinTime = new Date(user.joinedAt).toLocaleTimeString([], { 
                hour: '2-digit', 
                minute: '2-digit' 
            });

            userElement.innerHTML = `
                <img src="${user.avatar}" alt="${user.username}" class="user-avatar">
                <div class="user-info">
                    <div class="user-name">${this.escapeHtml(user.username)}</div>
                    <div class="user-status">
                        <span class="status-dot"></span>
                        Online since ${joinTime}
                    </div>
                </div>
            `;

            this.usersList.appendChild(userElement);
        });
    }

    handleTyping() {
        if (!this.isTyping) {
            this.isTyping = true;
            this.socket.emit('typing', true);
        }

        clearTimeout(this.typingTimer);
        this.typingTimer = setTimeout(() => {
            this.isTyping = false;
            this.socket.emit('typing', false);
        }, 1000);
    }

    updateTypingIndicator(user, isTyping) {
        if (isTyping) {
            this.typingText.textContent = `${user.username} is typing...`;
            this.typingIndicator.classList.remove('hidden');
        } else {
            this.typingIndicator.classList.add('hidden');
        }
    }

    scrollToBottom() {
        this.messagesContainer.scrollTop = this.messagesContainer.scrollHeight;
    }

    escapeHtml(text) {
        const div = document.createElement('div');
        div.textContent = text;
        return div.innerHTML;
    }
}

// Initialize the chat app when the page loads
document.addEventListener('DOMContentLoaded', () => {
    new ChatApp();
});