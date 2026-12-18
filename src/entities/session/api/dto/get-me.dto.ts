import { z } from 'zod';

export const getMeResponseDTOSchema = z.object({
	id: z.string(),
	email: z.string(),
	displayName: z.string(),
});

export type GetMeResponseDTO = z.infer<typeof getMeResponseDTOSchema>;
