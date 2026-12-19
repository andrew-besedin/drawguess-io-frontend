import { z } from 'zod';
import { emailSchema, fitsPasswordBytes } from '@/entities/session';

export type LoginField = 'email' | 'password';

export type LoginForm = Record<LoginField, string>;

export const loginFormSchema = z.object({
	email: emailSchema,
	password: z.string().min(1).refine(fitsPasswordBytes),
});

export const LOGIN_FIELD_ERROR_CODES: Record<LoginField, string> = {
	email: 'INVALID_EMAIL',
	password: 'INVALID_PASSWORD',
};
