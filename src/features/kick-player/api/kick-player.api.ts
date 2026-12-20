import { z } from 'zod';
import { ApiResponse, emitWithAck } from '@/shared/api';

export type KickPlayerRequestDTO = {
	playerId: string;
};

const kickPlayerResponseDTOSchema = z.null();

export const kickPlayerApi = {
	kick(dto: KickPlayerRequestDTO): Promise<ApiResponse<null>> {
		return emitWithAck('room:kick', dto, kickPlayerResponseDTOSchema);
	},
};
