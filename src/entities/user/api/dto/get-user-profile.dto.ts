import { z } from 'zod';
import { playerStatsDTOSchema } from './player-stats.dto';

export const getUserProfileResponseDTOSchema = z.object({
	displayName: z.string(),
	registeredAt: z.iso.datetime({ offset: true }),
	stats: playerStatsDTOSchema,
});

export type GetUserProfileResponseDTO = z.infer<typeof getUserProfileResponseDTOSchema>;
