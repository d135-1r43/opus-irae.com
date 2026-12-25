import type { LayoutServerLoad } from './$types';
import type { Band, DirectusResponse } from '#lib/directus.ts';

export const load: LayoutServerLoad = async ({ fetch: fetch }) => {

	const jsonResponse: Response = await fetch(
		`https://directus.herhoffer.net/items/band/1`
	);

	const bandJson: DirectusResponse<Band> = await jsonResponse.json();

	return { band: bandJson.data };

};
