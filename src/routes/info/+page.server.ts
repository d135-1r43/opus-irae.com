import type { PageServerLoad } from './$types';
import type { Band, DirectusResponse, GalleryImage } from '#lib/directus.ts';

export const load: PageServerLoad = async ({ fetch }) => {

  const bandInfoRes: Response = await fetch(
		`https://directus.herhoffer.net/items/band/1?fields=hero_image,info_text`
	);
	const band: DirectusResponse<Pick<Band, 'hero_image' | 'info_text'>> = await bandInfoRes.json();

	const bandGallery: Response = await fetch(
		`https://directus.herhoffer.net/items/gallery/1?fields=images.*`
	);
	const gallery: DirectusResponse<{ images: GalleryImage[] }> = await bandGallery.json();

	return { band: band, images: gallery.data.images };
};
