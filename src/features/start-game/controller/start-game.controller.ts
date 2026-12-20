import { useMutation } from '@tanstack/react-query';
import { ErrorMessages, getErrorMessage } from '@/shared/lib';
import { startGameApi } from '../api/start-game.api';

export type StartGameControllerDTO = { status: 'started' } | { status: 'error'; message: string };

const START_GAME_ERRORS: ErrorMessages = {
	NOT_ENOUGH_PLAYERS: 'Нужно минимум 2 игрока.',
	NOT_ENOUGH_WORDS: 'В категории не хватает слов на всю игру — выберите другую.',
	INVALID_ROOM_STATE: 'Игра уже идёт.',
	NOT_HOST: 'Начать игру может только хост.',
};

export async function startGameController(): Promise<StartGameControllerDTO> {
	const res = await startGameApi.start();

	if (res.success) {
		return { status: 'started' };
	}

	return { status: 'error', message: getErrorMessage(res.error.code, START_GAME_ERRORS) };
}

export function useStartGame() {
	return useMutation({ mutationFn: startGameController });
}
