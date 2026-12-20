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

export const apiError = (code: string): { success: false; error: ApiErrorBody } => ({
	success: false,
	error: { code },
});

export function parseEnvelope(raw: unknown): ApiResponse<unknown> {
	const parsed = apiResponseSchema.safeParse(raw);

	return parsed.success ? parsed.data : apiError('INVALID_RESPONSE');
}

export function parseResult<T>(
	envelope: ApiResponse<unknown>,
	schema: z.ZodType<T>,
): ApiResponse<T> {
	if (!envelope.success) {
		return envelope;
	}

	const result = schema.safeParse(envelope.result);

	if (!result.success) {
		return apiError('INVALID_RESPONSE');
	}

	return { success: true, result: result.data };
}
