<script>
	import { gameState, spin, changeBet } from '$lib/stores/gameStore.js';
	
	async function handleSpin() {
		if ($gameState.spinning) return;
		await spin();
	}
</script>

<div class="controls">
	<div class="bet-controls">
		<button 
			class="bet-btn" 
			on:click={() => changeBet(-0.1)}
			disabled={$gameState.spinning || $gameState.betAmount <= 0.1}
		>
			−
		</button>
		<div class="bet-display">
			<span class="bet-label">BET</span>
			<span class="bet-amount">${$gameState.betAmount.toFixed(2)}</span>
		</div>
		<button 
			class="bet-btn" 
			on:click={() => changeBet(0.1)}
			disabled={$gameState.spinning || $gameState.betAmount >= 100}
		>
			+
		</button>
	</div>

	<button 
		class="spin-button" 
		on:click={handleSpin}
		disabled={$gameState.spinning || ($gameState.balance < $gameState.betAmount && $gameState.freeSpinsRemaining === 0)}
	>
		{#if $gameState.spinning}
			<span class="spinner">🔄</span>
			SPINNING...
		{:else if $gameState.freeSpinsRemaining > 0}
			FREE SPIN
		{:else}
			SPIN
		{/if}
	</button>

	<div class="quick-actions">
		<button 
			class="quick-btn" 
			on:click={() => changeBet(0.5)}
			disabled={$gameState.spinning}
		>
			+$0.50
		</button>
		<button 
			class="quick-btn" 
			on:click={() => changeBet(1.0)}
			disabled={$gameState.spinning}
		>
			+$1.00
		</button>
		<button 
			class="quick-btn" 
			on:click={() => changeBet(5.0)}
			disabled={$gameState.spinning}
		>
			+$5.00
		</button>
	</div>
</div>

<style>
	.controls {
		display: flex;
		flex-direction: column;
		gap: 20px;
		align-items: center;
		margin: 30px 0;
	}

	.bet-controls {
		display: flex;
		align-items: center;
		gap: 20px;
	}

	.bet-btn {
		width: 50px;
		height: 50px;
		font-size: 2rem;
		background: linear-gradient(135deg, #34495e 0%, #2c3e50 100%);
		color: white;
		border-radius: 10px;
		box-shadow: 0 4px 6px rgba(0, 0, 0, 0.3);
		transition: all 0.2s;
	}

	.bet-btn:hover:not(:disabled) {
		background: linear-gradient(135deg, #3d566e 0%, #34495e 100%);
		transform: translateY(-2px);
		box-shadow: 0 6px 8px rgba(0, 0, 0, 0.4);
	}

	.bet-btn:active:not(:disabled) {
		transform: translateY(0);
	}

	.bet-display {
		background: rgba(0, 0, 0, 0.5);
		padding: 15px 30px;
		border-radius: 10px;
		text-align: center;
		min-width: 120px;
	}

	.bet-label {
		display: block;
		font-size: 0.8rem;
		opacity: 0.7;
		margin-bottom: 5px;
	}

	.bet-amount {
		display: block;
		font-size: 1.5rem;
		font-weight: bold;
	}

	.spin-button {
		width: 200px;
		height: 80px;
		font-size: 1.8rem;
		font-weight: bold;
		background: linear-gradient(135deg, #e74c3c 0%, #c0392b 100%);
		color: white;
		border-radius: 15px;
		box-shadow: 
			0 8px 15px rgba(231, 76, 60, 0.4),
			inset 0 2px 5px rgba(255, 255, 255, 0.3);
		transition: all 0.3s;
		position: relative;
		overflow: hidden;
	}

	.spin-button::before {
		content: '';
		position: absolute;
		top: -50%;
		left: -50%;
		width: 200%;
		height: 200%;
		background: linear-gradient(45deg, transparent, rgba(255, 255, 255, 0.3), transparent);
		transform: rotate(45deg);
		animation: shine 3s infinite;
	}

	@keyframes shine {
		0% { left: -50%; }
		50%, 100% { left: 150%; }
	}

	.spin-button:hover:not(:disabled) {
		background: linear-gradient(135deg, #ff6b5e 0%, #e74c3c 100%);
		transform: translateY(-3px);
		box-shadow: 
			0 12px 20px rgba(231, 76, 60, 0.5),
			inset 0 2px 5px rgba(255, 255, 255, 0.4);
	}

	.spin-button:active:not(:disabled) {
		transform: translateY(0);
	}

	.spin-button:disabled {
		background: #7f8c8d;
		box-shadow: none;
	}

	.spinner {
		display: inline-block;
		animation: rotate 1s linear infinite;
	}

	@keyframes rotate {
		from { transform: rotate(0deg); }
		to { transform: rotate(360deg); }
	}

	.quick-actions {
		display: flex;
		gap: 10px;
	}

	.quick-btn {
		padding: 10px 20px;
		background: rgba(255, 255, 255, 0.1);
		color: white;
		border-radius: 8px;
		font-size: 0.9rem;
		transition: all 0.2s;
	}

	.quick-btn:hover:not(:disabled) {
		background: rgba(255, 255, 255, 0.2);
		transform: translateY(-2px);
	}

	@media (max-width: 768px) {
		.spin-button {
			width: 150px;
			height: 60px;
			font-size: 1.4rem;
		}
		
		.bet-controls {
			gap: 10px;
		}
		
		.quick-actions {
			flex-wrap: wrap;
			justify-content: center;
		}
	}
</style>
