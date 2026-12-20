export interface PlayerStats {
	gamesPlayed: number;
	wins: number;
	totalScore: number;
	wordsGuessed: number;
	wordsDrawn: number;
}

export interface UserProfile {
	displayName: string;
	registeredAt: Date;
	stats: PlayerStats;
}

export type LeaderboardSort = 'SCORE' | 'WINS';

export interface LeaderboardEntry {
	place: number;
	displayName: string;
	stats: PlayerStats;
}

export interface LeaderboardPage {
	sortBy: LeaderboardSort;
	offset: number;
	limit: number;
	entries: LeaderboardEntry[];
}
