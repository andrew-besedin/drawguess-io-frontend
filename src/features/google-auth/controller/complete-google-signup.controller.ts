import { useMutation, useQueryClient } from '@tanstack/react-query';
import { sessionQueryKey } from '@/entities/session';
import { ErrorMessages, getErrorMessage } from '@/shared/lib';
import { googleAuthService } from '../service/google-auth.service';

export type CompleteGoogleSignupControllerDTO =
	| { status: 'success' }
	| { status: 'expired' }
	| { status: 'email-taken' }
	| { status: 'error'; displayNameError: string | null; formError: string | null };

const DISPLAY_NAME_ERRORS: ErrorMessages = {
	INVALID_DISPLAY_NAME: 'От 2 до 20 символов: буквы, цифры, «_», «.», «-» и одиночные пробелы',
	DISPLAY_NAME_TAKEN: 'Это имя уже занято',
};

export async function completeGoogleSignupController(
	displayName: string,
): Promise<CompleteGoogleSignupControllerDTO> {
	const res = await googleAuthService.completeSignup(displayName);

	if (res.success) {
		return { status: 'success' };
	}

	switch (res.error) {
		case 'INVALID_SIGNUP_TOKEN':
			return { status: 'expired' };
		case 'EMAIL_TAKEN':
			return { status: 'email-taken' };
		case 'INVALID_DISPLAY_NAME':
		case 'DISPLAY_NAME_TAKEN':
			return {
				status: 'error',
				displayNameError: DISPLAY_NAME_ERRORS[res.error],
				formError: null,
			};
		default:
			return {
				status: 'error',
				displayNameError: null,
				formError: getErrorMessage(res.error),
			};
	}
}

export function useCompleteGoogleSignup() {
	const queryClient = useQueryClient();

	return useMutation({
		mutationFn: completeGoogleSignupController,
		onSuccess: (data) => {
			if (data.status === 'success') {
				return queryClient.invalidateQueries({ queryKey: sessionQueryKey });
			}

			return undefined;
		},
	});
}
