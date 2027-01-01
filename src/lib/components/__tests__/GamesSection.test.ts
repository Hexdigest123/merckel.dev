import { render } from 'svelte/server';
import { describe, expect, it } from 'vitest';
import GamesSection from '$lib/components/sections/GamesSection.svelte';
import { games } from '$lib/data/games';

describe('GamesSection', () => {
	it('links the home previews to each showcase and the games overview', () => {
		const { body } = render(GamesSection);
		expect(body).toContain('id="games"');
		expect(body).toContain('href="/games"');
		for (const game of games) {
			expect(body).toContain(`href="/games#${game.id}"`);
			expect(body).toContain(game.title);
			expect(body).toContain(`src="${game.screenshots[0].src}"`);
		}
	});
});
