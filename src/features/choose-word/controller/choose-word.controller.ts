import { useMutation } from '@tanstack/react-query';
import { ErrorMessages, getErrorMessage } from '@/shared/lib';
import { chooseWordApi } from '../api/choose-word.api';

export type ChooseWordControllerDTO = { status: 'chosen' } | { status: 'error'; message: string };

const CHOOSE_WORD_ERRORS: ErrorMessages = {
	INVALID_WORD_CHOICE: 'Этого слова нет среди вариантов.',
	NOT_DRAWER: 'Сейчас рисует другой игрок.',
	INVALID_ROOM_STATE: 'Время на выбор вышло.',
};

export async function chooseWordController(word: string): Promise<ChooseWordControllerDTO> {
	const res = await chooseWordApi.choose({ word });

	if (res.success) {
		return { status: 'chosen' };
	}

	return { status: 'error', message: getErrorMessage(res.error.code, CHOOSE_WORD_ERRORS) };
}

export function useChooseWord() {
	return useMutation({ mutationFn: chooseWordController });
}
