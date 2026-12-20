'use client';

import { useRoomStore } from '@/entities/room';
import { GameScreen } from '@/widgets/game';
import { Lobby } from '@/widgets/lobby';

export function RoomContent() {
	const roomState = useRoomStore((store) => store.room?.state);

	return roomState === 'WAITING' ? <Lobby /> : <GameScreen />;
}
