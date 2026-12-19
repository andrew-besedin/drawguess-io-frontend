import { z } from 'zod';

export type ResendVerificationRequestDTO = {
	email: string;
};

export const resendVerificationResponseDTOSchema = z.null();

export type ResendVerificationResponseDTO = z.infer<typeof resendVerificationResponseDTOSchema>;
