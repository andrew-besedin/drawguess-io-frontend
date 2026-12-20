import { z } from 'zod';
import { ApiResponse, apiError, parseEnvelope, parseResult } from './envelope';

interface ServerGetOptions {
	revalidate: number;
}

export async function serverGet<T>(
	path: string,
	schema: z.ZodType<T>,
	{ revalidate }: ServerGetOptions,
): Promise<ApiResponse<T>> {
	const baseUrl = process.env.API_INTERNAL_URL;

	if (!baseUrl) {
		return apiError('NETWORK_ERROR');
	}

	try {
		const res = await fetch(`${baseUrl}${path}`, { next: { revalidate } });
		const raw: unknown = await res.json();

		return parseResult(parseEnvelope(raw), schema);
	} catch {
		return apiError('NETWORK_ERROR');
	}
}
