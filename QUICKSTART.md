# Quick Start Guide - Snake Game 🐍

## Setup Complete! ✅

Your beautiful snake game is ready to play! Here's how to get started:

### 1. Start the Development Server

Open your terminal and run:

```bash
npm run dev
```

This will start the Next.js development server.

### 2. Open in Browser

Once the server is running, open your browser and go to:

```
http://localhost:3000
```

You'll see the Snake Game with its beautiful neon UI!

### 3. Play the Game

- **Start**: Press SPACE or click "Start Game" button
- **Move**: Use Arrow Keys (↑↓←→) or WASD keys
- **Eat Food**: Guide the snake (🐍) to the apple (🍎)
- **Grow**: Each apple eaten grows the snake and increases your score
- **Game Over**: Avoid hitting yourself!

### 4. Game Features

✨ **Beautiful Neon Design**

- Gradient purple-to-indigo background
- Glassmorphic UI elements
- Smooth animations and effects

🎯 **Game Mechanics**

- Real-time score tracking
- Persistent high score (saved in your browser)
- Progressive difficulty (speeds up as you score)
- Responsive controls
- Works on desktop and mobile

### 5. Build for Production

When ready to deploy:

```bash
npm run build
npm run start
```

### File Structure

```
snacke_game/
├── app/
│   ├── layout.tsx          # Page layout
│   ├── page.js             # Home page
│   └── globals.css         # Global styles
├── components/
│   ├── SnakeGame.tsx       # Game logic & UI
│   └── SnakeGame.module.css # Neon styling
├── package.json            # Dependencies
└── README.md              # Full documentation
```

### Customization

Want to customize the game? Check the README.md for:

- Change grid size
- Adjust game speed
- Modify colors
- Customize cell size

### Troubleshooting

**Port 3000 already in use?**

```bash
npm run dev -- -p 3001
```

**Need to clean install?**

```bash
rm -r node_modules
npm install
```

### Documentation

For full documentation, gameplay details, and advanced customization, see [README.md](README.md)

---

Enjoy your game! Challenge yourself to beat the high score! 🎮✨
