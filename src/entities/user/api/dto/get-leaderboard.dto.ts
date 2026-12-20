import { z } from 'zod';
import { playerStatsDTOSchema } from './player-stats.dto';

export type GetLeaderboardRequestDTO = {
	sortBy: 'SCORE' | 'WINS';
	limit: number;
	offset: number;
};

export const getLeaderboardResponseDTOSchema = z.object({
	sortBy: z.enum(['SCORE', 'WINS']),
	limit: z.number(),
	offset: z.number(),
	entries: z.array(
		z.object({
			place: z.number(),
			displayName: z.string(),
			stats: playerStatsDTOSchema,
		}),
	),
});

export type GetLeaderboardResponseDTO = z.infer<typeof getLeaderboardResponseDTOSchema>;
