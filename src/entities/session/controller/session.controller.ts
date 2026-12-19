import { useQuery } from '@tanstack/react-query';
import { getErrorMessage } from '@/shared/lib';
import { sessionService } from '../service/session.service';

export const sessionQueryKey = ['session'] as const;

export type SessionControllerDTO =
	| { status: 'user'; displayName: string }
	| { status: 'guest'; displayName: string }
	| { status: 'anonymous' }
	| { status: 'unavailable'; message: string };

export async function getSessionController(): Promise<SessionControllerDTO> {
	const res = await sessionService.getSession();

	if (!res.success) {
		return { status: 'unavailable', message: getErrorMessage(res.error) };
	}

	if (!res.data) {
		return { status: 'anonymous' };
	}

	return { status: res.data.kind, displayName: res.data.displayName };
}

export function useSession() {
	return useQuery({
		queryKey: sessionQueryKey,
		queryFn: getSessionController,
		staleTime: Infinity,
	});
}
