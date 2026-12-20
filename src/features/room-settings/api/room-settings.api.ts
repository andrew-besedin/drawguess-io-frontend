import { ApiResponse, emitWithAck } from '@/shared/api';
import {
	UpdateRoomSettingsRequestDTO,
	UpdateRoomSettingsResponseDTO,
	updateRoomSettingsResponseDTOSchema,
} from './dto/update-room-settings.dto';

export const roomSettingsApi = {
	update(dto: UpdateRoomSettingsRequestDTO): Promise<ApiResponse<UpdateRoomSettingsResponseDTO>> {
		return emitWithAck('room:update-settings', dto, updateRoomSettingsResponseDTOSchema);
	},
};
