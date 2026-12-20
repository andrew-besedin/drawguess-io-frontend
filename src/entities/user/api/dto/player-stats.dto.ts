import { z } from 'zod';

export const playerStatsDTOSchema = z.object({
	gamesPlayed: z.number(),
	wins: z.number(),
	totalScore: z.number(),
	wordsGuessed: z.number(),
	wordsDrawn: z.number(),
});

export type PlayerStatsDTO = z.infer<typeof playerStatsDTOSchema>;
