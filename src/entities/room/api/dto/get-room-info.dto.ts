import { z } from 'zod';

export const getRoomInfoResponseDTOSchema = z.object({
	code: z.string(),
	playersCount: z.number(),
	maxPlayers: z.number(),
	state: z.enum(['WAITING', 'CHOOSING_WORD', 'DRAWING', 'TURN_RESULTS', 'GAME_RESULTS']),
});

export type GetRoomInfoResponseDTO = z.infer<typeof getRoomInfoResponseDTOSchema>;
