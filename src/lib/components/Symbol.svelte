<script>
	import { SYMBOL_CONFIG } from '$lib/stores/gameStore.js';
	import LottieSymbol from './LottieSymbol.svelte';
	
	export let symbol = 'K';
	
	$: config = SYMBOL_CONFIG()[symbol] || { name: symbol, color: '#fff', emoji: symbol };
</script>

<div class="symbol" style="--symbol-color: {config.color}">
	{#if config.lottiePath}
		<LottieSymbol path={config.lottiePath} />
	{:else}
		<div class="symbol-emoji">{config.emoji}</div>
	{/if}
</div>

<style>
	.symbol {
		width: 250px;
		height: 400px;
		border-radius: 12px;
		display: flex;
		flex-direction: column;
		align-items: center;
		justify-content: center;
		transition: transform 0.2s;
	}

	.symbol:hover {
		transform: scale(1.05);
	}

	.symbol-emoji {
		font-size: 2.5rem;
		line-height: 1;
	}

	.symbol-label {
		font-size: 0.9rem;
		font-weight: bold;
		color: white;
		text-shadow: 1px 1px 2px rgba(0, 0, 0, 0.8);
		margin-top: 2px;
	}

	@media (max-width: 768px) {
		.symbol {
			width: 50px;
			height: 50px;
		}
		
		.symbol-emoji {
			font-size: 1.5rem;
		}
		
		.symbol-label {
			font-size: 0.7rem;
		}
	}
</style>
