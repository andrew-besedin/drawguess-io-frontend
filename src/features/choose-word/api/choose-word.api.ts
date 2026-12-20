import { z } from 'zod';
import { ApiResponse, emitWithAck } from '@/shared/api';

export type ChooseWordRequestDTO = {
	word: string;
};

const chooseWordResponseDTOSchema = z.null();

export const chooseWordApi = {
	choose(dto: ChooseWordRequestDTO): Promise<ApiResponse<null>> {
		return emitWithAck('turn:choose-word', dto, chooseWordResponseDTOSchema);
	},
};
