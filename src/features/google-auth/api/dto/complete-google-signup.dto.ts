import { z } from 'zod';

export type CompleteGoogleSignupRequestDTO = {
	displayName: string;
};

export const completeGoogleSignupResponseDTOSchema = z.object({
	id: z.string(),
	email: z.string(),
	displayName: z.string(),
});

export type CompleteGoogleSignupResponseDTO = z.infer<typeof completeGoogleSignupResponseDTOSchema>;
