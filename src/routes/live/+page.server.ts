import type { PageServerLoad } from './$types';
import type { Band, DirectusResponse } from '#lib/directus.ts';

export const load: PageServerLoad = async ({ fetch }) => {
	const eventsRes: Response = await fetch(
		`https://directus.herhoffer.net/items/band/1?fields=events.*`
	);
	const events: DirectusResponse<Pick<Band, 'events'>> = await eventsRes.json();

	const today: Date = new Date();
	today.setHours(0, 0, 0, 0);

	const pastEvents = events.data.events.filter((event): boolean => {
		const eventDate: Date = new Date(event.date);
		return eventDate < today;
	});

	pastEvents.sort((a, b): number => {
		return new Date(b.date).getTime() - new Date(a.date).getTime();
	});

	const futureEvents = events.data.events.filter((event): boolean => {
		const eventDate: Date = new Date(event.date);
		return eventDate >= today;
	});

	futureEvents.sort((a, b): number => {
		return new Date(a.date).getTime() - new Date(b.date).getTime();
	});

	return { pastEvents: pastEvents, futureEvents: futureEvents };
};
