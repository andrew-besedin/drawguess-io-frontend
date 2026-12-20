import type { LeaderboardPage, PlayerStats, UserProfile } from '../../model/types';
import type { GetLeaderboardResponseDTO } from '../dto/get-leaderboard.dto';
import type { GetUserProfileResponseDTO } from '../dto/get-user-profile.dto';
import type { PlayerStatsDTO } from '../dto/player-stats.dto';

export const toPlayerStats = (dto: PlayerStatsDTO): PlayerStats => ({
	gamesPlayed: dto.gamesPlayed,
	wins: dto.wins,
	totalScore: dto.totalScore,
	wordsGuessed: dto.wordsGuessed,
	wordsDrawn: dto.wordsDrawn,
});

export const toUserProfile = (dto: GetUserProfileResponseDTO): UserProfile => ({
	displayName: dto.displayName,
	registeredAt: new Date(dto.registeredAt),
	stats: toPlayerStats(dto.stats),
});

export const toLeaderboardPage = (dto: GetLeaderboardResponseDTO): LeaderboardPage => ({
	sortBy: dto.sortBy,
	limit: dto.limit,
	offset: dto.offset,
	entries: dto.entries.map((entry) => ({
		place: entry.place,
		displayName: entry.displayName,
		stats: toPlayerStats(entry.stats),
	})),
});
