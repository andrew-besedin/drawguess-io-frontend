import { z } from 'zod';

export const getMeResponseDTOSchema = z.discriminatedUnion('type', [
	z.object({
		type: z.literal('USER'),
		id: z.string(),
		email: z.string(),
		displayName: z.string(),
	}),
	z.object({
		type: z.literal('GUEST'),
		id: z.string(),
		displayName: z.string(),
	}),
]);

export type GetMeResponseDTO = z.infer<typeof getMeResponseDTOSchema>;
