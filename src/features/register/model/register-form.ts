import { z } from 'zod';

export type RegisterField = 'email' | 'displayName' | 'password';

export type RegisterForm = Record<RegisterField, string>;

export const registerFormSchema = z.object({
	email: z.string().trim().toLowerCase().pipe(z.email().max(254)),
	displayName: z
		.string()
		.trim()
		.min(2)
		.max(20)
		.regex(/^[\p{L}\p{N}_.-]+(?: [\p{L}\p{N}_.-]+)*$/u),
	password: z
		.string()
		.min(8)
		.refine((password) => new TextEncoder().encode(password).length <= 72),
});

export const REGISTER_FIELD_ERROR_CODES: Record<RegisterField, string> = {
	email: 'INVALID_EMAIL',
	displayName: 'INVALID_DISPLAY_NAME',
	password: 'INVALID_PASSWORD',
};
