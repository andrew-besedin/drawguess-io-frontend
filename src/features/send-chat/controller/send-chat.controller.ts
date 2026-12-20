import { useMutation } from '@tanstack/react-query';
import { ErrorMessages, getErrorMessage } from '@/shared/lib';
import { ChatVerdict, sendChatService } from '../service/send-chat.service';

export type SendChatControllerDTO =
	| { status: 'sent'; verdict: ChatVerdict }
	| { status: 'ignored' }
	| { status: 'error'; message: string };

const SEND_CHAT_ERRORS: ErrorMessages = {
	CHAT_FORBIDDEN: 'Сейчас писать в чат нельзя.',
	INVALID_CHAT_MESSAGE: 'Сообщение — не длиннее 100 символов.',
	TOO_MANY_REQUESTS: 'Не так быстро — подождите пару секунд.',
	PLAYER_NOT_IN_ROOM: 'Вы не в комнате.',
};

export async function sendChatController(text: string): Promise<SendChatControllerDTO> {
	const res = await sendChatService.send(text);

	if (res.success) {
		return { status: 'sent', verdict: res.data };
	}

	if (res.error === 'EMPTY_MESSAGE') {
		return { status: 'ignored' };
	}

	return { status: 'error', message: getErrorMessage(res.error, SEND_CHAT_ERRORS) };
}

export function useSendChat() {
	return useMutation({ mutationFn: sendChatController });
}
