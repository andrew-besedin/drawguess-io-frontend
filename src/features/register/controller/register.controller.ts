import { useMutation } from '@tanstack/react-query';
import { getErrorMessage } from '@/shared/lib';
import type { RegisterField, RegisterForm } from '../model/register-form';
import { registerService } from '../service/register.service';

export type RegisterFieldErrors = Partial<Record<RegisterField, string>>;

export type RegisterControllerDTO =
	| { status: 'success'; email: string }
	| { status: 'error'; fieldErrors: RegisterFieldErrors; formError: string | null };

const REGISTER_ERRORS: Record<string, { field: RegisterField; message: string }> = {
	INVALID_EMAIL: { field: 'email', message: 'Введите корректный адрес почты' },
	EMAIL_TAKEN: { field: 'email', message: 'Эта почта уже зарегистрирована' },
	INVALID_DISPLAY_NAME: {
		field: 'displayName',
		message: 'От 2 до 20 символов: буквы, цифры, «_», «.», «-» и одиночные пробелы',
	},
	DISPLAY_NAME_TAKEN: { field: 'displayName', message: 'Это имя уже занято' },
	INVALID_PASSWORD: {
		field: 'password',
		message: 'Пароль должен быть не короче 8 символов и не слишком длинным',
	},
};

export async function registerController(form: RegisterForm): Promise<RegisterControllerDTO> {
	const res = await registerService.register(form);

	if (res.success) {
		return { status: 'success', email: res.data.email };
	}

	const fieldErrors: RegisterFieldErrors = {};
	let formError: string | null = null;

	for (const code of res.error) {
		const fieldError = REGISTER_ERRORS[code];

		if (fieldError) {
			fieldErrors[fieldError.field] = fieldError.message;
		} else {
			formError = getErrorMessage(code);
		}
	}

	return { status: 'error', fieldErrors, formError };
}

export function useRegister() {
	return useMutation({ mutationFn: registerController });
}
