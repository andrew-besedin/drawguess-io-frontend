import { emailSchema } from '@/entities/session';
import { passwordResetApi } from '../api/password-reset.api';
import {
	RESET_PASSWORD_FIELD_ERROR_CODES,
	ResetPasswordField,
	ResetPasswordForm,
	resetPasswordFormSchema,
	resetTokenSchema,
} from '../model/reset-password-form';

export type RequestPasswordResetServiceResult =
	{ success: true; data: string } | { success: false; error: string };

export type ConfirmPasswordResetServiceResult =
	{ success: true } | { success: false; error: string[] };

export const passwordResetService = {
	async request(email: string): Promise<RequestPasswordResetServiceResult> {
		const parsed = emailSchema.safeParse(email);

		if (!parsed.success) {
			return { success: false, error: 'INVALID_EMAIL' };
		}

		const res = await passwordResetApi.request({ email: parsed.data });

		if (!res.success) {
			return { success: false, error: res.error.code };
		}

		return { success: true, data: parsed.data };
	},

	async confirm(
		token: string | null,
		form: ResetPasswordForm,
	): Promise<ConfirmPasswordResetServiceResult> {
		const parsedToken = resetTokenSchema.safeParse(token);

		if (!parsedToken.success) {
			return { success: false, error: ['INVALID_TOKEN'] };
		}

		const parsedForm = resetPasswordFormSchema.safeParse(form);

		if (!parsedForm.success) {
			const fields = new Set(
				parsedForm.error.issues.map((issue) => issue.path[0] as ResetPasswordField),
			);

			return {
				success: false,
				error: [...fields].map((field) => RESET_PASSWORD_FIELD_ERROR_CODES[field]),
			};
		}

		const res = await passwordResetApi.confirm({
			token: parsedToken.data,
			password: parsedForm.data.password,
		});

		if (!res.success) {
			return { success: false, error: [res.error.code] };
		}

		return { success: true };
	},
};
