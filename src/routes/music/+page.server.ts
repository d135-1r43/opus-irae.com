import type { PageServerLoad } from './$types';
import type { DirectusResponse, Release } from '#lib/directus.ts';

export const load: PageServerLoad = async ({ fetch }) => {
	const res: Response = await fetch(
		`https://directus.herhoffer.net/items/release/?sort=-release_date&filter[status][_eq]=published&filter[band][_eq]=1`
	);
	const releases: DirectusResponse<Release[]> = await res.json();
	return { releases: releases };
};
