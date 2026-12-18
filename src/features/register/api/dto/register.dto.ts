import { z } from 'zod';

export type RegisterRequestDTO = {
	email: string;
	displayName: string;
	password: string;
};

export const registerResponseDTOSchema = z.object({
	id: z.string(),
	email: z.string(),
	displayName: z.string(),
});

export type RegisterResponseDTO = z.infer<typeof registerResponseDTOSchema>;
