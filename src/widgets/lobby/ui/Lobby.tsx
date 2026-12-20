'use client';

import { PlayerList, useRoomStore } from '@/entities/room';
import { InviteLink } from '@/features/invite-link';
import { KickPlayerButton } from '@/features/kick-player';
import { RoomSettingsPanel } from '@/features/room-settings';
import { StartGameButton } from '@/features/start-game';
import styles from './Lobby.module.scss';

export function Lobby() {
	const room = useRoomStore((store) => store.room);

	if (!room) {
		return null;
	}

	return (
		<div className={styles.lobby}>
			<div className={styles.column}>
				<InviteLink code={room.code} />
				<section className={styles.players}>
					<h3 className={styles.title}>
						Игроки {room.players.length}/{room.settings.maxPlayers}
					</h3>
					<PlayerList
						players={room.players}
						hostId={room.hostId}
						myPlayerId={room.myPlayerId}
						renderActions={(player) => <KickPlayerButton player={player} />}
					/>
				</section>
			</div>
			<div className={styles.column}>
				<RoomSettingsPanel />
				<StartGameButton />
			</div>
		</div>
	);
}
