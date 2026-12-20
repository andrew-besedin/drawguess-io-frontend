'use client';

import { ChatFeed, PlayerList, useRoomStore } from '@/entities/room';
import { ChatInput } from '@/features/send-chat';
import { Board } from './Board';
import { GameResults } from './GameResults';
import styles from './GameScreen.module.scss';
import { GameTopBar } from './GameTopBar';

export function GameScreen() {
	const room = useRoomStore((store) => store.room);

	if (!room) {
		return null;
	}

	return (
		<div className={styles.game}>
			<aside className={styles.players}>
				<PlayerList
					players={[...room.players].sort((left, right) => right.score - left.score)}
					hostId={room.hostId}
					myPlayerId={room.myPlayerId}
					drawerId={room.turn?.phase === 'ENDED' ? undefined : room.turn?.drawerId}
					guessedPlayerIds={room.turn?.guessedPlayerIds}
				/>
			</aside>
			<section className={styles.center}>
				{room.state === 'GAME_RESULTS' && room.gameResults ? (
					<div className={styles.final}>
						<GameResults
							results={room.gameResults}
							myPlayerId={room.myPlayerId}
							resultsUntil={room.resultsUntil}
						/>
					</div>
				) : (
					<>
						<GameTopBar />
						<Board room={room} />
					</>
				)}
			</section>
			<aside className={styles.chat}>
				<ChatFeed />
				<ChatInput />
			</aside>
		</div>
	);
}
