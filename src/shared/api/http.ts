import axios, { Method } from 'axios';
import { z } from 'zod';
import { ApiResponse, apiError, parseEnvelope, parseResult } from './envelope';

interface RawResponse {
	status: number;
	body: ApiResponse<unknown>;
}

export const API_BASE_PATH = '/api/v1';

const REFRESH_PATH = '/auth/refresh';

const client = axios.create({
	baseURL: API_BASE_PATH,
	withCredentials: true,
	validateStatus: () => true,
});

async function send(method: Method, path: string, body?: unknown): Promise<RawResponse> {
	try {
		const res = await client.request({ method, url: path, data: body });

		return { status: res.status, body: parseEnvelope(res.data) };
	} catch {
		return { status: 0, body: apiError('NETWORK_ERROR') };
	}
}

let refreshing: Promise<boolean> | null = null;

export function refreshSession() {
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

	return parseResult(res.body, schema);
}

export const http = {
	get: <T>(path: string, schema: z.ZodType<T>) => request('GET', path, schema),
	post: <T>(path: string, schema: z.ZodType<T>, body?: unknown) =>
		request('POST', path, schema, body),
};
