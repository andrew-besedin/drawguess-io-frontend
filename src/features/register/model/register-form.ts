import { z } from 'zod';
import { displayNameSchema, emailSchema, passwordSchema } from '@/entities/session';

export type RegisterField = 'email' | 'displayName' | 'password';

export type RegisterForm = Record<RegisterField, string>;

export const registerFormSchema = z.object({
	email: emailSchema,
	displayName: displayNameSchema,
	password: passwordSchema,
});

export const REGISTER_FIELD_ERROR_CODES: Record<RegisterField, string> = {
	email: 'INVALID_EMAIL',
	displayName: 'INVALID_DISPLAY_NAME',
	password: 'INVALID_PASSWORD',
};
