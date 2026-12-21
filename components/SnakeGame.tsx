"use client";

import React, { useState, useEffect, useRef } from "react";
import styles from "./SnakeGame.module.css";

const GRID_WIDTH = 20;
const GRID_HEIGHT = 20;
const CELL_SIZE = 30;
const INITIAL_SPEED = 150;

interface Position {
  x: number;
  y: number;
}

interface Snake {
  body: Position[];
}

type Direction = "UP" | "DOWN" | "LEFT" | "RIGHT";
type GameState = "IDLE" | "PLAYING" | "GAME_OVER";

export default function SnakeGame() {
  const [snake, setSnake] = useState<Snake>({
    body: [{ x: 10, y: 10 }],
  });
  const [food, setFood] = useState<Position>({ x: 15, y: 15 });
  const [direction, setDirection] = useState<Direction>("RIGHT");
  const [nextDirection, setNextDirection] = useState<Direction>("RIGHT");
  const [gameState, setGameState] = useState<GameState>("IDLE");
  const [score, setScore] = useState(0);
  const [highScore, setHighScore] = useState(0);
  const [speed, setSpeed] = useState(INITIAL_SPEED);

  const gameLoopRef = useRef<NodeJS.Timeout | null>(null);

  // Initialize high score from localStorage
  useEffect(() => {
    const savedHighScore = localStorage.getItem("snakeGameHighScore");
    if (savedHighScore) {
      setHighScore(parseInt(savedHighScore, 10));
    }
  }, []);

  // Handle keyboard input
  useEffect(() => {
    const handleKeyPress = (e: KeyboardEvent) => {
      switch (e.key) {
        case "ArrowUp":
        case "w":
        case "W":
          if (direction !== "DOWN") setNextDirection("UP");
          e.preventDefault();
          break;
        case "ArrowDown":
        case "s":
        case "S":
          if (direction !== "UP") setNextDirection("DOWN");
          e.preventDefault();
          break;
        case "ArrowLeft":
        case "a":
        case "A":
          if (direction !== "RIGHT") setNextDirection("LEFT");
          e.preventDefault();
          break;
        case "ArrowRight":
        case "d":
        case "D":
          if (direction !== "LEFT") setNextDirection("RIGHT");
          e.preventDefault();
          break;
        case " ":
          if (gameState === "IDLE") startGame();
          else if (gameState === "GAME_OVER") resetGame();
          e.preventDefault();
          break;
      }
    };

    window.addEventListener("keydown", handleKeyPress);
    return () => window.removeEventListener("keydown", handleKeyPress);
  }, [gameState, direction]);

  // Game loop
  useEffect(() => {
    if (gameState !== "PLAYING") return;

    gameLoopRef.current = setInterval(() => {
      setSnake((prevSnake) => {
        setDirection(nextDirection);

        const head = prevSnake.body[0];
        let newHead = { ...head };

        switch (nextDirection) {
          case "UP":
            newHead.y = (head.y - 1 + GRID_HEIGHT) % GRID_HEIGHT;
            break;
          case "DOWN":
            newHead.y = (head.y + 1) % GRID_HEIGHT;
            break;
          case "LEFT":
            newHead.x = (head.x - 1 + GRID_WIDTH) % GRID_WIDTH;
            break;
          case "RIGHT":
            newHead.x = (head.x + 1) % GRID_WIDTH;
            break;
        }

        // Check self collision
        if (
          prevSnake.body.some(
            (segment) => segment.x === newHead.x && segment.y === newHead.y,
          )
        ) {
          setGameState("GAME_OVER");
          return prevSnake;
        }

        let newBody = [newHead, ...prevSnake.body];

        // Check food collision
        if (newHead.x === food.x && newHead.y === food.y) {
          setScore((prev) => {
            const newScore = prev + 10;
            setSpeed(
              Math.max(50, INITIAL_SPEED - Math.floor(newScore / 100) * 10),
            );
            return newScore;
          });
          generateFood(newBody);
        } else {
          newBody.pop();
        }

        return { body: newBody };
      });
    }, speed);

    return () => {
      if (gameLoopRef.current) clearInterval(gameLoopRef.current);
    };
  }, [gameState, speed, nextDirection, food]);

  const generateFood = (snakeBody: Position[]) => {
    let newFood: Position;
    do {
      newFood = {
        x: Math.floor(Math.random() * GRID_WIDTH),
        y: Math.floor(Math.random() * GRID_HEIGHT),
      };
    } while (
      snakeBody.some(
        (segment) => segment.x === newFood.x && segment.y === newFood.y,
      )
    );
    setFood(newFood);
  };

  const startGame = () => {
    setGameState("PLAYING");
  };

  const resetGame = () => {
    setSnake({ body: [{ x: 10, y: 10 }] });
    setFood({ x: 15, y: 15 });
    setDirection("RIGHT");
    setNextDirection("RIGHT");
    setScore(0);
    setSpeed(INITIAL_SPEED);
    setGameState("IDLE");
  };

  const updateHighScore = () => {
    if (score > highScore) {
      setHighScore(score);
      localStorage.setItem("snakeGameHighScore", score.toString());
    }
  };

  useEffect(() => {
    if (gameState === "GAME_OVER") {
      updateHighScore();
    }
  }, [gameState]);

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <h1 className={styles.title}>🐍 Snake Game</h1>
        <div className={styles.scoreBoard}>
          <div className={styles.scoreItem}>
            <span className={styles.scoreLabel}>Score</span>
            <span className={styles.scoreValue}>{score}</span>
          </div>
          <div className={styles.scoreItem}>
            <span className={styles.scoreLabel}>High Score</span>
            <span className={styles.scoreValue}>{highScore}</span>
          </div>
        </div>
      </div>

      <div className={styles.gameContainer}>
        <div
          className={styles.gameBoard}
          style={{
            width: GRID_WIDTH * CELL_SIZE,
            height: GRID_HEIGHT * CELL_SIZE,
          }}
        >
          {/* Grid Background */}
          {Array.from({ length: GRID_HEIGHT }).map((_, y) =>
            Array.from({ length: GRID_WIDTH }).map((_, x) => (
              <div
                key={`${x}-${y}`}
                className={styles.gridCell}
                style={{
                  width: CELL_SIZE,
                  height: CELL_SIZE,
                  left: x * CELL_SIZE,
                  top: y * CELL_SIZE,
                }}
              />
            )),
          )}

          {/* Food */}
          <div
            className={styles.food}
            style={{
              width: CELL_SIZE,
              height: CELL_SIZE,
              left: food.x * CELL_SIZE,
              top: food.y * CELL_SIZE,
            }}
          >
            🍎
          </div>

          {/* Snake */}
          {snake.body.map((segment, index) => (
            <div
              key={index}
              className={`${styles.snakeSegment} ${index === 0 ? styles.head : ""}`}
              style={{
                width: CELL_SIZE,
                height: CELL_SIZE,
                left: segment.x * CELL_SIZE,
                top: segment.y * CELL_SIZE,
              }}
            >
              {index === 0 && "👀"}
            </div>
          ))}

          {/* Game Over Overlay */}
          {gameState === "GAME_OVER" && (
            <div className={styles.overlay}>
              <div className={styles.gameOverModal}>
                <h2>Game Over!</h2>
                <p>Final Score: {score}</p>
                <button onClick={resetGame} className={styles.button}>
                  Play Again
                </button>
              </div>
            </div>
          )}

          {/* Start Screen */}
          {gameState === "IDLE" && score === 0 && (
            <div className={styles.overlay}>
              <div className={styles.startModal}>
                <h2>Welcome to Snake Game!</h2>
                <p>Use Arrow Keys or WASD to move</p>
                <button onClick={startGame} className={styles.button}>
                  Start Game
                </button>
              </div>
            </div>
          )}
        </div>
      </div>

      <div className={styles.controls}>
        <div className={styles.controlsSection}>
          <h3>Controls</h3>
          <ul>
            <li>
              <kbd>↑</kbd> or <kbd>W</kbd> - Move Up
            </li>
            <li>
              <kbd>↓</kbd> or <kbd>S</kbd> - Move Down
            </li>
            <li>
              <kbd>←</kbd> or <kbd>A</kbd> - Move Left
            </li>
            <li>
              <kbd>→</kbd> or <kbd>D</kbd> - Move Right
            </li>
            <li>
              <kbd>SPACE</kbd> - Start / Restart Game
            </li>
          </ul>
        </div>
      </div>

      <div className={styles.buttons}>
        {gameState === "PLAYING" && (
          <button onClick={resetGame} className={styles.resetButton}>
            Reset Game
          </button>
        )}
        {gameState !== "IDLE" && gameState !== "PLAYING" && score > 0 && (
          <button onClick={startGame} className={styles.resetButton}>
            Play Again
          </button>
        )}
      </div>
    </div>
  );
}
