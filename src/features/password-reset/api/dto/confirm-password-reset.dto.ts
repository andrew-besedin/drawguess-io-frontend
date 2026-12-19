import { z } from 'zod';

export type ConfirmPasswordResetRequestDTO = {
	token: string;
	password: string;
};

export const confirmPasswordResetResponseDTOSchema = z.null();

export type ConfirmPasswordResetResponseDTO = z.infer<typeof confirmPasswordResetResponseDTOSchema>;
