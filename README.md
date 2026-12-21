# 🐍 Snake Game - Built with Next.js

A beautiful, modern, and fully playable snake game built with **Next.js**, **React**, and **CSS**. Features an attractive neon UI/UX design with smooth animations and responsive gameplay.

## 🎮 Features

- **Beautiful Neon Design**: Modern gradient backgrounds with glassmorphic UI elements
- **Smooth Gameplay**: Responsive controls with keyboard input (Arrow Keys or WASD)
- **Score Tracking**: Real-time score display with persistent high score (stored in localStorage)
- **Progressive Difficulty**: Game speeds up as you score more points
- **Responsive Design**: Works perfectly on desktop and mobile devices
- **Game States**: Start screen, playing state, and game over screen
- **Smooth Animations**: Pulsing food animation and smooth snake movement
- **High Score Persistence**: Your best score is saved between sessions

## 🎯 Game Controls

- **Arrow Keys** or **WASD**: Move the snake
  - `↑` or `W` - Move Up
  - `↓` or `S` - Move Down
  - `←` or `A` - Move Left
  - `→` or `D` - Move Right
- **SPACE**: Start game or restart after game over
- **Click Buttons**: Use on-screen buttons for game controls

## 🚀 Getting Started

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn

### Installation

1. Navigate to the project directory:

```bash
cd snacke_game
```

2. Install dependencies:

```bash
npm install
# or
yarn install
```

### Development

Run the development server:

```bash
npm run dev
# or
yarn dev
```

Open your browser and navigate to [http://localhost:3000](http://localhost:3000)

### Production Build

Build the project:

```bash
npm run build
# or
yarn build
```

Start the production server:

```bash
npm run start
# or
yarn start
```

## 📁 Project Structure

```
snacke_game/
├── app/
│   ├── layout.tsx           # Root layout with metadata
│   ├── page.js              # Home page component
│   └── globals.css          # Global styles
├── components/
│   ├── SnakeGame.tsx        # Main game logic component
│   └── SnakeGame.module.css # Game styling
├── package.json             # Dependencies and scripts
├── tsconfig.json           # TypeScript configuration
├── tailwind.config.js      # Tailwind CSS configuration
├── postcss.config.js       # PostCSS configuration
└── README.md               # This file
```

## 🛠 Technologies Used

- **Next.js 14**: React framework for production
- **React 18**: JavaScript library for UI components
- **TypeScript**: Type-safe JavaScript
- **CSS Modules**: Scoped component styling
- **Tailwind CSS**: Utility-first CSS framework
- **localStorage API**: For high score persistence

## 🎮 How to Play

1. **Start the Game**: Press SPACE or click the "Start Game" button
2. **Move the Snake**: Use Arrow Keys or WASD to control the snake
3. **Eat Food**: Guide the snake to the apple (🍎) to eat it
4. **Grow Longer**: Each food eaten makes the snake longer and increases your score
5. **Avoid Yourself**: Don't let the snake collide with its own body
6. **Game Over**: When collision occurs, the game ends and displays your score
7. **Beat Your Record**: Try to get a higher score than your previous best!

## 🎨 Design Features

- **Neon Gradient Background**: Beautiful purple-to-indigo gradient
- **Glassmorphic UI**: Modern frosted glass effect on UI elements
- **Smooth Animations**:
  - Fade-in animation on page load
  - Pulsing food animation
  - Smooth button transitions
- **Responsive Layout**: Adapts to different screen sizes
- **Visual Feedback**: Glowing effects on snake head and UI elements

## 🔧 Customization

### Change Game Speed

Edit the `INITIAL_SPEED` constant in [components/SnakeGame.tsx](components/SnakeGame.tsx#L14):

```typescript
const INITIAL_SPEED = 150; // milliseconds
```

### Change Grid Size

Modify the grid constants in [components/SnakeGame.tsx](components/SnakeGame.tsx#L9-L10):

```typescript
const GRID_WIDTH = 20; // number of cells horizontally
const GRID_HEIGHT = 20; // number of cells vertically
```

### Change Cell Size

Adjust the `CELL_SIZE` constant in [components/SnakeGame.tsx](components/SnakeGame.tsx#L11):

```typescript
const CELL_SIZE = 30; // pixels
```

### Customize Colors

Edit the CSS variables in [components/SnakeGame.module.css](components/SnakeGame.module.css) to change colors and gradients.

## 📊 Game Mechanics

- **Starting Snake**: 1 segment at position (10, 10)
- **Grid Size**: 20x20 cells
- **Scoring**: 10 points per food eaten
- **Speed Increase**: Game speed increases every 100 points
- **Minimum Speed**: Game won't go faster than 50ms between moves
- **Wrapping**: Snake wraps around edges (exits left, enters right, etc.)

## 🐛 Known Limitations

- Snake cannot move directly backwards (e.g., if moving right, pressing left is ignored)
- Food spawns on empty cells only (never on snake body)
- Single player mode only

## 📝 License

This project is open source and available under the MIT License.

## 🤝 Contributing

Feel free to fork this project and submit pull requests with improvements!

## 🎉 Enjoy Playing!

Have fun playing the Snake Game! Challenge yourself to beat your high score! 🐍✨
