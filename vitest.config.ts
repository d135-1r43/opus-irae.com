import { defineConfig } from 'vitest/config';
import { sveltekit } from '@sveltejs/kit/vite';
import { sveltePreprocess } from 'svelte-preprocess';

export default defineConfig({
	plugins: [sveltekit({ preprocess: sveltePreprocess() })],
	// Without this, Vitest loads Svelte's server build and mount() is unavailable.
	resolve: { conditions: ['browser'] },
	test: {
		globals: true,
		environment: 'jsdom',
		include: ['src/**/*.{test,spec}.ts'],
		coverage: {
			provider: 'v8',
			include: ['src/**/*.{ts,svelte}'],
			exclude: ['src/**/*.{test,spec}.ts', 'src/**/*.d.ts']
		}
	}
});
