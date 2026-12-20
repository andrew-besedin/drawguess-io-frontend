import { ApiResponse, http } from '@/shared/api';
import type { RoomInfo } from '../model/types';
import { getRoomInfoResponseDTOSchema } from './dto/get-room-info.dto';
import { toRoomInfo } from './mappers/room-info.mapper';

export const roomApi = {
	async getRoomInfo(code: string): Promise<ApiResponse<RoomInfo>> {
		const res = await http.get(
			`/rooms/${encodeURIComponent(code)}`,
			getRoomInfoResponseDTOSchema,
		);

		if (!res.success) {
			return res;
		}

		return { success: true, result: toRoomInfo(res.result) };
	},
};
