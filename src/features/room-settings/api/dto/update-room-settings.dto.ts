import { z } from 'zod';

export type UpdateRoomSettingsRequestDTO = {
	settings: {
		maxPlayers?: number;
		rounds?: number;
		drawTimeSeconds?: number;
		hintsEnabled?: boolean;
		categoryId?: number;
	};
};

export const updateRoomSettingsResponseDTOSchema = z.null();

export type UpdateRoomSettingsResponseDTO = z.infer<typeof updateRoomSettingsResponseDTOSchema>;
