import { ApiResponse, http, serverGet } from '@/shared/api';
import type { LeaderboardPage, UserProfile } from '../model/types';
import {
	GetLeaderboardRequestDTO,
	getLeaderboardResponseDTOSchema,
} from './dto/get-leaderboard.dto';
import { getUserProfileResponseDTOSchema } from './dto/get-user-profile.dto';
import { toLeaderboardPage, toUserProfile } from './mappers/user.mapper';

const LEADERBOARD_REVALIDATE_SECONDS = 30;

export const userApi = {
	async getProfile(name: string): Promise<ApiResponse<UserProfile>> {
		const res = await http.get(
			`/users/${encodeURIComponent(name)}`,
			getUserProfileResponseDTOSchema,
		);

		if (!res.success) {
			return res;
		}

		return { success: true, result: toUserProfile(res.result) };
	},

	async getLeaderboard(dto: GetLeaderboardRequestDTO): Promise<ApiResponse<LeaderboardPage>> {
		const query = new URLSearchParams({
			sortBy: dto.sortBy,
			limit: String(dto.limit),
			offset: String(dto.offset),
		});
		const res = await serverGet(`/leaderboard?${query}`, getLeaderboardResponseDTOSchema, {
			revalidate: LEADERBOARD_REVALIDATE_SECONDS,
		});

		if (!res.success) {
			return res;
		}

		return { success: true, result: toLeaderboardPage(res.result) };
	},
};
