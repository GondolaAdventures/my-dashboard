# Minesweeper

A classic Minesweeper game that runs entirely in the browser, built with plain HTML, CSS, and JavaScript. No build step or dependencies.

## Features

- Three difficulties: Beginner (9×9, 10), Intermediate (16×16, 40), Expert (16×30, 99)
- Left-click to reveal, right-click to flag
- Flood-fill reveal for empty cells
- Mine counter and live timer
- Safe first click (mines are never placed on or next to your first cell)
- Win/lose detection with an emoji status face (🙂 / 😵 / 😎)

## Project structure

```
my-dashboard/
├── index.html   # Game markup: panel, board, controls
├── styles.css   # Board, cells, and number colors
├── script.js    # Game logic (mines, reveal, flag, timer, win/lose)
└── README.md
```

## Run locally

Open `index.html` in your browser. That's it.

## How to play

- **Left-click** a cell to reveal it.
- **Right-click** a cell to place or remove a flag 🚩.
- Numbers show how many mines touch that cell.
- Reveal every safe cell to win; hit a mine and it's game over.
- Click the face or **New Game** to restart.
