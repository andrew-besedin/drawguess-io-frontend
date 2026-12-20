'use client';

import { Room } from '@/entities/room';
import { WordChoice } from '@/features/choose-word';
import styles from './Board.module.scss';
import { TurnResults } from './TurnResults';

function BoardContent({ room }: { room: Room }) {
	const { turn } = room;
	const isDrawer = turn?.drawerId === room.myPlayerId;

	if (room.state === 'TURN_RESULTS' && room.lastTurnResult) {
		return <TurnResults room={room} result={room.lastTurnResult} />;
	}

	if (room.state === 'CHOOSING_WORD' && turn) {
		if (isDrawer && turn.wordOptions) {
			return <WordChoice options={turn.wordOptions} />;
		}

		const drawerName =
			room.players.find((player) => player.id === turn.drawerId)?.displayName ?? 'Художник';

		return <p className={styles.hint}>{drawerName} выбирает слово…</p>;
	}

	return (
		<p className={styles.hint}>
			{isDrawer && turn?.word ? `Рисуйте: ${turn.word}` : 'Холст появится в части 5'}
		</p>
	);
}

export function Board({ room }: { room: Room }) {
	return (
		<div className={styles.board}>
			<BoardContent room={room} />
		</div>
	);
}
