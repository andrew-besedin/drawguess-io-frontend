const PROBE_ORIGIN = 'http://localhost';

const FIRST_PRINTABLE_CODE = 0x20;
const DELETE_CODE = 0x7f;

const hasUnsafeCharacters = (value: string) =>
	[...value].some((char) => {
		const code = char.charCodeAt(0);

		return code < FIRST_PRINTABLE_CODE || code === DELETE_CODE || char === '\\';
	});

export function getSafeRedirectPath(value: unknown): string | null {
	if (typeof value !== 'string' || !value.startsWith('/') || hasUnsafeCharacters(value)) {
		return null;
	}

	try {
		const url = new URL(value, PROBE_ORIGIN);

		return url.origin === PROBE_ORIGIN ? `${url.pathname}${url.search}${url.hash}` : null;
	} catch {
		return null;
	}
}

export const withRedirect = (path: string, redirectTo: string | null) =>
	redirectTo ? `${path}?next=${encodeURIComponent(redirectTo)}` : path;
