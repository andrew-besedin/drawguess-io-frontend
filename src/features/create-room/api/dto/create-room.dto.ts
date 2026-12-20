import { z } from 'zod';

export type CreateRoomRequestDTO = {
	maxPlayers?: number;
	rounds?: number;
	drawTimeSeconds?: number;
	hintsEnabled?: boolean;
	categoryId?: number;
};

export const createRoomResponseDTOSchema = z.object({
	code: z.string(),
});

export type CreateRoomResponseDTO = z.infer<typeof createRoomResponseDTOSchema>;
