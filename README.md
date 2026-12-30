# Realistic Snake Game

A modern, visually stunning Snake game built with HTML5 Canvas, JavaScript, and advanced CSS animations.

## Features

### Visual Effects
- 🌟 Animated floating background particles
- ✨ Glowing, pulsing game canvas with dynamic shadows
- 🐍 Realistic snake with gradient coloring and animated eyes
- 🍎 Pulsing food with radial gradient glow effects
- 💥 Particle explosion effects when eating food
- 📊 Animated score popups
- 🎯 Level-up screen transitions with rotation effects
- 💀 Game over screen with shake animation

### Gameplay
- 🎮 Multiple control options:
  - Arrow Keys
  - WASD keys
  - Touch/Swipe for mobile devices
- 📈 Progressive difficulty system
- 🏆 High score tracking (persistent with localStorage)
- ⏸️ Pause functionality (P key)
- 📊 Real-time score and level display
- 🎚️ Speed increases every level

### Technical Highlights
- Pure vanilla JavaScript (no frameworks)
- HTML5 Canvas rendering
- Advanced CSS animations and keyframes
- Glassmorphism UI effects
- Responsive design for mobile and desktop
- Smooth 60 FPS gameplay

## How to Play

1. Open `index.html` in a web browser
2. Press **SPACE** or tap the screen to start
3. Control the snake:
   - **Desktop**: Arrow Keys or WASD
   - **Mobile**: Swipe in the direction you want to move
4. Eat the red food to grow and score points
5. Press **P** to pause/resume
6. Avoid hitting walls or your own tail!

## Scoring

- Each food: **+10 points**
- Level up every **50 points**
- Speed increases with each level
- High score is saved automatically

## Installation

No installation required! Simply:

```bash
# Clone the repository
git clone https://github.com/YOUR_USERNAME/snake-game.git

# Open the game
cd snake-game
# Then open index.html in your browser
```

Or try it live: [Demo Link](#) (Add your GitHub Pages link here)

## Browser Compatibility

Works best on modern browsers:
- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+

## Screenshots

![Game Start Screen](screenshots/start.png)
![Gameplay](screenshots/gameplay.png)
![Game Over](screenshots/gameover.png)

## Development

The project structure:
```
snake-game/
├── index.html      # Main HTML file
├── style.css       # All CSS animations and styling
├── script.js       # Game logic and canvas rendering
└── README.md       # This file
```

## Customization

You can easily customize the game by modifying the `CONFIG` object in `script.js`:

```javascript
const CONFIG = {
    canvas: {
        width: 800,        // Canvas width
        height: 600,       // Canvas height
        gridSize: 20       // Size of each grid cell
    },
    game: {
        initialSpeed: 150,     // Starting speed (ms)
        speedIncrease: 10,     // Speed increase per level
        levelUpScore: 50       // Points needed for level up
    }
};
```

## Contributing

Contributions are welcome! Feel free to:
- Report bugs
- Suggest new features
- Submit pull requests

## License

MIT License - feel free to use this project for learning or personal use.

## Author

Created with ❤️ by [Suryaprakash]

## Acknowledgments

- Inspired by the classic Nokia Snake game
- Built with modern web technologies
- Thanks to the web development community

---

⭐ Star this repo if you enjoyed the game!
