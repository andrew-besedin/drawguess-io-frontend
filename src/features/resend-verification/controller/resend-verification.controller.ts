import { useMutation } from '@tanstack/react-query';
import { getErrorMessage } from '@/shared/lib';
import { resendVerificationService } from '../service/resend-verification.service';

export type ResendVerificationControllerDTO =
	| { status: 'sent'; email: string }
	| { status: 'error'; emailError: string | null; formError: string | null };

export async function resendVerificationController(
	email: string,
): Promise<ResendVerificationControllerDTO> {
	const res = await resendVerificationService.resend(email);

	if (res.success) {
		return { status: 'sent', email: res.data };
	}

	if (res.error === 'INVALID_EMAIL') {
		return { status: 'error', emailError: 'Введите корректный адрес почты', formError: null };
	}

	return { status: 'error', emailError: null, formError: getErrorMessage(res.error) };
}

export function useResendVerification() {
	return useMutation({ mutationFn: resendVerificationController });
}
