import { z } from 'zod';

export type VerifyEmailRequestDTO = {
	token: string;
};

export const verifyEmailResponseDTOSchema = z.null();

export type VerifyEmailResponseDTO = z.infer<typeof verifyEmailResponseDTOSchema>;
