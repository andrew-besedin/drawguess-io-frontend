'use client';

import { useRoomStore } from '@/entities/room';
import { Lobby } from '@/widgets/lobby';
import { ButtonLink, Card, CardTitle } from '@/shared/ui';

export function RoomContent() {
	const roomState = useRoomStore((store) => store.room?.state);

	if (roomState === 'WAITING') {
		return <Lobby />;
	}

	return (
		<Card>
			<CardTitle>Игра идёт</CardTitle>
			<p>Экран игры появится в следующей части.</p>
			<ButtonLink href="/">На главную</ButtonLink>
		</Card>
	);
}
