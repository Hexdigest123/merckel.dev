<script lang="ts">
	import { useLocale } from '$lib/i18n/locale.svelte';
	import type { Game } from '$lib/types/content';

	let { game }: { game: Game } = $props();
	const i18n = useLocale();
	let dialog: HTMLDialogElement;
	let selected = $state(0);
	let images = $derived(game.screenshots);
	let current = $derived(images[selected]);

	function step(direction: number) {
		selected = (selected + direction + images.length) % images.length;
	}

	function handleKeydown(event: KeyboardEvent) {
		if (event.key === 'ArrowLeft') step(-1);
		if (event.key === 'ArrowRight') step(1);
	}
</script>

<button
	type="button"
	class="group relative block w-full cursor-zoom-in overflow-hidden rounded-xl focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-purple-500"
	aria-label={i18n.t('enlargeScreenshot', { description: i18n.t(current.altKey) })}
	aria-haspopup="dialog"
	onclick={() => dialog.showModal()}
>
	<img src={current.src} alt={i18n.t(current.altKey)} class="aspect-video w-full object-cover" />
	<span
		class="absolute right-3 bottom-3 rounded-lg bg-slate-900/75 p-2 text-white group-hover:bg-purple-600"
	>
		<svg
			class="size-4"
			viewBox="0 0 24 24"
			fill="none"
			stroke="currentColor"
			stroke-width="2"
			aria-hidden="true"
		>
			<path d="M3 9V3h6m6 0h6v6m0 6v6h-6m-6 0H3v-6" />
		</svg>
	</span>
</button>

<div class="mt-4 flex items-center gap-3 px-1">
	{#each images as image, index (image.src)}
		<button
			type="button"
			class="w-1/4 max-w-20 cursor-pointer rounded-md opacity-70 hover:opacity-100 aria-pressed:opacity-100 aria-pressed:ring-2 aria-pressed:ring-purple-500 aria-pressed:ring-offset-2"
			aria-pressed={selected === index}
			onclick={() => (selected = index)}
		>
			<img
				src={image.src}
				alt={i18n.t(image.altKey)}
				class="aspect-video w-full rounded-md object-cover"
				loading="lazy"
			/>
		</button>
	{/each}
	<span class="ml-auto font-mono text-xs whitespace-nowrap text-slate-500">
		{selected + 1} / {images.length}
	</span>
</div>

<dialog
	bind:this={dialog}
	aria-label={game.title}
	closedby="any"
	onkeydown={handleKeydown}
	class="m-auto max-h-[95dvh] max-w-[94vw] rounded-xl bg-slate-900 text-white backdrop:bg-slate-950/85"
>
	<img
		src={current.src}
		alt={i18n.t(current.altKey)}
		class="mx-auto max-h-[75dvh] object-contain"
	/>
	<div class="flex items-center justify-center gap-3 p-2">
		<button
			type="button"
			class="size-11 cursor-pointer rounded-lg hover:bg-slate-700"
			aria-label={i18n.t('carouselPrevious')}
			onclick={() => step(-1)}>←</button
		>
		<span class="font-mono text-sm" aria-live="polite">
			{selected + 1} / {images.length}
			<span class="sr-only">{i18n.t(current.altKey)}</span>
		</span>
		<button
			type="button"
			class="size-11 cursor-pointer rounded-lg hover:bg-slate-700"
			aria-label={i18n.t('carouselNext')}
			onclick={() => step(1)}>→</button
		>
		<button
			type="button"
			class="absolute top-2 right-2 size-11 cursor-pointer rounded-full bg-slate-900/80 text-xl hover:bg-slate-900"
			aria-label={i18n.t('closeGallery')}
			onclick={() => dialog.close()}>×</button
		>
	</div>
</dialog>
