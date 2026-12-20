import { ApiResponse, emitWithAck } from '@/shared/api';
import {
	SendChatRequestDTO,
	SendChatResponseDTO,
	sendChatResponseDTOSchema,
} from './dto/send-chat.dto';

export const sendChatApi = {
	send(dto: SendChatRequestDTO): Promise<ApiResponse<SendChatResponseDTO>> {
		return emitWithAck('chat:send', dto, sendChatResponseDTOSchema);
	},
};
