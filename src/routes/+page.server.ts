import type { PageServerLoad } from './$types';
import type { Band, BandLink, DirectusFile, DirectusResponse } from '#lib/directus.ts';

export const load: PageServerLoad = async ({ fetch: fetch }) => {
	const bandJsonResponse: Response = await fetch(
		`https://directus.herhoffer.net/items/band/1?fields=*,links.*`
	);
	const bandJson: DirectusResponse<Band> = await bandJsonResponse.json();
	const heroImageUuid: string = bandJson.data.hero_image;

	const heroImageFileResponse: Response = await fetch(
		`https://directus.herhoffer.net/files/` + heroImageUuid
	);
	const fileJson: DirectusResponse<DirectusFile> = await heroImageFileResponse.json();

	const socials: Map<string, BandLink> = new Map();
	bandJson.data.links.forEach((link) => {
		socials.set(link.media, link);
	});

	return { band: bandJson.data, hero: fileJson.data, socials: socials };
};
