import { useMutation, useQueryClient } from '@tanstack/react-query';
import { sessionQueryKey } from '@/entities/session';
import { logoutApi } from '../api/logout.api';

export async function logoutController(): Promise<void> {
	await logoutApi.logout();
}

export function useLogout() {
	const queryClient = useQueryClient();

	return useMutation({
		mutationFn: logoutController,
		onSettled: () => queryClient.invalidateQueries({ queryKey: sessionQueryKey }),
	});
}
