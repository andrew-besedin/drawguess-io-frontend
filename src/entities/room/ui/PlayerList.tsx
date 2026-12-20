import Image from 'next/image';
import { ReactNode } from 'react';
import { avatarImage } from '@/shared/assets';
import type { RoomPlayer } from '../model/types';
import styles from './PlayerList.module.scss';

interface PlayerListProps {
	players: RoomPlayer[];
	hostId: string;
	myPlayerId: string;
	renderActions?: (player: RoomPlayer) => ReactNode;
}

export function PlayerList({ players, hostId, myPlayerId, renderActions }: PlayerListProps) {
	return (
		<ul className={styles.list}>
			{players.map((player) => (
				<li
					key={player.id}
					className={`${styles.player} ${player.isConnected ? '' : styles.offline}`}
				>
					<Image src={avatarImage} alt="" className={styles.avatar} />
					<div className={styles.info}>
						<span className={styles.name}>{player.displayName}</span>
						<span className={styles.badges}>
							{player.id === myPlayerId && <span className={styles.badge}>вы</span>}
							{player.id === hostId && <span className={styles.badge}>хост</span>}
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
