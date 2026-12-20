import { useQuery } from '@tanstack/react-query';
import { getErrorMessage } from '@/shared/lib';
import { userApi } from '../api/user.api';
import type { PlayerStats } from '../model/types';

export type UserProfileControllerDTO =
	| {
			status: 'found';
			displayName: string;
			registeredAt: string;
			winRate: number;
			stats: PlayerStats;
	  }
	| { status: 'not-found' }
	| { status: 'error'; message: string };

const dateFormatter = new Intl.DateTimeFormat('ru-RU', { dateStyle: 'long' });

export async function userProfileController(name: string): Promise<UserProfileControllerDTO> {
	const res = await userApi.getProfile(name);

	if (!res.success) {
		return res.error.code === 'USER_NOT_FOUND'
			? { status: 'not-found' }
			: { status: 'error', message: getErrorMessage(res.error.code) };
	}

	const { stats } = res.result;

	return {
		status: 'found',
		displayName: res.result.displayName,
		registeredAt: dateFormatter.format(res.result.registeredAt),
		winRate: stats.gamesPlayed > 0 ? Math.round((stats.wins / stats.gamesPlayed) * 100) : 0,
		stats,
	};
}

export function useUserProfile(name: string) {
	return useQuery({
		queryKey: ['user-profile', name.toLowerCase()],
		queryFn: () => userProfileController(name),
	});
}
