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

interface RawResponse {
	status: number;
	body: ApiResponse<unknown>;
}

export const API_BASE_PATH = '/api/v1';

const REFRESH_PATH = '/auth/refresh';

const INVALID_RESPONSE = { success: false, error: { code: 'INVALID_RESPONSE' } } as const;

const client = axios.create({
	baseURL: API_BASE_PATH,
	withCredentials: true,
	validateStatus: () => true,
});

async function send(method: Method, path: string, body?: unknown): Promise<RawResponse> {
	try {
		const res = await client.request({ method, url: path, data: body });
		const parsed = apiResponseSchema.safeParse(res.data);

		if (parsed.success) {
			return { status: res.status, body: parsed.data };
		}

		return { status: res.status, body: INVALID_RESPONSE };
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

const isUnauthorized = (res: RawResponse) =>
	res.status === 401 && !res.body.success && res.body.error.code === 'UNAUTHORIZED';

async function request<T>(
	method: Method,
	path: string,
	schema: z.ZodType<T>,
	body?: unknown,
): Promise<ApiResponse<T>> {
	let res = await send(method, path, body);

	if (isUnauthorized(res) && path !== REFRESH_PATH && (await refreshSession())) {
		res = await send(method, path, body);
	}

	if (!res.body.success) {
		return res.body;
	}

	const result = schema.safeParse(res.body.result);

	if (!result.success) {
		return INVALID_RESPONSE;
	}

	return { success: true, result: result.data };
}

export const http = {
	get: <T>(path: string, schema: z.ZodType<T>) => request('GET', path, schema),
	post: <T>(path: string, schema: z.ZodType<T>, body?: unknown) =>
		request('POST', path, schema, body),
};
