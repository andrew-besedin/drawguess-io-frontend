import { z } from 'zod';

export type LoginRequestDTO = {
	email: string;
	password: string;
};

export const loginResponseDTOSchema = z.object({
	id: z.string(),
	email: z.string(),
	displayName: z.string(),
});

export type LoginResponseDTO = z.infer<typeof loginResponseDTOSchema>;
