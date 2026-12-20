'use client';

import { SubmitEvent, useState } from 'react';
import { useRoomStore } from '@/entities/room';
import { FormError } from '@/shared/ui';
import { useSendChat } from '../controller/send-chat.controller';
import styles from './ChatInput.module.scss';

type ChatLock = 'drawer' | 'guessed' | null;

const PLACEHOLDERS: Record<Exclude<ChatLock, null>, string> = {
	drawer: 'Вы рисуете — чат недоступен',
	guessed: 'Слово угадано! Ждите следующего хода',
};

export function ChatInput() {
	const lock = useRoomStore((store): ChatLock => {
		const { room } = store;

		if (room?.state !== 'DRAWING' || !room.turn) {
			return null;
		}

		if (room.turn.drawerId === room.myPlayerId) {
			return 'drawer';
		}

		return room.turn.guessedPlayerIds.includes(room.myPlayerId) ? 'guessed' : null;
	});
	const [text, setText] = useState('');
	const { mutate, isPending, data } = useSendChat();

	const handleSubmit = (event: SubmitEvent<HTMLFormElement>) => {
		event.preventDefault();
		mutate(text, {
			onSuccess: (result) => {
				if (result.status === 'sent') {
					setText('');
				}
			},
		});
	};

	return (
		<form className={styles.form} onSubmit={handleSubmit}>
			<input
				className={styles.input}
				value={text}
				onChange={(event) => setText(event.target.value)}
				placeholder={lock ? PLACEHOLDERS[lock] : 'Ваша догадка…'}
				aria-label="Сообщение в чат"
				autoComplete="off"
				maxLength={100}
				disabled={lock !== null}
			/>
			<FormError>{data?.status === 'error' && !isPending ? data.message : null}</FormError>
		</form>
	);
}
