import { ApiResponse, http } from '@/shared/api';
import { CreateRoomRequestDTO, createRoomResponseDTOSchema } from './dto/create-room.dto';

export const createRoomApi = {
	async create(dto: CreateRoomRequestDTO): Promise<ApiResponse<string>> {
		const res = await http.post('/rooms', createRoomResponseDTOSchema, dto);

		if (!res.success) {
			return res;
		}

		return { success: true, result: res.result.code };
	},
};
