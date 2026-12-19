import { z } from 'zod';
import { passwordSchema } from '@/entities/session';

export type ResetPasswordField = 'password' | 'passwordRepeat';

export type ResetPasswordForm = Record<ResetPasswordField, string>;

export const resetTokenSchema = z
	.string()
	.length(43)
	.regex(/^[A-Za-z0-9_-]+$/);

export const RESET_PASSWORD_FIELD_ERROR_CODES: Record<ResetPasswordField, string> = {
	password: 'INVALID_PASSWORD',
	passwordRepeat: 'PASSWORDS_MISMATCH',
};

export const resetPasswordFormSchema = z
	.object({
		password: passwordSchema,
		passwordRepeat: z.string(),
	})
	.refine((form) => form.password === form.passwordRepeat, { path: ['passwordRepeat'] });
