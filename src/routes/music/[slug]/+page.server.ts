import type { PageServerLoad } from './$types';
import type { DirectusResponse, Release } from '#lib/directus.ts';
import { error } from '@sveltejs/kit';

export const load: PageServerLoad = async ({ fetch, params }) => {
	const res: Response = await fetch(
		`https://directus.herhoffer.net/items/release/?band=1&filter[status][_eq]=published&filter[slug][_eq]=` +
			params.slug
	);
	const releases: DirectusResponse<Release[]> = await res.json();

	if (releases.data.length != 1) {
		error(404, 'Release not found');
	} else {
		return { release: releases.data[0] };
	}
};
