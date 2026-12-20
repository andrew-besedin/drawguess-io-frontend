import { sendChatApi } from '../api/send-chat.api';

const MAX_MESSAGE_LENGTH = 100;

export type ChatVerdict = 'CORRECT' | 'CLOSE' | 'WRONG' | null;

export type SendChatServiceResult =
	{ success: true; data: ChatVerdict } | { success: false; error: string };

export const sendChatService = {
	async send(text: string): Promise<SendChatServiceResult> {
		const trimmed = text.trim();

		if (trimmed.length === 0) {
			return { success: false, error: 'EMPTY_MESSAGE' };
		}

		if (trimmed.length > MAX_MESSAGE_LENGTH) {
			return { success: false, error: 'INVALID_CHAT_MESSAGE' };
		}

		const res = await sendChatApi.send({ text: trimmed });

		if (!res.success) {
			return { success: false, error: res.error.code };
		}

		return { success: true, data: res.result.verdict };
	},
};
