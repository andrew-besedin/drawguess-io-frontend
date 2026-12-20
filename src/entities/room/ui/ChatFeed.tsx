'use client';

import { useLayoutEffect, useRef } from 'react';
import { useRoomStore } from '../model/room.store';
import type { FeedItem, PlayerLeaveReason, TurnEndReason } from '../model/types';
import styles from './ChatFeed.module.scss';

const STICK_TO_BOTTOM_PX = 40;

const LEAVE_TEXTS: Record<PlayerLeaveReason, (name: string) => string> = {
	LEFT: (name) => `${name} покидает комнату`,
	KICKED: (name) => `${name} исключили из комнаты`,
	DISCONNECTED: (name) => `Связь с игроком ${name} потеряна`,
};

const TURN_END_TEXTS: Record<TurnEndReason, string> = {
	ALL_GUESSED: 'Все угадали!',
	TIME_UP: 'Время вышло.',
	DRAWER_LEFT: 'Художник покинул игру.',
};

type SystemTone = 'info' | 'success' | 'warning';

function describeSystemItem(item: Exclude<FeedItem, { type: 'message' }>): {
	text: string;
	tone: SystemTone;
} {
	switch (item.type) {
		case 'player-joined':
			return { text: `${item.displayName} присоединяется к игре`, tone: 'info' };
		case 'player-left':
			return { text: LEAVE_TEXTS[item.reason](item.displayName), tone: 'info' };
		case 'host-changed':
			return { text: `Новый хост — ${item.displayName}`, tone: 'info' };
		case 'game-started':
			return { text: 'Игра началась!', tone: 'success' };
		case 'game-aborted':
			return { text: 'Игра прервана: осталось меньше двух игроков.', tone: 'warning' };
		case 'turn-choosing':
			return { text: `${item.drawerName} выбирает слово`, tone: 'info' };
		case 'player-guessed':
			return {
				text: `${item.displayName} угадывает слово! +${item.points}`,
				tone: 'success',
			};
		case 'close-guess':
			return { text: 'Почти угадали!', tone: 'warning' };
		default:
			return {
				text: item.word
					? `${TURN_END_TEXTS[item.reason]} Слово было: «${item.word}»`
					: TURN_END_TEXTS[item.reason],
				tone: 'info',
			};
	}
}

export function ChatFeed() {
	const feed = useRoomStore((store) => store.feed);
	const listRef = useRef<HTMLUListElement>(null);
	const isAtBottomRef = useRef(true);

	useLayoutEffect(() => {
		const list = listRef.current;

		if (list && isAtBottomRef.current) {
			list.scrollTop = list.scrollHeight;
		}
	}, [feed]);

	const handleScroll = () => {
		const list = listRef.current;

		if (list) {
			isAtBottomRef.current =
				list.scrollHeight - list.scrollTop - list.clientHeight < STICK_TO_BOTTOM_PX;
		}
	};

	return (
		<ul ref={listRef} className={styles.feed} onScroll={handleScroll} aria-live="polite">
			{feed.map((item) => {
				if (item.type === 'message') {
					return (
						<li key={item.id} className={styles.message}>
							<b>{item.displayName}:</b> {item.text}
						</li>
					);
				}

				const { text, tone } = describeSystemItem(item);

				return (
					<li key={item.id} className={`${styles.system} ${styles[tone]}`}>
						{text}
					</li>
				);
			})}
		</ul>
	);
}
