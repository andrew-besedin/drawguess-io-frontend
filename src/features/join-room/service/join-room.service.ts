import { roomApi, roomCodeSchema } from '@/entities/room';

export type JoinRoomServiceResult =
	{ success: true; data: string } | { success: false; error: string };

export const joinRoomService = {
	async findRoom(code: string): Promise<JoinRoomServiceResult> {
		const parsed = roomCodeSchema.safeParse(code);

		if (!parsed.success) {
			return { success: false, error: 'INVALID_ROOM_CODE' };
		}

		const res = await roomApi.getRoomInfo(parsed.data);

		if (!res.success) {
			return { success: false, error: res.error.code };
		}

		if (res.result.playersCount >= res.result.maxPlayers) {
			return { success: false, error: 'ROOM_FULL' };
		}

		return { success: true, data: res.result.code };
	},
};
