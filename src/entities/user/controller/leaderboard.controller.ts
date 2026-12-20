import { keepPreviousData, useQuery } from '@tanstack/react-query';
import { getErrorMessage } from '@/shared/lib';
import { userApi } from '../api/user.api';
import type { LeaderboardEntry, LeaderboardSort } from '../model/types';

export const LEADERBOARD_PAGE_SIZE = 20;

export type LeaderboardControllerDTO =
	| { status: 'ready'; rows: LeaderboardEntry[]; hasPrevious: boolean; hasNext: boolean }
	| { status: 'error'; message: string };

export async function leaderboardController(
	sortBy: LeaderboardSort,
	page: number,
): Promise<LeaderboardControllerDTO> {
	const res = await userApi.getLeaderboard({
		sortBy,
		limit: LEADERBOARD_PAGE_SIZE,
		offset: page * LEADERBOARD_PAGE_SIZE,
	});

	if (!res.success) {
		return { status: 'error', message: getErrorMessage(res.error.code) };
	}

	return {
		status: 'ready',
		rows: res.result.entries,
		hasPrevious: page > 0,
		hasNext: res.result.entries.length === LEADERBOARD_PAGE_SIZE,
	};
}

export function useLeaderboard(sortBy: LeaderboardSort, page: number) {
	return useQuery({
		queryKey: ['leaderboard', sortBy, page],
		queryFn: () => leaderboardController(sortBy, page),
		placeholderData: keepPreviousData,
	});
}
