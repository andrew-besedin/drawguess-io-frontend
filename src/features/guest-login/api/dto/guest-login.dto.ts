import { z } from 'zod';

export type GuestLoginRequestDTO = {
	displayName: string;
};

export const guestLoginResponseDTOSchema = z.object({
	type: z.literal('GUEST'),
	id: z.string(),
	displayName: z.string(),
});

export type GuestLoginResponseDTO = z.infer<typeof guestLoginResponseDTOSchema>;
