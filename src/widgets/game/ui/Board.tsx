'use client';

import { DrawingCanvas, Room } from '@/entities/room';
import { WordChoice } from '@/features/choose-word';
import { DrawerBoard } from '@/features/draw';
import styles from './Board.module.scss';
import { TurnResults } from './TurnResults';

function BoardOverlay({ room }: { room: Room }) {
	const { turn } = room;

	if (room.state === 'TURN_RESULTS' && room.lastTurnResult) {
		return <TurnResults room={room} result={room.lastTurnResult} />;
	}

	if (room.state === 'CHOOSING_WORD' && turn) {
		if (turn.drawerId === room.myPlayerId && turn.wordOptions) {
			return <WordChoice options={turn.wordOptions} />;
		}

		const drawerName =
			room.players.find((player) => player.id === turn.drawerId)?.displayName ?? 'Художник';

		return <p className={styles.hint}>{drawerName} выбирает слово…</p>;
	}

	return null;
}

export function Board({ room }: { room: Room }) {
	const isDrawing = room.state === 'DRAWING' && room.turn?.drawerId === room.myPlayerId;

	if (isDrawing) {
		return <DrawerBoard />;
	}

	const overlay = <BoardOverlay room={room} />;
	const hasOverlay = room.state === 'TURN_RESULTS' || room.state === 'CHOOSING_WORD';

	return (
		<div className={styles.stage}>
			<DrawingCanvas />
			{hasOverlay && <div className={styles.overlay}>{overlay}</div>}
		</div>
	);
}
