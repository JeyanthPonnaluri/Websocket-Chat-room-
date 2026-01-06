# WebSocket Chat Application

A beautiful, real-time web chat application built with WebSocket communication using Socket.IO.

## Features

- **Real-time messaging** with WebSocket communication
- **Beautiful, modern UI** with gradient backgrounds and smooth animations
- **User avatars** automatically generated based on username
- **Online users list** with real-time updates
- **Typing indicators** to show when users are typing
- **System notifications** for user join/leave events
- **Responsive design** that works on desktop and mobile
- **Auto-reconnection** when connection is lost

## Technologies Used

- **Backend**: Node.js, Express.js, Socket.IO
- **Frontend**: HTML5, CSS3, JavaScript (ES6+)
- **UI**: Custom CSS with modern design patterns
- **Icons**: Font Awesome
- **Fonts**: Google Fonts (Inter)

## Installation

1. Install dependencies:
```bash
npm install
```

2. Start the server:
```bash
npm start
```

3. Open your browser and navigate to:
```
http://localhost:3000
```

## Development

For development with auto-restart:
```bash
npm run dev
```

## Usage

1. Enter your username in the login modal
2. Start chatting with other users in real-time
3. See who's online in the sidebar
4. Watch typing indicators when others are typing
5. Enjoy the beautiful, responsive interface

## Project Structure

```
├── server.js          # Express server with Socket.IO
├── package.json       # Dependencies and scripts
├── public/
│   ├── index.html     # Main HTML file
│   ├── styles.css     # Beautiful CSS styling
│   └── script.js      # Client-side JavaScript
└── README.md          # This file
```

## Features in Detail

### Real-time Communication
- Uses Socket.IO for reliable WebSocket communication
- Handles connection drops and auto-reconnection
- Broadcasts messages to all connected users instantly

### Beautiful UI
- Modern gradient backgrounds
- Smooth animations and transitions
- Clean, intuitive interface design
- Responsive layout for all screen sizes

### User Experience
- Auto-generated avatars using DiceBear API
- Real-time online user count
- Typing indicators for better interaction
- System messages for user events
- Smooth scrolling message history

The application is ready to use and provides a complete chat experience with a professional, modern interface.