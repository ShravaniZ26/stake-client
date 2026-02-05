<script>
	import Reel from './Reel.svelte';
	import PaylineOverlay from './PaylineOverlay.svelte';
	import { gameState } from '$lib/stores/gameStore.js';
</script>

<div class="slot-machine">
	<div class="machine-frame">
		<div class="reels-container">
			{#each $gameState.board as reel, reelIndex}
				<Reel {reel} {reelIndex} spinning={$gameState.spinning} />
			{/each}
		</div>
		
		<PaylineOverlay winningLines={$gameState.winningLines} />
	</div>
</div>

<style>
	.slot-machine {
		display: flex;
		justify-content: center;
		margin: 30px 0;
	}

	.machine-frame {
		position: relative;
		padding: 6px;
		border-radius: 20px;
		background: url('/assets/slot_bg.jpg') center/cover no-repeat;
		overflow: visible;
		box-shadow: 
			inset 0 0 20px rgba(0, 0, 0, 0.5),
			0 10px 30px rgba(0, 0, 0, 0.3);
		border: 5px solid #f39c12;
	}

	.machine-frame::before {
		content: none;
	}

	.reels-container {
		display: grid;
		grid-template-columns: repeat(5, 1fr);
		padding: 0;
		gap: 0;
		border-radius: 10px;
		position: relative;
		z-index: 1;
	}

	@media (max-width: 768px) {
		.machine-frame {
			padding: 4px;
		}
		
		.reels-container {
			gap: 3px;
			padding: 3px;
		}
	}
</style>
