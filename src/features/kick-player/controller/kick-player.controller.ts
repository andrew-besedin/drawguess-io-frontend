import { useMutation } from '@tanstack/react-query';
import { ErrorMessages, getErrorMessage } from '@/shared/lib';
import { kickPlayerApi } from '../api/kick-player.api';

export type KickPlayerControllerDTO = { status: 'kicked' } | { status: 'error'; message: string };

const KICK_PLAYER_ERRORS: ErrorMessages = {
	NOT_HOST: 'Исключать игроков может только хост.',
	CANNOT_KICK_SELF: 'Нельзя исключить себя.',
	PLAYER_NOT_IN_ROOM: 'Игрок уже вышел из комнаты.',
};

export async function kickPlayerController(playerId: string): Promise<KickPlayerControllerDTO> {
	const res = await kickPlayerApi.kick({ playerId });

	if (res.success) {
		return { status: 'kicked' };
	}

	return { status: 'error', message: getErrorMessage(res.error.code, KICK_PLAYER_ERRORS) };
}

export function useKickPlayer() {
	return useMutation({ mutationFn: kickPlayerController });
}
