import { z } from 'zod';

export type LoginField = 'email' | 'password';

export type LoginForm = Record<LoginField, string>;

export const loginFormSchema = z.object({
	email: z.string().trim().toLowerCase().pipe(z.email().max(254)),
	password: z
		.string()
		.min(1)
		.refine((password) => new TextEncoder().encode(password).length <= 72),
});

export const LOGIN_FIELD_ERROR_CODES: Record<LoginField, string> = {
	email: 'INVALID_EMAIL',
	password: 'INVALID_PASSWORD',
};
