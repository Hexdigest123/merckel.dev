import { render } from 'svelte/server';
import { describe, expect, it } from 'vitest';
import ProjectsSection from '$lib/components/sections/ProjectsSection.svelte';
import { projects } from '$lib/data/projects';

describe('Projects carousel', () => {
	it('shows navigation controls and a slide for every project', () => {
		const { body } = render(ProjectsSection);

		expect(body).toContain('data-testid="projects-carousel"');
		expect(body).toContain('aria-label="Previous"');
		expect(body).toContain('aria-label="Next"');
		expect(body.match(/<article\b/g)).toHaveLength(projects.length);
	});

	it('links both the preview and the text to GitHub for a project without a website', () => {
		const { body } = render(ProjectsSection);
		const repo = 'https://github.com/Hexdigest123/spongebob-moves-in';

		expect(body).toContain('src="/images/projects/spongebob-moves-in.webp"');
		expect(body.split(`href="${repo}"`).length - 1).toBe(2);
		expect(body).toContain('href="https://serveio.de"');
	});
});
