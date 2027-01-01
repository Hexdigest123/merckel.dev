import { mount, tick, unmount } from 'svelte';
import { describe, expect, it } from 'vitest';
import GameGallery from '$lib/components/GameGallery.svelte';
import { games } from '$lib/data/games';

describe('GameGallery', () => {
	it('keeps the thumbnail, preview and enlarged image in sync when cycling through images', async () => {
		const target = document.createElement('div');
		const game = games[0];
		const app = mount(GameGallery, { target, props: { game } });
		const thumbnails = target.querySelectorAll<HTMLButtonElement>('button[aria-pressed]');
		const preview = target.querySelector('button[aria-haspopup] img');
		const dialog = target.querySelector('dialog')!;
		const last = game.screenshots.length - 1;

		thumbnails[last].click();
		await tick();
		expect(preview?.getAttribute('src')).toBe(game.screenshots[last].src);
		expect(dialog.querySelector('img')?.getAttribute('src')).toBe(game.screenshots[last].src);

		dialog.dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowRight', bubbles: true }));
		await tick();
		expect(thumbnails[0].getAttribute('aria-pressed')).toBe('true');
		expect(thumbnails[last].getAttribute('aria-pressed')).toBe('false');
		expect(preview?.getAttribute('src')).toBe(game.screenshots[0].src);
		await unmount(app);
	});
});
