import type { PageServerLoad } from './$types';
import type { Band, DirectusResponse } from '#lib/directus.ts';

export const load: PageServerLoad = async ({ fetch }) => {
	const textsResponse: Response = await fetch(
		`https://directus.herhoffer.net/items/band/1?fields=impress,datenschutz`
	);
	const texts: DirectusResponse<Pick<Band, 'impress' | 'datenschutz'>> = await textsResponse.json();
	return { texts: texts };
};
