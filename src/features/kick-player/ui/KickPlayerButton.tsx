'use client';

import { useState } from 'react';
import { RoomPlayer, useRoomStore } from '@/entities/room';
import { useKickPlayer } from '../controller/kick-player.controller';
import styles from './KickPlayerButton.module.scss';

export function KickPlayerButton({ player }: { player: RoomPlayer }) {
	const isHost = useRoomStore((store) => store.room?.hostId === store.room?.myPlayerId);
	const myPlayerId = useRoomStore((store) => store.room?.myPlayerId);
	const [isConfirming, setIsConfirming] = useState(false);
	const { mutate, isPending, data } = useKickPlayer();

	if (!isHost || player.id === myPlayerId) {
		return null;
	}

	if (isConfirming) {
		return (
			<span className={styles.confirm}>
				<button
					type="button"
					className={styles.danger}
					onClick={() => mutate(player.id, { onSettled: () => setIsConfirming(false) })}
					disabled={isPending}
				>
					Исключить
				</button>
				<button
					type="button"
					className={styles.cancel}
					onClick={() => setIsConfirming(false)}
					disabled={isPending}
				>
					Отмена
				</button>
			</span>
		);
	}

	return (
		<button
			type="button"
			className={styles.button}
			onClick={() => setIsConfirming(true)}
			aria-label={`Исключить ${player.displayName}`}
			title={data?.status === 'error' ? data.message : 'Исключить'}
		>
			×
		</button>
	);
}
