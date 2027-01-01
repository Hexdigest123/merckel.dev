<script lang="ts">
	import { resolve } from '$app/paths';
	import Section from '$lib/components/Section.svelte';
	import { games } from '$lib/data/games';
	import { useLocale } from '$lib/i18n/locale.svelte';

	const i18n = useLocale();
</script>

<Section id="games" title={i18n.t('navGames')}>
	<div class="grid gap-6 sm:grid-cols-2">
		{#each games as game (game.id)}
			<a
				href={resolve(`/games#${game.id}`)}
				class="group rounded-lg focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-purple-500"
			>
				<img
					src={game.screenshots[0].src}
					alt=""
					loading="lazy"
					decoding="async"
					class="aspect-video w-full rounded-lg object-cover"
				/>
				<h3 class="mt-3 text-lg font-semibold text-slate-900 group-hover:text-purple-600">
					{game.title}
				</h3>
				<p class="text-sm text-slate-600">{i18n.t(game.genreKey)} · {game.platform}</p>
			</a>
		{/each}
	</div>
	<a href={resolve('/games')} class="inline-block text-sm text-purple-600 hover:text-purple-700">
		{i18n.t('allGames')} <span aria-hidden="true">→</span>
	</a>
</Section>
