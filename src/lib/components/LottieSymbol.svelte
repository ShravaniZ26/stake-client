<script>
	import { onMount, onDestroy } from 'svelte';
	import lottie from 'lottie-web';

	export let path = '';
	export let loop = true;
	export let autoplay = true;

	let container;
	let animation;

	onMount(() => {
		if (!path || !container) return;
		animation = lottie.loadAnimation({
			container,
			renderer: 'svg',
			loop,
			autoplay,
			path
		});
	});

	onDestroy(() => {
		if (animation) animation.destroy();
	});
</script>

<div class="lottie" bind:this={container}></div>

<style>
	.lottie {
		width: 100%;
		height: 100%;
		display: flex;
		align-items: center;
		justify-content: center;
	}
</style>
