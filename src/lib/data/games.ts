import type { Game } from '$lib/types/content';

export const games: Game[] = [
	{
		id: 'slopoly',
		title: 'Slopoly',
		genreKey: 'slopolyGenre',
		platform: 'Browser',
		modeKey: 'slopolyMode',
		descriptionKey: 'slopolyDescription',
		screenshots: [
			{ src: '/images/games/slopoly-cover.webp', altKey: 'slopolyCover' },
			{ src: '/images/games/slopoly-city.webp', altKey: 'slopolyCity' },
			{ src: '/images/games/slopoly-dice.webp', altKey: 'slopolyDice' }
		],
		link: { url: 'https://slopoly.merckel.dev/', labelKey: 'slopolyVisit' }
	},
	{
		id: 'spongebob-moves-in',
		title: 'SpongeBob Moves In',
		genreKey: 'spongebobGenre',
		platform: 'Windows & Linux',
		modeKey: 'spongebobMode',
		descriptionKey: 'spongebobDescription',
		screenshots: [
			{ src: '/images/games/spongebob-town.webp', altKey: 'spongebobTown' },
			{ src: '/images/games/spongebob-jellyfish.webp', altKey: 'spongebobJellyfish' },
			{ src: '/images/games/spongebob-plankton.webp', altKey: 'spongebobPlankton' }
		],
		link: {
			url: 'https://github.com/Hexdigest123/spongebob-moves-in/releases/tag/v0.1.0-beta.1',
			labelKey: 'spongebobDownload'
		},
		github: 'https://github.com/Hexdigest123/spongebob-moves-in'
	}
];
