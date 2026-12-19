import { useMutation, useQueryClient } from '@tanstack/react-query';
import { sessionQueryKey } from '@/entities/session';
import { getErrorMessage } from '@/shared/lib';
import type { ResetPasswordField, ResetPasswordForm } from '../model/reset-password-form';
import { passwordResetService } from '../service/password-reset.service';

export type ResetPasswordFieldErrors = Partial<Record<ResetPasswordField, string>>;

export type ConfirmPasswordResetControllerDTO =
	| { status: 'success' }
	| { status: 'invalid-link' }
	| { status: 'error'; fieldErrors: ResetPasswordFieldErrors; formError: string | null };

const RESET_PASSWORD_FIELD_ERRORS: Record<string, { field: ResetPasswordField; message: string }> =
	{
		INVALID_PASSWORD: {
			field: 'password',
			message: 'Пароль должен быть не короче 8 символов и не слишком длинным',
		},
		PASSWORDS_MISMATCH: { field: 'passwordRepeat', message: 'Пароли не совпадают' },
	};

export async function confirmPasswordResetController(
	token: string | null,
	form: ResetPasswordForm,
): Promise<ConfirmPasswordResetControllerDTO> {
	const res = await passwordResetService.confirm(token, form);

	if (res.success) {
		return { status: 'success' };
	}

	if (res.error.includes('INVALID_TOKEN')) {
		return { status: 'invalid-link' };
	}

	const fieldErrors: ResetPasswordFieldErrors = {};
	let formError: string | null = null;

	for (const code of res.error) {
		const fieldError = RESET_PASSWORD_FIELD_ERRORS[code];

		if (fieldError) {
			fieldErrors[fieldError.field] = fieldError.message;
		} else {
			formError = getErrorMessage(code);
		}
	}

	return { status: 'error', fieldErrors, formError };
}

export function useConfirmPasswordReset(token: string | null) {
	const queryClient = useQueryClient();

	return useMutation({
		mutationFn: (form: ResetPasswordForm) => confirmPasswordResetController(token, form),
		onSuccess: (data) => {
			if (data.status === 'success') {
				return queryClient.invalidateQueries({ queryKey: sessionQueryKey });
			}

			return undefined;
		},
	});
}
