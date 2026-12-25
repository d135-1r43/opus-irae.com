/** Shapes of the Directus records this site reads. Only the fields in use are listed. */

export interface DirectusResponse<T> {
	data: T;
}

export interface BandLink {
	media: string;
	url: string;
}

export interface Band {
	name: string;
	short_description: string;
	website: string;
	favicon: string;
	hero_image: string;
	info_text: string;
	impress: string;
	datenschutz: string;
	links: BandLink[];
	events: BandEvent[];
}

export interface BandEvent {
	id: number;
	date: string;
	event_name: string | null;
	location: string;
	special: string | null;
	city: string;
	country_code: string;
	ticket_link: string | null;
}

export interface DirectusFile {
	width: number;
	height: number;
	description: string;
}

export interface GalleryImage {
	directus_files_id: string;
}

export interface Release {
	id: number;
	title: string;
	type: string;
	slug: string;
	label: string;
	release_date: string;
	cover: string;
	bandcamp_id: string | null;
	bandcamp_url: string | null;
	spotify_url: string | null;
	apple_url: string | null;
}
