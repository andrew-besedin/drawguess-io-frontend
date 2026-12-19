import { z } from 'zod';

export type RequestPasswordResetRequestDTO = {
	email: string;
};

export const requestPasswordResetResponseDTOSchema = z.null();

export type RequestPasswordResetResponseDTO = z.infer<typeof requestPasswordResetResponseDTOSchema>;
