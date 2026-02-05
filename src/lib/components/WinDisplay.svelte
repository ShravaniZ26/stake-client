<script>
	import { gameState } from '$lib/stores/gameStore.js';
	import { fade, scale } from 'svelte/transition';
</script>

{#if $gameState.showWinAnimation && $gameState.lastWin > 0}
	<div class="win-display" in:scale={{ duration: 500 }} out:fade={{ duration: 300 }}>
		<div class="win-amount">
			<span class="win-label">WIN!</span>
			<span class="win-value">${$gameState.lastWin.toFixed(2)}</span>
			<span class="win-multiplier">{($gameState.lastWin / $gameState.betAmount).toFixed(1)}x</span>
		</div>
		{#if $gameState.lastWin >= $gameState.betAmount * 10}
			<div class="big-win-text">🎉 BIG WIN! 🎉</div>
		{/if}
	</div>
{/if}

<style>
	.win-display {
		position: fixed;
		top: 50%;
		left: 50%;
		transform: translate(-50%, -50%);
		z-index: 1000;
		text-align: center;
		pointer-events: none;
	}

	.win-amount {
		background: linear-gradient(135deg, #FFD700 0%, #FFA500 100%);
		padding: 30px 60px;
		border-radius: 20px;
		box-shadow: 
			0 10px 40px rgba(255, 215, 0, 0.6),
			inset 0 2px 10px rgba(255, 255, 255, 0.5);
		border: 4px solid #fff;
		display: flex;
		flex-direction: column;
		gap: 10px;
		animation: win-pulse 0.5s ease-in-out infinite;
	}

	@keyframes win-pulse {
		0%, 100% {
			transform: scale(1);
		}
		50% {
			transform: scale(1.05);
		}
	}

	.win-label {
		font-size: 2rem;
		font-weight: bold;
		color: #8B0000;
		text-shadow: 2px 2px 4px rgba(0, 0, 0, 0.3);
	}

	.win-value {
		font-size: 3rem;
		font-weight: bold;
		color: #fff;
		text-shadow: 3px 3px 6px rgba(0, 0, 0, 0.5);
	}

	.win-multiplier {
		font-size: 1.5rem;
		color: #8B0000;
		font-weight: bold;
	}

	.big-win-text {
		margin-top: 20px;
		font-size: 2.5rem;
		font-weight: bold;
		color: #FFD700;
		text-shadow: 
			0 0 10px #FFD700,
			0 0 20px #FFD700,
			2px 2px 4px rgba(0, 0, 0, 0.5);
		animation: rainbow 2s linear infinite;
	}

	@keyframes rainbow {
		0% { filter: hue-rotate(0deg); }
		100% { filter: hue-rotate(360deg); }
	}

	@media (max-width: 768px) {
		.win-amount {
			padding: 20px 40px;
		}
		
		.win-label {
			font-size: 1.5rem;
		}
		
		.win-value {
			font-size: 2rem;
		}
		
		.big-win-text {
			font-size: 1.8rem;
		}
	}
</style>
