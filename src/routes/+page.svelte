<script>
	import SlotMachine from '$lib/components/SlotMachine.svelte';
	import GameControls from '$lib/components/GameControls.svelte';
	import WinDisplay from '$lib/components/WinDisplay.svelte';
	import { gameState } from '$lib/stores/gameStore.js';
</script>

<main>
	<div class="game-container">
		<header>
			<h1>🎰 Custom 5x3 High Volatility Slot</h1>
			<div class="game-info">
				<div class="info-item">
					<span class="label">Balance:</span>
					<span class="value">${$gameState.balance.toFixed(2)}</span>
				</div>
				<div class="info-item">
					<span class="label">Bet:</span>
					<span class="value">${$gameState.betAmount.toFixed(2)}</span>
				</div>
				{#if $gameState.freeSpinsRemaining > 0}
					<div class="info-item free-spins">
						<span class="label">Free Spins:</span>
						<span class="value">{$gameState.freeSpinsRemaining}</span>
					</div>
				{/if}
			</div>
		</header>

		<WinDisplay />
		
		<SlotMachine />
		
		<GameControls />
		
		<footer>
			<p>10 Paylines • RTP: 96% • Max Win: 10,000x</p>
		</footer>
	</div>
</main>

<style>
	main {
		width: 100%;
		min-height: 100vh;
		display: flex;
		justify-content: center;
		align-items: center;
		padding: 20px;
	}

	.game-container {
		background: rgba(0, 0, 0, 0.4);
		border-radius: 20px;
		padding: 30px;
		box-shadow: 0 10px 50px rgba(0, 0, 0, 0.5);
		max-width: 900px;
		width: 100%;
	}

	header {
		text-align: center;
		margin-bottom: 30px;
	}

	h1 {
		font-size: 2.5rem;
		margin-bottom: 20px;
		text-shadow: 2px 2px 4px rgba(0, 0, 0, 0.5);
	}

	.game-info {
		display: flex;
		justify-content: center;
		gap: 30px;
		flex-wrap: wrap;
	}

	.info-item {
		background: rgba(255, 255, 255, 0.1);
		padding: 10px 20px;
		border-radius: 10px;
		display: flex;
		gap: 10px;
		align-items: center;
	}

	.info-item.free-spins {
		background: linear-gradient(135deg, #ffd700 0%, #ffed4e 100%);
		color: #000;
		font-weight: bold;
		animation: pulse 1s infinite;
	}

	@keyframes pulse {
		0%, 100% { transform: scale(1); }
		50% { transform: scale(1.05); }
	}

	.label {
		font-weight: bold;
		opacity: 0.8;
	}

	.value {
		font-size: 1.2rem;
		font-weight: bold;
	}

	footer {
		text-align: center;
		margin-top: 30px;
		opacity: 0.7;
		font-size: 0.9rem;
	}

	@media (max-width: 768px) {
		h1 {
			font-size: 1.8rem;
		}
		
		.game-info {
			gap: 15px;
		}
	}
</style>
