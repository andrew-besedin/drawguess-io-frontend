import { z } from 'zod';

export const logoutResponseDTOSchema = z.null();

export type LogoutResponseDTO = z.infer<typeof logoutResponseDTOSchema>;
