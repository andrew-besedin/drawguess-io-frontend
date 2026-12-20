import { z } from 'zod';
import { ApiResponse, emitWithAck } from '@/shared/api';

const startGameResponseDTOSchema = z.null();

export const startGameApi = {
	start(): Promise<ApiResponse<null>> {
		return emitWithAck('game:start', {}, startGameResponseDTOSchema);
	},
};
