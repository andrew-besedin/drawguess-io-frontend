import { ErrorMessages, getErrorMessage } from '@/shared/lib';
import { googleAuthApi } from '../api/google-auth.api';

const GOOGLE_AUTH_ERRORS: ErrorMessages = {
	GOOGLE_AUTH_FAILED: 'Не удалось войти через Google. Попробуйте ещё раз.',
	GOOGLE_EMAIL_NOT_VERIFIED:
		'Почта в вашем аккаунте Google не подтверждена. Подтвердите её в Google или зарегистрируйтесь по почте.',
};

export function startGoogleSignIn() {
	window.location.assign(googleAuthApi.getSignInUrl());
}

export function getGoogleAuthErrorMessage(code: string | null): string | null {
	return code ? getErrorMessage(code, GOOGLE_AUTH_ERRORS) : null;
}
