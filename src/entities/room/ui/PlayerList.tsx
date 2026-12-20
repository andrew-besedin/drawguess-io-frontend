import Image from 'next/image';
import { ReactNode } from 'react';
import { avatarImage } from '@/shared/assets';
import type { RoomPlayer } from '../model/types';
import styles from './PlayerList.module.scss';

interface PlayerListProps {
	players: RoomPlayer[];
	hostId: string;
	myPlayerId: string;
	drawerId?: string;
	guessedPlayerIds?: string[];
	renderActions?: (player: RoomPlayer) => ReactNode;
}

export function PlayerList({
	players,
	hostId,
	myPlayerId,
	drawerId,
	guessedPlayerIds = [],
	renderActions,
}: PlayerListProps) {
	return (
		<ul className={styles.list}>
			{players.map((player) => (
				<li
					key={player.id}
					className={`${styles.player} ${player.isConnected ? '' : styles.offline} ${
						guessedPlayerIds.includes(player.id) ? styles.guessed : ''
					}`}
				>
					<Image src={avatarImage} alt="" className={styles.avatar} />
					<div className={styles.info}>
						<span className={styles.name}>{player.displayName}</span>
						<span className={styles.badges}>
							{player.id === myPlayerId && <span className={styles.badge}>вы</span>}
							{player.id === hostId && <span className={styles.badge}>хост</span>}
							{player.id === drawerId && <span className={styles.badge}>рисует</span>}
							{guessedPlayerIds.includes(player.id) && <span>✓ угадано</span>}
							{!player.isConnected && <span>не в сети</span>}
						</span>
					</div>
					<span className={styles.score}>{player.score}</span>
					{renderActions?.(player)}
				</li>
			))}
		</ul>
	);
}
