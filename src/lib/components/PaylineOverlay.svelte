<script>
	export let winningLines = [];
	
	// Colors for different paylines
	const lineColors = [
		'#FF0000', '#00FF00', '#0000FF', '#FFFF00', '#FF00FF',
		'#00FFFF', '#FFA500', '#FF1493', '#32CD32', '#9370DB'
	];
</script>

<svg class="payline-overlay" viewBox="0 0 550 330" xmlns="http://www.w3.org/2000/svg">
	{#each winningLines as { lineIndex, line }, i}
		{@const color = lineColors[lineIndex % lineColors.length]}
		<polyline
			points={line.map((row, reel) => `${reel * 110 + 55},${row * 100 + 65}`).join(' ')}
			fill="none"
			stroke={color}
			stroke-width="4"
			opacity="0.8"
			class="winning-line"
			style="animation-delay: {i * 0.2}s"
		/>
	{/each}
</svg>

<style>
	.payline-overlay {
		position: absolute;
		top: 30px;
		left: 30px;
		width: calc(100% - 60px);
		height: calc(100% - 60px);
		pointer-events: none;
		z-index: 10;
	}

	.winning-line {
		animation: pulse-line 1s ease-in-out infinite;
		filter: drop-shadow(0 0 5px currentColor);
	}

	@keyframes pulse-line {
		0%, 100% {
			opacity: 0.8;
			stroke-width: 4;
		}
		50% {
			opacity: 1;
			stroke-width: 6;
		}
	}
</style>
