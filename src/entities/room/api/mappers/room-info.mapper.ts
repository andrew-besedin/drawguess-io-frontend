import type { RoomInfo } from '../../model/types';
import type { GetRoomInfoResponseDTO } from '../dto/get-room-info.dto';

export const toRoomInfo = (dto: GetRoomInfoResponseDTO): RoomInfo => ({
	code: dto.code,
	playersCount: dto.playersCount,
	maxPlayers: dto.maxPlayers,
	state: dto.state,
});
