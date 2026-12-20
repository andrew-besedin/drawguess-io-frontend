'use client';

import { Room, TurnEndReason, TurnResult } from '@/entities/room';
import styles from './Results.module.scss';

const REASON_TEXTS: Record<TurnEndReason, string> = {
	ALL_GUESSED: 'Все угадали!',
	TIME_UP: 'Время вышло.',
	DRAWER_LEFT: 'Художник покинул игру.',
};

interface TurnResultsProps {
	room: Room;
	result: TurnResult;
}

export function TurnResults({ room, result }: TurnResultsProps) {
	const pointsByPlayer = new Map(result.points.map((entry) => [entry.playerId, entry.points]));
	const rows = room.players
		.map((player) => ({ player, points: pointsByPlayer.get(player.id) ?? 0 }))
		.sort((left, right) => right.points - left.points);

	return (
		<div className={styles.results}>
			<p className={styles.reason}>{REASON_TEXTS[result.reason]}</p>
			{result.word && (
				<p className={styles.title}>
					Слово было: <span className={styles.word}>{result.word}</span>
				</p>
			)}
			<ul className={styles.list}>
				{rows.map(({ player, points }) => (
					<li
						key={player.id}
						className={`${styles.row} ${points === 0 ? styles.zero : ''}`}
					>
						<span className={styles.name}>{player.displayName}</span>
						<span className={styles.points}>+{points}</span>
					</li>
				))}
			</ul>
		</div>
	);
}
