'use client';

import { useRoomStore } from '@/entities/room';
import { Button, FormError, FormFooter } from '@/shared/ui';
import { useStartGame } from '../controller/start-game.controller';

const MIN_PLAYERS = 2;

export function StartGameButton() {
	const isHost = useRoomStore((store) => store.room?.hostId === store.room?.myPlayerId);
	const connectedCount = useRoomStore(
		(store) => store.room?.players.filter((player) => player.isConnected).length ?? 0,
	);
	const { mutate, isPending, data } = useStartGame();

	if (!isHost) {
		return <FormFooter>Ждём, пока хост начнёт игру…</FormFooter>;
	}

	const hasEnoughPlayers = connectedCount >= MIN_PLAYERS;

	return (
		<>
			<Button onClick={() => mutate()} disabled={isPending || !hasEnoughPlayers}>
				{isPending ? 'Начинаем…' : 'Начать игру'}
			</Button>
			{!hasEnoughPlayers && (
				<FormFooter>Ждём ещё игроков — нужно минимум {MIN_PLAYERS}.</FormFooter>
			)}
			<FormError>{data?.status === 'error' ? data.message : null}</FormError>
		</>
	);
}
