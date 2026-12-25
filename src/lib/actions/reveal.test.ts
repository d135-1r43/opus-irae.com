import { reveal } from './reveal.ts';

let notify: (isIntersecting: boolean) => void;
const observe = vi.fn();
const unobserve = vi.fn();
const disconnect = vi.fn();

function stubBrowser({ reducedMotion = false } = {}) {
	vi.stubGlobal('matchMedia', () => ({ matches: reducedMotion }));
	vi.stubGlobal(
		'IntersectionObserver',
		class {
			observe = observe;
			unobserve = unobserve;
			disconnect = disconnect;
			constructor(callback: (entries: { isIntersecting: boolean }[]) => void) {
				notify = (isIntersecting) => callback([{ isIntersecting }]);
			}
		}
	);
}

describe('reveal', () => {
	afterEach(() => {
		vi.unstubAllGlobals();
		vi.clearAllMocks();
	});

	it('veils the element until it scrolls into view', () => {
		stubBrowser();
		const node = document.createElement('div');
		reveal(node, { delay: 120 });

		expect(node.classList.contains('oi-veiled')).toBe(true);
		expect(node.style.getPropertyValue('--oi-delay')).toBe('120ms');
		expect(observe).toHaveBeenCalledWith(node);

		notify(false);
		expect(node.classList.contains('oi-unveiled')).toBe(false);

		notify(true);
		expect(node.classList.contains('oi-unveiled')).toBe(true);
		expect(unobserve).toHaveBeenCalledWith(node);
	});

	it('keeps observing when once is false', () => {
		stubBrowser();
		reveal(document.createElement('div'), { once: false });
		notify(true);
		expect(unobserve).not.toHaveBeenCalled();
	});

	it('stops observing when destroyed', () => {
		stubBrowser();
		const action = reveal(document.createElement('div'), undefined);
		if (action) action.destroy?.();
		expect(disconnect).toHaveBeenCalled();
	});

	it('never hides the element for visitors who prefer reduced motion', () => {
		stubBrowser({ reducedMotion: true });
		const node = document.createElement('div');
		reveal(node, undefined);
		expect(node.classList.contains('oi-veiled')).toBe(false);
		expect(observe).not.toHaveBeenCalled();
	});

	it('never hides the element without IntersectionObserver', () => {
		stubBrowser();
		vi.stubGlobal('IntersectionObserver', undefined);
		const node = document.createElement('div');
		reveal(node, undefined);
		expect(node.classList.contains('oi-veiled')).toBe(false);
	});
});
