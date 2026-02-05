import { writable } from 'svelte/store';

// Game config - loaded from backend or config file
let gameConfig = null;

// Load game configuration
export async function loadGameConfig() {
	try {
		const response = await fetch('/config.json');
		gameConfig = await response.json();
		return gameConfig;
	} catch (error) {
		console.error('Failed to load game vconfig:', error);
		// Fallback to defaults if config fails to load
		return getDefaultConfig();
	}
}

// Default config (fallback)
function getDefaultConfig() {
	return {
		symbols: ['W', 'K', 'Q', 'J', 'T', 'S', 'A', 'B', 'C'],
		paylines: [
			[1, 1, 1, 1, 1], [0, 0, 0, 0, 0], [2, 2, 2, 2, 2],
			[0, 1, 2, 1, 0], [2, 1, 0, 1, 2], [1, 0, 0, 0, 1],
			[1, 2, 2, 2, 1], [0, 0, 1, 2, 2], [2, 2, 1, 0, 0],
			[1, 2, 1, 0, 1]
		],
		symbolConfig: {
			  "W": {
      "name": "Wild",
      "color": "#FFD700",
      "emoji": "⭐",
      "lottiePath": "/lottie/wild.json"
    },
    "S": {
      "name": "Scatter",
      "color": "#FF1493",
      "emoji": "💎",
      "lottiePath": "/lottie/ace.json"
    },
    "K": {
      "name": "King",
      "color": "#4169E1",
      "emoji": "👑",
      "lottiePath": "/lottie/king.json"
    },
    "Q": {
      "name": "Queen",
      "color": "#9370DB",
      "emoji": "👸",
      "lottiePath": "/lottie/queen.json"
    },
    "J": {
      "name": "Jack",
      "color": "#FF6347",
      "emoji": "🃏",
      "lottiePath": "/lottie/jack.json"
    },
    "T": {
      "name": "Castle",
      "color": "#32CD32",
      "emoji": "🔟",
      "lottiePath": "/lottie/castle.json"
    },
    "A": {
      "name": "Prince",
      "color": "#FF4500",
      "emoji": "🅰️",
      "lottiePath": "/lottie/prince.json"
    },
    "B": {
      "name": "Princess",
      "color": "#FFD700",
      "emoji": "🔔",
      "lottiePath": "/lottie/princess.json"
    },
    "C": {
      "name": "Crown",
      "color": "#DC143C",
      "emoji": "🍒",
      "lottiePath": "/lottie/crown.json"
    }
			},
		paytable: {
			'W': { 3: 20, 4: 50, 5: 200 },
			'S': { 3: 50, 4: 200, 5: 500 },
			'K': { 3: 15, 4: 40, 5: 150 },
			'Q': { 3: 12, 4: 35, 5: 120 },
			'J': { 3: 10, 4: 30, 5: 100 },
			'T': { 3: 8, 4: 25, 5: 80 },
			'A': { 3: 15, 4: 40, 5: 150 },
			'B': { 3: 12, 4: 35, 5: 120 },
			'C': { 3: 10, 4: 30, 5: 100 }
		}
	};
}

// Initialize config on module load
if (!gameConfig) {
	gameConfig = getDefaultConfig();
	loadGameConfig().then(config => {
		if (config) gameConfig = config;
	});
}

// Export getters that use the loaded config
export const SYMBOLS = () => gameConfig.symbols;
export const SYMBOL_CONFIG = () => gameConfig.symbolConfig;
export const PAYLINES = () => gameConfig.paylines;
export const PAYTABLE = () => gameConfig.paytable;

// Helper function to generate random symbol
function getRandomSymbol() {
	const symbols = SYMBOLS();
	return symbols[Math.floor(Math.random() * symbols.length)];
}

// Generate initial random board
function generateRandomBoard() {
	return Array(5).fill(0).map(() => 
		Array(3).fill(0).map(() => getRandomSymbol())
	);
}

// Initial game state
const initialState = {
	balance: 1000.00,
	betAmount: 1.00,
	board: generateRandomBoard(),
	spinning: false,
	lastWin: 0,
	totalWin: 0,
	freeSpinsRemaining: 0,
	winningLines: [],
	showWinAnimation: false
};

export const gameState = writable(initialState);

// Spin function
export async function spin() {
	gameState.update(state => {
		// Deduct bet from balance (if not in free spins)
		if (state.freeSpinsRemaining === 0) {
			if (state.balance < state.betAmount) {
				alert('Insufficient balance!');
				return state;
			}
			state.balance -= state.betAmount;
		} else {
			state.freeSpinsRemaining -= 1;
		}
		
		state.spinning = true;
		state.lastWin = 0;
		state.winningLines = [];
		state.showWinAnimation = false;
		return state;
	});

	// Simulate spin delay
	await new Promise(resolve => setTimeout(resolve, 2000));

	// Generate new board
	const newBoard = Array(5).fill(0).map(() => 
		Array(3).fill(0).map(() => getRandomSymbol())
	);

	// Check for wins
	const { win, winningLines } = checkWins(newBoard);
	
	// Check for scatter free spins trigger
	const scatterCount = countScatters(newBoard);
	let freeSpinsAwarded = 0;
	if (scatterCount >= 3) {
		freeSpinsAwarded = scatterCount === 3 ? 10 : scatterCount === 4 ? 15 : 20;
	}

	gameState.update(state => {
		state.board = newBoard;
		state.spinning = false;
		state.lastWin = win;
		state.totalWin += win;
		state.balance += win;
		state.winningLines = winningLines;
		state.showWinAnimation = win > 0;
		
		if (freeSpinsAwarded > 0) {
			state.freeSpinsRemaining += freeSpinsAwarded;
		}
		
		return state;
	});
}

// Check wins on all paylines
function checkWins(board) {
	let totalWin = 0;
	const winningLines = [];

	PAYLINES().forEach((line, lineIndex) => {
		const symbols = line.map((row, reel) => board[reel][row]);
		const lineWin = calculateLineWin(symbols);
		
		if (lineWin > 0) {
			totalWin += lineWin;
			winningLines.push({
				lineIndex,
				line,
				win: lineWin,
				symbols
			});
		}
	});

	return { win: totalWin, winningLines };
}

// Calculate win for a single line
function calculateLineWin(symbols) {
	let matches = 1;
	const firstSymbol = symbols[0];
	
	// Count consecutive matches from left
	for (let i = 1; i < symbols.length; i++) {
		if (symbols[i] === firstSymbol || symbols[i] === 'W' || firstSymbol === 'W') {
			matches++;
		} else {
			break;
		}
	}
	
	// Check paytable
	const paytable = PAYTABLE();
	if (matches >= 3 && paytable[firstSymbol]) {
		return paytable[firstSymbol][matches] || 0;
	}
	
	return 0;
}

// Count scatters on board
function countScatters(board) {
	let count = 0;
	board.forEach(reel => {
		reel.forEach(symbol => {
			if (symbol === 'S') count++;
		});
	});
	return count;
}

// Change bet amount
export function changeBet(amount) {
	gameState.update(state => {
		const newBet = Math.max(0.1, Math.min(100, state.betAmount + amount));
		state.betAmount = Math.round(newBet * 100) / 100;
		return state;
	});
}
