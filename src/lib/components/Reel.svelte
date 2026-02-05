<script>
	import { onMount } from 'svelte';
	import Symbol from './Symbol.svelte';
	import { SYMBOLS } from '$lib/stores/gameStore.js';
	
	export let reel = [];
	export let reelIndex = 0;
	export let spinning = false;
	
	let reelElement;
	let reelStrip;
	let displayReel = [];
	let spinDistance = 0;
	
	// Generate extra random symbols for spin animation
	function getExtraSymbols(count) {
		const symbols = SYMBOLS();
		return Array(count).fill(0).map(() => symbols[Math.floor(Math.random() * symbols.length)]);
	}
	
	// Create extended reel with padding symbols
	$: {
		if (spinning) {
			// Add many symbols before final result for scrolling effect
			displayReel = [...getExtraSymbols(20), ...reel, ...getExtraSymbols(10)];
		} else {
			displayReel = reel;
		}
	}
	
	$: if (spinning) {
		startSpin();
	} else {
		stopSpin();
	}
	
	function startSpin() {
		if (reelStrip) {
			const delay = reelIndex * 150;
			setTimeout(() => {
				// Animate to a large distance to simulate spinning
				spinDistance = 2000 + Math.random() * 500;
				reelStrip.style.transition = 'transform 2s cubic-bezier(0.25, 0.46, 0.45, 0.94)';
				reelStrip.style.transform = `translateY(-${spinDistance}px)`;
			}, delay);
		}
	}
	
	function stopSpin() {
		if (reelStrip) {
			const delay = reelIndex * 150 + 2000; // Wait for spin animation
			setTimeout(() => {
				// Reset transform to 0 so the final 3 symbols are visible
				reelStrip.style.transition = 'transform 0.3s ease-out';
				reelStrip.style.transform = `translateY(0)`;
			}, delay);
		}
	}
</script>

<div class="reel" bind:this={reelElement}>
	<div class="reel-strip" bind:this={reelStrip}>
		{#each displayReel as symbol, symbolIndex (symbolIndex)}
			<div class="symbol-position" data-row={symbolIndex}>
				<Symbol {symbol} />
			</div>
		{/each}
	</div>
</div>

<style>
	.reel {
		position: relative;
		width: 150px;
		height: 300px;
		overflow: hidden;
		border-radius: 10px;
		box-shadow: inset 0 0 10px rgba(0, 0, 0, 0.5);
	}

	.reel-strip {
		display: flex;
		flex-direction: column;
		transform: translateY(0);
		will-change: transform;
	}

	.symbol-position {
		height: 100px;
		display: flex;
		align-items: center;
		justify-content: center;
		flex-shrink: 0;
	}

	@media (max-width: 768px) {
		.reel {
			width: 72px;
			height: 216px;
		}
		
		.symbol-position {
			height: 72px;
		}
	}
</style>
