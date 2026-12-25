import { load as loadLayout } from './+layout.server.ts';
import { load as loadHome } from './+page.server.ts';
import { load as loadImpress } from './impress/+page.server.ts';
import { load as loadInfo } from './info/+page.server.ts';
import { load as loadLive } from './live/+page.server.ts';
import { load as loadMusic } from './music/+page.server.ts';
import { load as loadRelease } from './music/[slug]/+page.server.ts';

/** Runs a loader against canned Directus responses, answered in request order. */
async function run(load: unknown, responses: unknown[], params: Record<string, string> = {}) {
	const fetch = vi.fn();
	for (const data of responses) fetch.mockResolvedValueOnce(Response.json({ data }));
	const loader = load as (event: unknown) => Promise<Record<string, unknown>>;
	return { result: await loader({ fetch, params }), fetch };
}

it('layout: returns the band', async () => {
	const { result } = await run(loadLayout, [{ favicon: 'abc' }]);
	expect(result).toEqual({ band: { favicon: 'abc' } });
});

it('home: loads the hero image and indexes links by medium', async () => {
	const spotify = { media: 'spotify', url: 'https://example.com/s' };
	const band = { hero_image: 'hero-id', links: [spotify] };
	const { result, fetch } = await run(loadHome, [band, { width: 800 }]);
	expect(fetch.mock.calls[1][0]).toMatch(/\/files\/hero-id$/);
	expect(result.hero).toEqual({ width: 800 });
	expect(result.socials).toEqual(new Map([['spotify', spotify]]));
});

it('impress: returns the legal texts', async () => {
	const texts = { impress: '<p>a</p>', datenschutz: '<p>b</p>' };
	const { result } = await run(loadImpress, [texts]);
	expect(result).toEqual({ texts: { data: texts } });
});

it('info: returns the band and its gallery', async () => {
	const images = [{ directus_files_id: 'x' }];
	const { result } = await run(loadInfo, [{ info_text: 'hi' }, { images }]);
	expect(result).toEqual({ band: { data: { info_text: 'hi' } }, images });
});

it('music: returns all releases', async () => {
	const { result } = await run(loadMusic, [[{ slug: 'one' }]]);
	expect(result).toEqual({ releases: { data: [{ slug: 'one' }] } });
});

describe('live', () => {
	beforeEach(() => {
		vi.useFakeTimers({ toFake: ['Date'] });
		vi.setSystemTime(new Date(2025, 5, 15, 18));
	});
	afterEach(() => vi.useRealTimers());

	it('splits events at today, nearest first on both sides', async () => {
		const events = [
			'2025-01-01T20:00:00',
			'2025-12-01T20:00:00',
			'2025-06-15T10:00:00',
			'2025-05-01T20:00:00'
		].map((date) => ({ date }));
		const { result } = await run(loadLive, [{ events }]);
		// A show earlier today still counts as upcoming.
		expect(result.futureEvents).toEqual([events[2], events[1]]);
		expect(result.pastEvents).toEqual([events[3], events[0]]);
	});
});

describe('release', () => {
	it('returns the release matching the slug', async () => {
		const { result, fetch } = await run(loadRelease, [[{ title: 'X' }]], { slug: 'x' });
		expect(fetch.mock.calls[0][0]).toMatch(/\[slug\]\[_eq\]=x$/);
		expect(result).toEqual({ release: { title: 'X' } });
	});

	it('responds with 404 for an unknown slug', async () => {
		await expect(run(loadRelease, [[]], { slug: 'nope' })).rejects.toMatchObject({ status: 404 });
	});
});
