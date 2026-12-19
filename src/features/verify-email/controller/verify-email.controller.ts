import { useQuery } from '@tanstack/react-query';
import { getErrorMessage } from '@/shared/lib';
import { verifyEmailService } from '../service/verify-email.service';

export type VerifyEmailControllerDTO =
	| { status: 'verified' }
	| { status: 'invalid-link'; message: string }
	| { status: 'failed'; message: string };

const INVALID_LINK_MESSAGE =
	'Ссылка недействительна, устарела или уже использована. Если вы уже подтвердили почту, просто войдите в аккаунт, иначе запросите новое письмо.';

export async function verifyEmailController(
	token: string | null,
): Promise<VerifyEmailControllerDTO> {
	const res = await verifyEmailService.verifyEmail(token);

	if (res.success) {
		return { status: 'verified' };
	}

	if (res.error === 'INVALID_TOKEN') {
		return { status: 'invalid-link', message: INVALID_LINK_MESSAGE };
	}

	return { status: 'failed', message: getErrorMessage(res.error) };
}

export function useVerifyEmail(token: string | null) {
	return useQuery({
		queryKey: ['verify-email', token],
		queryFn: () => verifyEmailController(token),
		staleTime: Infinity,
		gcTime: Infinity,
	});
}
