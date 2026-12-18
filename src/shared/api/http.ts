import axios, { Method } from 'axios';
import { z } from 'zod';

const apiErrorBodySchema = z.object({
	code: z.string(),
	details: z.array(z.unknown()).optional(),
});

const apiResponseSchema = z.discriminatedUnion('success', [
	z.object({ success: z.literal(true), result: z.unknown() }),
	z.object({ success: z.literal(false), error: apiErrorBodySchema }),
]);

export type ApiErrorBody = z.infer<typeof apiErrorBodySchema>;

export type ApiResponse<T> = { success: true; result: T } | { success: false; error: ApiErrorBody };

interface RawResponse<T> {
	status: number;
	body: ApiResponse<T>;
}

const REFRESH_PATH = '/auth/refresh';

const client = axios.create({
	baseURL: '/api/v1',
	withCredentials: true,
	validateStatus: () => true,
});

async function send<T>(method: Method, path: string, body?: unknown): Promise<RawResponse<T>> {
	try {
		const res = await client.request({ method, url: path, data: body });
		const parsed = apiResponseSchema.safeParse(res.data);

		if (parsed.success) {
			return { status: res.status, body: parsed.data as ApiResponse<T> };
		}

		return {
			status: res.status,
			body: { success: false, error: { code: `INVALID_RESPONSE` } },
		};
	} catch {
		return { status: 0, body: { success: false, error: { code: 'NETWORK_ERROR' } } };
	}
}

let refreshing: Promise<boolean> | null = null;

function refreshSession() {
	refreshing ??= send('POST', REFRESH_PATH)
		.then((res) => res.body.success)
		.finally(() => {
			refreshing = null;
		});

	return refreshing;
}

const isUnauthorized = (res: RawResponse<unknown>) =>
	res.status === 401 && !res.body.success && res.body.error.code === 'UNAUTHORIZED';

async function request<T>(method: Method, path: string, body?: unknown): Promise<ApiResponse<T>> {
	let res = await send<T>(method, path, body);

	if (isUnauthorized(res) && path !== REFRESH_PATH && (await refreshSession())) {
		res = await send<T>(method, path, body);
	}

	return res.body;
}

export const http = {
	get: <T>(path: string) => request<T>('GET', path),
	post: <T>(path: string, body?: unknown) => request<T>('POST', path, body),
};
