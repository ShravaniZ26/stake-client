# Custom 5x3 Slot Game Frontend

Svelte frontend for the custom 5x3 high volatility slot game.

## Features

- 5x3 reel grid with spinning animations
- 10 paylines with visual overlay
- Free spins feature (triggered by 3+ scatters)
- Win animations and displays
- Bet controls
- Responsive design

## Installation

```bash
npm install
```

## Development

```bash
npm run dev
```

Visit: http://localhost:5173

## Build

```bash
npm run build
```

## Game Symbols

- **W** (Wild) - ⭐ Substitutes for all symbols except Scatter
- **S** (Scatter) - 💎 Triggers free spins (3+ = 10, 4 = 15, 5 = 20 spins)
- **K** (King) - 👑
- **Q** (Queen) - 👸
- **J** (Jack) - 🃏
- **T** (Ten) - 🔟
- **A** (Ace) - 🅰️
- **B** (Bell) - 🔔
- **C** (Cherry) - 🍒

## Backend Integration

To connect to your Python backend:

1. Update `src/lib/stores/gameStore.js`
2. Replace `spin()` function with API call:

```javascript
export async function spin() {
    const response = await fetch('http://localhost:8000/api/spin', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
            bet: get(gameState).betAmount,
            freeSpins: get(gameState).freeSpinsRemaining
        })
    });
    
    const data = await response.json();
    gameState.update(state => ({
        ...state,
        board: data.board,
        lastWin: data.win,
        winningLines: data.winningLines
    }));
}
```

## Customization

- **Symbols**: Edit `SYMBOL_CONFIG` in `gameStore.js`
- **Colors**: Modify CSS variables in components
- **Paytable**: Update `PAYTABLE` in `gameStore.js`
- **Animations**: Adjust timing in component styles

## File Structure

```
src/
├── lib/
│   ├── components/
│   │   ├── SlotMachine.svelte    # Main game container
│   │   ├── Reel.svelte            # Individual reel
│   │   ├── Symbol.svelte          # Symbol display
│   │   ├── PaylineOverlay.svelte  # Winning lines
│   │   ├── WinDisplay.svelte      # Win popup
│   │   └── GameControls.svelte    # Bet/spin controls
│   └── stores/
│       └── gameStore.js            # Game state management
├── routes/
│   ├── +layout.svelte
│   └── +page.svelte               # Main page
├── app.css                        # Global styles
└── app.html                       # HTML template
```
