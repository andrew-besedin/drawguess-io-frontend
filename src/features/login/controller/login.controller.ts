import { useMutation, useQueryClient } from '@tanstack/react-query';
import { sessionQueryKey } from '@/entities/session';
import { ErrorMessages, getErrorMessage } from '@/shared/lib';
import type { LoginField, LoginForm } from '../model/login-form';
import { loginService } from '../service/login.service';

export type LoginFieldErrors = Partial<Record<LoginField, string>>;

export type LoginControllerDTO =
	| { status: 'success' }
	| {
			status: 'error';
			fieldErrors: LoginFieldErrors;
			formError: string | null;
			canResendVerification: boolean;
	  };

const LOGIN_FIELD_ERRORS: Record<string, { field: LoginField; message: string }> = {
	INVALID_EMAIL: { field: 'email', message: 'Введите корректный адрес почты' },
	INVALID_PASSWORD: { field: 'password', message: 'Введите пароль' },
};

const LOGIN_FORM_ERRORS: ErrorMessages = {
	INVALID_CREDENTIALS: 'Неверная почта или пароль',
	EMAIL_NOT_VERIFIED: 'Почта не подтверждена. Перейдите по ссылке из письма или запросите новое.',
	TOO_MANY_REQUESTS: 'Слишком много неудачных попыток. Попробуйте снова через 15 минут.',
};

export async function loginController(form: LoginForm): Promise<LoginControllerDTO> {
	const res = await loginService.login(form);

	if (res.success) {
		return { status: 'success' };
	}

	const fieldErrors: LoginFieldErrors = {};
	let formError: string | null = null;

	for (const code of res.error) {
		const fieldError = LOGIN_FIELD_ERRORS[code];

		if (fieldError) {
			fieldErrors[fieldError.field] = fieldError.message;
		} else {
			formError = getErrorMessage(code, LOGIN_FORM_ERRORS);
		}
	}

	return {
		status: 'error',
		fieldErrors,
		formError,
		canResendVerification: res.error.includes('EMAIL_NOT_VERIFIED'),
	};
}

export function useLogin() {
	const queryClient = useQueryClient();

	return useMutation({
		mutationFn: loginController,
		onSuccess: (data) => {
			if (data.status === 'success') {
				return queryClient.invalidateQueries({ queryKey: sessionQueryKey });
			}

			return undefined;
		},
	});
}
