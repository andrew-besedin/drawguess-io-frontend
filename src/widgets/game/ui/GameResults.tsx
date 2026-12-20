'use client';

import { GameResult, useCountdown } from '@/entities/room';
import styles from './Results.module.scss';

const MEDALS: Record<number, string> = { 1: '🥇', 2: '🥈', 3: '🥉' };

interface GameResultsProps {
	results: GameResult[];
	myPlayerId: string;
	resultsUntil: number | null;
}

export function GameResults({ results, myPlayerId, resultsUntil }: GameResultsProps) {
	const secondsLeft = useCountdown(resultsUntil);
	const rows = [...results].sort((left, right) => left.place - right.place);

	return (
		<div className={styles.results}>
			<p className={styles.title}>Игра окончена!</p>
			<ol className={styles.list}>
				{rows.map((result) => (
					<li
						key={result.playerId}
						className={`${styles.row} ${result.playerId === myPlayerId ? styles.me : ''}`}
					>
						<span className={styles.place}>{MEDALS[result.place] ?? result.place}</span>
						<span className={styles.name}>
							<span>
								{result.displayName}
								{result.isGuest && <span className={styles.note}> (гость)</span>}
							</span>
							<span className={styles.stats}>
								угадано: {result.wordsGuessed} · нарисовано: {result.wordsDrawn}
							</span>
						</span>
						<span className={styles.points}>{result.score}</span>
					</li>
				))}
			</ol>
			{secondsLeft !== null && (
				<p className={styles.reason}>Возврат в лобби через {secondsLeft} с</p>
			)}
		</div>
	);
}
