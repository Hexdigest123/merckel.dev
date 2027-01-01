/**
 * Content type definitions for the portfolio
 * All interfaces are exported for use in data files and components
 */
import type { Pathname } from '$app/types';
import type { MessageKey } from '$lib/i18n/messages';

export interface GameScreenshot {
	src: string;
	altKey: MessageKey;
}

export interface Game {
	id: string;
	title: string;
	genreKey: MessageKey;
	platform: string;
	modeKey: MessageKey;
	descriptionKey: MessageKey;
	screenshots: [GameScreenshot, ...GameScreenshot[]];
	link: { url: string; labelKey: MessageKey };
	github?: string;
}

export interface Project {
	id: string;
	title: string;
	description: string;
	image?: string;
	tags: string[];
	url?: string;
	github?: string;
	featured: boolean;
}

export interface Experience {
	id: string;
	role: string;
	company: string;
	companyUrl?: string;
	startDate: string;
	endDate?: string;
	description: string;
	tags: string[];
}

export interface WebTool {
	id: string;
	name: string;
	slug: string;
	description: string;
	icon: string;
	category: 'utility' | 'developer';
	/** Route of the tool page; typed so links are checked against existing routes. */
	path: Pathname;
	/** Extra search terms for the command palette (both languages). */
	keywords: string[];
}

export interface WebToolWithUsage extends WebTool {
	usageCount: number;
}

export interface Testimonial {
	id: string;
	quote: string;
	author: string;
	role: string;
	company: string;
	avatar?: string;
}

export interface SocialLink {
	platform: string;
	url: string;
	icon: string;
}

export interface SiteConfig {
	name: string;
	/** Canonical origin of the production site, without a trailing slash. */
	url: string;
	title: string;
	subtitle: string;
	bio: string;
	email: string;
	socials: SocialLink[];
}

export interface OpenSourceStat {
	label: string;
	value: string;
}

export interface OpenSourceContribution {
	id: string;
	title: string;
	description: string;
	tags: string[];
	url?: string;
}

export interface OpenSourceData {
	source: 'github' | 'fallback';
	profileUrl?: string;
	profileLabel: string;
	note: string;
	stats: OpenSourceStat[];
	contributions: OpenSourceContribution[];
}

export interface PentestingEntry {
	slug: string;
	title: string;
	description: string;
	/** ISO date (`YYYY-MM-DD`). */
	date: string;
	client: string;
	scope: string;
	tools: string[];
	published: boolean;
	featured: boolean;
	readTime: number;
	/** Language of the writeup (frontmatter `lang`, defaults to German). */
	lang: 'de' | 'en';
	content?: string;
}
