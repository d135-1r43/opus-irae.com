import { mount, unmount, type Component } from 'svelte';
import Footer from './footer.svelte';
import NavItem from './navitem.svelte';
import Title from './title.svelte';

let mounted: Record<string, unknown> | undefined;

function render<Props extends Record<string, unknown>>(component: Component<Props>, props: Props) {
	mounted = mount(component, { target: document.body, props });
}

afterEach(async () => {
	if (mounted) await unmount(mounted);
	mounted = undefined;
});

describe('NavItem', () => {
	it('renders an internal link without the external icon', () => {
		render(NavItem, { text: 'Live', href: '/live', delay: 430 });
		const link = document.querySelector('a');
		expect(link?.getAttribute('href')).toBe('/live');
		expect(link?.textContent).toContain('Live');
		expect(link?.querySelector('svg')).toBeNull();
		expect(link?.parentElement?.style.getPropertyValue('--oi-delay')).toBe('430ms');
	});

	it('marks external links with an icon', () => {
		render(NavItem, { text: 'Merch', href: 'https://example.com/merch' });
		expect(document.querySelector('a svg')).not.toBeNull();
	});
});

describe('Title', () => {
	it('links back to the home page', () => {
		render(Title, {});
		const link = document.querySelector('h1 a');
		expect(link?.getAttribute('href')).toBe('/');
		expect(link?.textContent).toContain('Opus Iræ');
	});
});

describe('Footer', () => {
	it('shows the current year and links to the privacy policy', () => {
		render(Footer, {});
		expect(document.querySelector('footer')?.textContent).toContain(String(new Date().getFullYear()));
		expect(document.querySelector('footer a')?.getAttribute('href')).toBe('impress');
	});
});
