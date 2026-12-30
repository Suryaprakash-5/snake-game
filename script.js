// Game Configuration
const CONFIG = {
    canvas: {
        width: 800,
        height: 600,
        gridSize: 20
    },
    game: {
        initialSpeed: 150,
        speedIncrease: 10,
        levelUpScore: 50
    },
    colors: {
        snake: {
            head: '#4ade80',
            body: '#22c55e',
            shadow: 'rgba(74, 222, 128, 0.5)'
        },
        food: {
            main: '#ef4444',
            glow: 'rgba(239, 68, 68, 0.6)'
        },
        grid: 'rgba(255, 255, 255, 0.03)'
    }
};

// Game State
let gameState = {
    snake: [],
    direction: { x: 1, y: 0 },
    nextDirection: { x: 1, y: 0 },
    food: { x: 0, y: 0 },
    score: 0,
    highScore: 0,
    level: 1,
    gameLoop: null,
    isRunning: false,
    isPaused: false,
    speed: CONFIG.game.initialSpeed
};

// DOM Elements
const canvas = document.getElementById('gameCanvas');
const ctx = canvas.getContext('2d');
const scoreElement = document.getElementById('score');
const highScoreElement = document.getElementById('highScore');
const levelElement = document.getElementById('level');
const gameOverlay = document.getElementById('gameOverlay');
const gameOverScreen = document.getElementById('gameOverScreen');
const finalScoreElement = document.getElementById('finalScore');
const restartBtn = document.getElementById('restartBtn');
const effectsContainer = document.getElementById('effectsContainer');
const particlesContainer = document.getElementById('particles');

// Initialize Canvas with responsive sizing
function initCanvas() {
    const maxWidth = Math.min(window.innerWidth - 40, CONFIG.canvas.width);
    const maxHeight = Math.min(window.innerHeight - 200, CONFIG.canvas.height);
    
    // Maintain aspect ratio
    const aspectRatio = CONFIG.canvas.width / CONFIG.canvas.height;
    
    if (maxWidth / maxHeight > aspectRatio) {
        canvas.height = maxHeight;
        canvas.width = maxHeight * aspectRatio;
    } else {
        canvas.width = maxWidth;
        canvas.height = maxWidth / aspectRatio;
    }
}

// Handle window resize
window.addEventListener('resize', () => {
    if (!gameState.isRunning) {
        initCanvas();
        drawGrid();
    }
});

// Initialize Game
function init() {
    // Initialize canvas size
    initCanvas();
    
    // Load high score from localStorage
    gameState.highScore = parseInt(localStorage.getItem('snakeHighScore')) || 0;
    highScoreElement.textContent = gameState.highScore;
    
    // Create background particles
    createBackgroundParticles();
    
    // Setup event listeners
    setupEventListeners();
    
    // Initial draw
    drawGrid();
}

// Create animated background particles
function createBackgroundParticles() {
    for (let i = 0; i < 50; i++) {
        const particle = document.createElement('div');
        particle.className = 'particle';
        particle.style.left = Math.random() * 100 + '%';
        particle.style.top = Math.random() * 100 + '%';
        particle.style.animationDelay = Math.random() * 20 + 's';
        particle.style.animationDuration = (15 + Math.random() * 10) + 's';
        particlesContainer.appendChild(particle);
    }
}

// Setup Event Listeners
function setupEventListeners() {
    // Keyboard controls
    document.addEventListener('keydown', handleKeyPress);
    
    // Start button
    document.addEventListener('keydown', (e) => {
        if (e.code === 'Space' && !gameState.isRunning) {
            startGame();
        }
    });
    
    // Restart button
    restartBtn.addEventListener('click', () => {
        gameOverScreen.classList.remove('show');
        startGame();
    });
    
    // Touch controls for mobile
    let touchStartX = 0;
    let touchStartY = 0;
    
    canvas.addEventListener('touchstart', (e) => {
        if (!gameState.isRunning) {
            startGame();
            return;
        }
        touchStartX = e.touches[0].clientX;
        touchStartY = e.touches[0].clientY;
    });
    
    canvas.addEventListener('touchend', (e) => {
        if (!gameState.isRunning) return;
        
        const touchEndX = e.changedTouches[0].clientX;
        const touchEndY = e.changedTouches[0].clientY;
        
        const deltaX = touchEndX - touchStartX;
        const deltaY = touchEndY - touchStartY;
        
        if (Math.abs(deltaX) > Math.abs(deltaY)) {
            // Horizontal swipe
            if (deltaX > 0 && gameState.direction.x === 0) {
                gameState.nextDirection = { x: 1, y: 0 };
            } else if (deltaX < 0 && gameState.direction.x === 0) {
                gameState.nextDirection = { x: -1, y: 0 };
            }
        } else {
            // Vertical swipe
            if (deltaY > 0 && gameState.direction.y === 0) {
                gameState.nextDirection = { x: 0, y: 1 };
            } else if (deltaY < 0 && gameState.direction.y === 0) {
                gameState.nextDirection = { x: 0, y: -1 };
            }
        }
    });
}

// Handle Keyboard Input
function handleKeyPress(e) {
    if (!gameState.isRunning) return;
    
    // Pause
    if (e.code === 'KeyP') {
        togglePause();
        return;
    }
    
    // Direction controls
    switch(e.code) {
        case 'ArrowUp':
        case 'KeyW':
            if (gameState.direction.y === 0) {
                gameState.nextDirection = { x: 0, y: -1 };
            }
            break;
        case 'ArrowDown':
        case 'KeyS':
            if (gameState.direction.y === 0) {
                gameState.nextDirection = { x: 0, y: 1 };
            }
            break;
        case 'ArrowLeft':
        case 'KeyA':
            if (gameState.direction.x === 0) {
                gameState.nextDirection = { x: -1, y: 0 };
            }
            break;
        case 'ArrowRight':
        case 'KeyD':
            if (gameState.direction.x === 0) {
                gameState.nextDirection = { x: 1, y: 0 };
            }
            break;
    }
}

// Toggle Pause
function togglePause() {
    gameState.isPaused = !gameState.isPaused;
    if (gameState.isPaused) {
        clearInterval(gameState.gameLoop);
    } else {
        gameState.gameLoop = setInterval(gameLoop, gameState.speed);
    }
}

// Start Game
function startGame() {
    // Reset game state
    gameState.snake = [
        { x: 10, y: 10 },
        { x: 9, y: 10 },
        { x: 8, y: 10 }
    ];
    gameState.direction = { x: 1, y: 0 };
    gameState.nextDirection = { x: 1, y: 0 };
    gameState.score = 0;
    gameState.level = 1;
    gameState.speed = CONFIG.game.initialSpeed;
    gameState.isRunning = true;
    gameState.isPaused = false;
    
    // Update UI
    scoreElement.textContent = '0';
    levelElement.textContent = '1';
    gameOverlay.classList.add('hidden');
    
    // Spawn food
    spawnFood();
    
    // Start game loop
    if (gameState.gameLoop) {
        clearInterval(gameState.gameLoop);
    }
    gameState.gameLoop = setInterval(gameLoop, gameState.speed);
}

// Main Game Loop
function gameLoop() {
    if (gameState.isPaused) return;
    
    // Update direction
    gameState.direction = { ...gameState.nextDirection };
    
    // Calculate new head position
    const head = { ...gameState.snake[0] };
    head.x += gameState.direction.x;
    head.y += gameState.direction.y;
    
    // Check wall collision
    if (head.x < 0 || head.x >= Math.floor(canvas.width / CONFIG.canvas.gridSize) ||
        head.y < 0 || head.y >= Math.floor(canvas.height / CONFIG.canvas.gridSize)) {
        gameOver();
        return;
    }
    
    // Check self collision
    if (gameState.snake.some(segment => segment.x === head.x && segment.y === head.y)) {
        gameOver();
        return;
    }
    
    // Add new head
    gameState.snake.unshift(head);
    
    // Check food collision
    if (head.x === gameState.food.x && head.y === gameState.food.y) {
        eatFood();
    } else {
        // Remove tail if no food eaten
        gameState.snake.pop();
    }
    
    // Draw everything
    draw();
}

// Spawn Food
function spawnFood() {
    const gridWidth = Math.floor(canvas.width / CONFIG.canvas.gridSize);
    const gridHeight = Math.floor(canvas.height / CONFIG.canvas.gridSize);
    
    do {
        gameState.food.x = Math.floor(Math.random() * gridWidth);
        gameState.food.y = Math.floor(Math.random() * gridHeight);
    } while (gameState.snake.some(segment => 
        segment.x === gameState.food.x && segment.y === gameState.food.y
    ));
}

// Eat Food
function eatFood() {
    gameState.score += 10;
    scoreElement.textContent = gameState.score;
    
    // Update high score
    if (gameState.score > gameState.highScore) {
        gameState.highScore = gameState.score;
        highScoreElement.textContent = gameState.highScore;
        localStorage.setItem('snakeHighScore', gameState.highScore);
    }
    
    // Level up
    if (gameState.score % CONFIG.game.levelUpScore === 0) {
        levelUp();
    }
    
    // Create food particle effect
    createFoodParticles();
    
    // Create score popup
    createScorePopup();
    
    // Spawn new food
    spawnFood();
}

// Level Up
function levelUp() {
    gameState.level++;
    levelElement.textContent = gameState.level;
    
    // Increase speed
    gameState.speed = Math.max(50, gameState.speed - CONFIG.game.speedIncrease);
    clearInterval(gameState.gameLoop);
    gameState.gameLoop = setInterval(gameLoop, gameState.speed);
    
    // Create level up effect
    createLevelUpEffect();
}

// Create Food Particles Effect
function createFoodParticles() {
    const foodX = gameState.food.x * CONFIG.canvas.gridSize + CONFIG.canvas.gridSize / 2;
    const foodY = gameState.food.y * CONFIG.canvas.gridSize + CONFIG.canvas.gridSize / 2;
    const rect = canvas.getBoundingClientRect();
    
    for (let i = 0; i < 12; i++) {
        const particle = document.createElement('div');
        particle.className = 'food-particle';
        
        const angle = (Math.PI * 2 * i) / 12;
        const distance = 50 + Math.random() * 50;
        const tx = Math.cos(angle) * distance;
        const ty = Math.sin(angle) * distance;
        
        particle.style.left = (rect.left + foodX) + 'px';
        particle.style.top = (rect.top + foodY) + 'px';
        particle.style.setProperty('--tx', tx + 'px');
        particle.style.setProperty('--ty', ty + 'px');
        
        effectsContainer.appendChild(particle);
        
        setTimeout(() => particle.remove(), 600);
    }
}

// Create Score Popup
function createScorePopup() {
    const headX = gameState.snake[0].x * CONFIG.canvas.gridSize + CONFIG.canvas.gridSize / 2;
    const headY = gameState.snake[0].y * CONFIG.canvas.gridSize + CONFIG.canvas.gridSize / 2;
    const rect = canvas.getBoundingClientRect();
    
    const popup = document.createElement('div');
    popup.className = 'score-popup';
    popup.textContent = '+10';
    popup.style.left = (rect.left + headX) + 'px';
    popup.style.top = (rect.top + headY) + 'px';
    
    effectsContainer.appendChild(popup);
    
    setTimeout(() => popup.remove(), 1000);
}

// Create Level Up Effect
function createLevelUpEffect() {
    const levelUp = document.createElement('div');
    levelUp.className = 'level-up';
    levelUp.textContent = `Level ${gameState.level}!`;
    
    document.body.appendChild(levelUp);
    
    setTimeout(() => levelUp.remove(), 1500);
}

// Game Over
function gameOver() {
    gameState.isRunning = false;
    clearInterval(gameState.gameLoop);
    
    finalScoreElement.textContent = gameState.score;
    gameOverScreen.classList.add('show');
    
    // Shake animation
    canvas.style.animation = 'shake 0.5s ease-in-out';
    setTimeout(() => {
        canvas.style.animation = '';
    }, 500);
}

// Draw Functions
function draw() {
    // Clear canvas
    ctx.fillStyle = 'rgba(10, 14, 39, 0.8)';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    
    // Draw grid
    drawGrid();
    
    // Draw food
    drawFood();
    
    // Draw snake
    drawSnake();
}

function drawGrid() {
    ctx.strokeStyle = CONFIG.colors.grid;
    ctx.lineWidth = 1;
    
    // Vertical lines
    for (let x = 0; x <= canvas.width; x += CONFIG.canvas.gridSize) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, canvas.height);
        ctx.stroke();
    }
    
    // Horizontal lines
    for (let y = 0; y <= canvas.height; y += CONFIG.canvas.gridSize) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(canvas.width, y);
        ctx.stroke();
    }
}

function drawFood() {
    const x = gameState.food.x * CONFIG.canvas.gridSize;
    const y = gameState.food.y * CONFIG.canvas.gridSize;
    const size = CONFIG.canvas.gridSize;
    const centerX = x + size / 2;
    const centerY = y + size / 2;
    
    // Glow effect
    const gradient = ctx.createRadialGradient(centerX, centerY, 0, centerX, centerY, size);
    gradient.addColorStop(0, CONFIG.colors.food.main);
    gradient.addColorStop(0.7, CONFIG.colors.food.main);
    gradient.addColorStop(1, CONFIG.colors.food.glow);
    
    ctx.shadowBlur = 20;
    ctx.shadowColor = CONFIG.colors.food.glow;
    ctx.fillStyle = gradient;
    
    // Draw food as circle with animation
    const time = Date.now() / 200;
    const pulse = Math.sin(time) * 2 + size / 2;
    
    ctx.beginPath();
    ctx.arc(centerX, centerY, pulse - 2, 0, Math.PI * 2);
    ctx.fill();
    
    // Draw inner circle
    ctx.shadowBlur = 10;
    ctx.fillStyle = '#ff6b6b';
    ctx.beginPath();
    ctx.arc(centerX, centerY, pulse - 6, 0, Math.PI * 2);
    ctx.fill();
    
    ctx.shadowBlur = 0;
}

function drawSnake() {
    gameState.snake.forEach((segment, index) => {
        const x = segment.x * CONFIG.canvas.gridSize;
        const y = segment.y * CONFIG.canvas.gridSize;
        const size = CONFIG.canvas.gridSize;
        
        // Shadow
        ctx.shadowBlur = 15;
        ctx.shadowColor = CONFIG.colors.snake.shadow;
        
        // Different style for head
        if (index === 0) {
            // Head gradient
            const gradient = ctx.createRadialGradient(
                x + size / 2, y + size / 2, 0,
                x + size / 2, y + size / 2, size
            );
            gradient.addColorStop(0, '#6ee7b7');
            gradient.addColorStop(1, CONFIG.colors.snake.head);
            
            ctx.fillStyle = gradient;
            ctx.fillRect(x + 2, y + 2, size - 4, size - 4);
            
            // Draw eyes based on direction
            ctx.fillStyle = '#1f2937';
            ctx.shadowBlur = 0;
            
            if (gameState.direction.x === 1) { // Right
                ctx.fillRect(x + size - 7, y + 5, 3, 3);
                ctx.fillRect(x + size - 7, y + size - 8, 3, 3);
            } else if (gameState.direction.x === -1) { // Left
                ctx.fillRect(x + 4, y + 5, 3, 3);
                ctx.fillRect(x + 4, y + size - 8, 3, 3);
            } else if (gameState.direction.y === 1) { // Down
                ctx.fillRect(x + 5, y + size - 7, 3, 3);
                ctx.fillRect(x + size - 8, y + size - 7, 3, 3);
            } else if (gameState.direction.y === -1) { // Up
                ctx.fillRect(x + 5, y + 4, 3, 3);
                ctx.fillRect(x + size - 8, y + 4, 3, 3);
            }
        } else {
            // Body gradient
            const opacity = 1 - (index / gameState.snake.length) * 0.3;
            const gradient = ctx.createLinearGradient(x, y, x + size, y + size);
            gradient.addColorStop(0, CONFIG.colors.snake.body);
            gradient.addColorStop(1, '#16a34a');
            
            ctx.globalAlpha = opacity;
            ctx.fillStyle = gradient;
            ctx.fillRect(x + 3, y + 3, size - 6, size - 6);
            ctx.globalAlpha = 1;
            
            // Add shine effect
            ctx.fillStyle = 'rgba(255, 255, 255, 0.1)';
            ctx.fillRect(x + 4, y + 4, size - 8, 3);
        }
    });
    
    ctx.shadowBlur = 0;
}

// Initialize the game
init();
