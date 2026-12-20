import { useMutation, useQueryClient } from '@tanstack/react-query';
import { DISPLAY_NAME_HINT, sessionQueryKey } from '@/entities/session';
import { getErrorMessage } from '@/shared/lib';
import { guestLoginService } from '../service/guest-login.service';

export type GuestLoginControllerDTO =
	| { status: 'success' }
	| { status: 'error'; displayNameError: string | null; formError: string | null };

export async function guestLoginController(displayName: string): Promise<GuestLoginControllerDTO> {
	const res = await guestLoginService.login(displayName);

	if (res.success) {
		return { status: 'success' };
	}

	if (res.error === 'INVALID_DISPLAY_NAME') {
		return { status: 'error', displayNameError: DISPLAY_NAME_HINT, formError: null };
	}

	return { status: 'error', displayNameError: null, formError: getErrorMessage(res.error) };
}

export function useGuestLogin() {
	const queryClient = useQueryClient();

	return useMutation({
		mutationFn: guestLoginController,
		onSuccess: (data) => {
			if (data.status === 'success') {
				return queryClient.invalidateQueries({ queryKey: sessionQueryKey });
			}

			return undefined;
		},
	});
}
