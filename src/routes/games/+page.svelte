<script lang="ts">
	import { resolve } from '$app/paths';
	import GameGallery from '$lib/components/GameGallery.svelte';
	import LanguageSwitcher from '$lib/components/LanguageSwitcher.svelte';
	import { games } from '$lib/data/games';
	import { useLocale } from '$lib/i18n/locale.svelte';

	const i18n = useLocale();
</script>

<main id="main-content" tabindex="-1" class="mx-auto max-w-5xl px-4 pt-8 pb-24 sm:px-6 lg:px-8">
	<nav
		class="mb-9 flex items-center justify-between sm:pr-44 xl:pr-8 2xl:pr-0"
		aria-label={i18n.t('navHeading')}
	>
		<a href={resolve('/#games')} class="text-sm text-slate-500 hover:text-purple-600">
			← {i18n.t('home')}
		</a>
		<LanguageSwitcher />
	</nav>

	<h1
		class="mb-6 flex items-center gap-3 text-3xl font-semibold tracking-tight text-slate-900 sm:text-4xl"
	>
		<svg
			class="size-9 text-purple-600"
			viewBox="0 0 24 24"
			fill="none"
			stroke="currentColor"
			stroke-width="1.7"
			stroke-linecap="round"
			aria-hidden="true"
		>
			<path
				d="M7 5.5h10c2 0 3.2 1.6 3.6 3.6l1.2 6.4c.6 3.4-2.7 4.7-4.6 2.4L15 15.5H9l-2.2 2.4C4.9 20.2 1.6 18.9 2.2 15.5l1.2-6.4C3.8 7.1 5 5.5 7 5.5Z"
			/>
			<path d="M6 10.5h4M8 8.5v4m7-1h.01M18 9.5h.01" />
		</svg>
		{i18n.t('navGames')}
	</h1>

	{#each games as game (game.id)}
		<article
			id={game.id}
			aria-labelledby={`${game.id}-title`}
			class="grid scroll-mt-14 gap-y-5 border-t border-slate-200 py-8 md:grid-cols-[1.1fr_1fr] md:gap-x-8 md:py-10 lg:gap-x-12"
		>
			<header class="md:col-start-2 md:self-end">
				<p class="font-mono text-xs tracking-wider text-purple-700 uppercase">
					{i18n.t(game.genreKey)}
				</p>
				<h2
					id={`${game.id}-title`}
					class="mt-2 text-2xl font-bold tracking-tight text-slate-900 lg:text-3xl"
				>
					{game.title}
				</h2>
				<div class="mt-3 flex flex-wrap gap-x-5 gap-y-2 text-sm text-slate-600">
					<span class="inline-flex items-center gap-2">
						<svg
							class="size-4"
							viewBox="0 0 24 24"
							fill="none"
							stroke="currentColor"
							stroke-width="1.8"
							aria-hidden="true"
						>
							<rect x="2" y="3" width="20" height="14" rx="2" />
							<path d="M12 17v4m-5 0h10" />
						</svg>
						{game.platform}
					</span>
					<span class="inline-flex items-center gap-2">
						<svg
							class="size-4"
							viewBox="0 0 24 24"
							fill="none"
							stroke="currentColor"
							stroke-width="1.8"
							aria-hidden="true"
						>
							<circle cx="9" cy="7" r="4" />
							<path
								d="M2 21v-2a5 5 0 0 1 5-5h4a5 5 0 0 1 5 5v2M16 3.2a4 4 0 0 1 0 7.6m2 3.4a5 5 0 0 1 4 4.8v2"
							/>
						</svg>
						{i18n.t(game.modeKey)}
					</span>
				</div>
			</header>

			<div class="md:col-start-1 md:row-span-2 md:row-start-1 md:self-center">
				<GameGallery {game} />
			</div>

			<div class="md:col-start-2">
				<p class="leading-relaxed text-slate-600">{i18n.t(game.descriptionKey)}</p>
				<div class="mt-6 flex flex-wrap items-center gap-5 text-sm font-semibold">
					<a
						href={game.link.url}
						rel="external noreferrer"
						target="_blank"
						class="inline-flex items-center gap-2 rounded-lg bg-purple-600 px-4 py-3 text-white hover:bg-purple-700"
					>
						{i18n.t(game.link.labelKey)}
						<svg
							class="size-4"
							viewBox="0 0 24 24"
							fill="none"
							stroke="currentColor"
							stroke-width="2"
							aria-hidden="true"
						>
							<path d="M5 19 19 5M6 5h13v13" />
						</svg>
					</a>
					{#if game.github}
						<a
							href={game.github}
							rel="external noreferrer"
							target="_blank"
							aria-label="GitHub: {i18n.t('openSourceCode', { title: game.title })}"
							class="text-slate-700 hover:text-purple-700"
						>
							GitHub ↗
						</a>
					{/if}
				</div>
			</div>
		</article>
	{/each}
</main>
