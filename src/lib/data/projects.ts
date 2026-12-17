import type { Project } from '$lib/types/content';

export const projects: Project[] = [
	{
		id: 'project-1',
		title: 'Saraylı Döner',
		description:
			'Website für Saraylı Döner in Gladbeck: Online-Bestellung mit Abhol- und Lieferzeiten, Speisekarte, Bewertungen und Standort.',
		image: '/images/projects/sarayli-doener.webp',
		tags: ['SvelteKit', 'Bestellung'],
		url: 'https://sarayli-doener.de',
		featured: true
	},
	{
		id: 'project-2',
		title: 'Adoptier Lieber',
		description:
			'Tierheime und Tierschutzvereine stellen ihre Tiere mit Fotos vor und vereinbaren im Chat erste Treffen mit Interessierten.',
		image: '/images/projects/adoptierlieber.webp',
		tags: ['SvelteKit'],
		url: 'https://adoptierlieber.de',
		featured: true
	},
	{
		id: 'project-4',
		title: 'LogiQ IT',
		description:
			'LogiQ IT: Websites, Hosting, WordPress, Shopify und individuelle Softwareentwicklung.',
		tags: ['SvelteKit'],
		image: '/images/projects/logiqit-de.webp',
		url: 'https://logiqit.de',
		featured: false
	},
	{
		id: 'project-5',
		title: 'Med Mobil',
		description:
			'Med Mobil / Gesundheitszentrum Landhaus Pantförder: mobiler Pflegedienst und Tagespflege in Recklinghausen.',
		tags: ['SvelteKit'],
		image: '/images/projects/med-mobil-de.webp',
		url: 'https://med-mobil.de',
		featured: false
	},
	{
		id: 'project-7',
		title: 'Stimberg Physio',
		description:
			'Website für die Physiotherapie-Praxis Stimberg Physio in Oer-Erkenschwick: Leistungen, Team und Kontakt.',
		tags: ['SvelteKit'],
		image: '/images/projects/stimberg-physio-de.webp',
		url: 'https://stimberg-physio.de',
		featured: false
	},
	{
		id: 'project-8',
		title: 'Marler Bestattungen',
		description:
			'Website für das Marler Bestattungshaus: Bestattungen, Tierbestattungen und Vorsorge mit Kostentransparenz.',
		tags: ['SvelteKit'],
		image: '/images/projects/marler-bestattungen-de.webp',
		url: 'https://marler-bestattungen.de',
		featured: false
	},
	{
		id: 'project-9',
		title: 'Tagespflege im Landhaus',
		description:
			'Website für die Tagespflege im Landhaus Pantförder: Warteliste, Anmeldeformular und Konzept.',
		tags: ['SvelteKit'],
		image: '/images/projects/tagespflege-landhaus-de.webp',
		url: 'https://tagespflege-landhaus.de',
		featured: false
	},
	{
		id: 'project-10',
		title: 'Serveio',
		description:
			'Mit Serveio nehmen Restaurants Bestellungen online und am Tisch an, schicken sie direkt in die Küche und verfolgen die Lieferung.',
		tags: ['SvelteKit', 'Bestellung'],
		image: '/images/projects/serveio.webp',
		url: 'https://serveio.de',
		featured: false
	},
	{
		id: 'project-11',
		title: 'Stark Werk',
		description:
			'Website für Stark Werk: Resilienz- und Selbstbehauptungstrainings für Kinder, Jugendliche und Pädagogen im Ruhrgebiet.',
		tags: ['SvelteKit'],
		image: '/images/projects/stark-werk-de.webp',
		url: 'https://stark-werk.de',
		featured: false
	},
	{
		id: 'project-12',
		title: 'Meta Menü',
		description:
			'Meta Menü: digitale Speiseplanung für Sozialeinrichtungen mit Allergenverwaltung und Bestelllisten.',
		tags: ['SvelteKit'],
		image: '/images/projects/meta-menue-de.webp',
		url: 'https://meta-menue.de',
		featured: false
	},
	{
		id: 'project-13',
		title: 'SpongeBob Moves In!',
		description:
			'In diesem Community-Remake für Windows und Linux baust du Bikini Bottom offline auf und brätst Krabbenburger für deine Nachbarn.',
		tags: ['C', 'raylib', 'CMake'],
		// From docs/town-scenes.jpg in the linked repository.
		image: '/images/projects/spongebob-moves-in.webp',
		github: 'https://github.com/Hexdigest123/spongebob-moves-in',
		featured: false
	}
];
