'use client';

import { Room, useCountdown, useRoomStore } from '@/entities/room';
import styles from './GameTopBar.module.scss';

const URGENT_SECONDS = 10;

const MASK_SEPARATOR_CLASSES: Partial<Record<string, string>> = {
	' ': styles.gap,
	'-': styles.hyphen,
};

function WordMask({ mask }: { mask: string }) {
	const letterCount = [...mask].filter((char) => char !== ' ' && char !== '-').length;

	return (
		<span className={styles.word}>
			<span className={styles.mask} aria-label={`Слово из ${letterCount} букв`}>
				{[...mask].map((char, index) => (
					<span
						key={index}
						className={MASK_SEPARATOR_CLASSES[char] ?? styles.cell}
						aria-hidden="true"
					>
						{char === '_' || char === ' ' ? '' : char}
					</span>
				))}
			</span>
			<span className={styles.count}>{letterCount}</span>
		</span>
	);
}

function WordDisplay({ room }: { room: Room }) {
	const { turn } = room;

	if (!turn) {
		return null;
	}

	const drawerName =
		room.players.find((player) => player.id === turn.drawerId)?.displayName ?? 'Художник';

	if (turn.phase === 'CHOOSING_WORD') {
		return (
			<span className={styles.status}>
				{turn.drawerId === room.myPlayerId
					? 'Выберите слово'
					: `${drawerName} выбирает слово…`}
			</span>
		);
	}

	if (turn.word) {
		return <span className={styles.revealed}>{turn.word}</span>;
	}

	return turn.mask ? <WordMask mask={turn.mask} /> : null;
}

export function GameTopBar() {
	const room = useRoomStore((store) => store.room);
	const deadline =
		room?.state === 'TURN_RESULTS' || room?.state === 'GAME_RESULTS'
			? room.resultsUntil
			: room?.turn?.deadline;
	const secondsLeft = useCountdown(deadline);

	if (!room) {
		return null;
	}

	return (
		<div className={styles.bar}>
			<span className={styles.round}>
				{room.game && room.game.round > 0
					? `Раунд ${room.game.round} из ${room.game.roundsTotal}`
					: 'Игра начинается'}
			</span>
			<div className={styles.center}>
				<WordDisplay room={room} />
			</div>
			<span
				className={`${styles.timer} ${
					secondsLeft !== null && secondsLeft <= URGENT_SECONDS ? styles.urgent : ''
				}`}
				role="timer"
			>
				{secondsLeft ?? '—'}
			</span>
		</div>
	);
}
