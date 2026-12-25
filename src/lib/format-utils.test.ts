import { FormatUtils } from './format-utils.ts';

const long = (date: string) =>
	new Date(date).toLocaleDateString(undefined, { month: 'long', day: 'numeric', year: 'numeric' });

describe('FormatUtils', () => {
	beforeEach(() => {
		vi.useFakeTimers();
		vi.setSystemTime(new Date('2025-06-15T12:00:00Z'));
	});
	afterEach(() => vi.useRealTimers());

	it('shows the full date for a release from the last year', () => {
		expect(FormatUtils.formatShortDate('2025-03-10T12:00:00Z')).toBe(long('2025-03-10T12:00:00Z'));
	});

	it('shortens older releases to the year', () => {
		expect(FormatUtils.formatShortDate('2020-03-10T12:00:00Z')).toBe('2020');
	});

	it('marks future releases as planned', () => {
		const expected = 'Planned Release: ' + long('2025-09-01T12:00:00Z');
		expect(FormatUtils.formatShortDate('2025-09-01T12:00:00Z')).toBe(expected);
		expect(FormatUtils.formatFullDate('2025-09-01T12:00:00Z')).toBe(expected);
	});

	it('keeps the full date for older releases in formatFullDate', () => {
		expect(FormatUtils.formatFullDate('2020-03-10T12:00:00Z')).toBe(long('2020-03-10T12:00:00Z'));
	});
});
