'use client';

import { ReactNode } from 'react';
import { RoomClosedReason, useRoomSession } from '@/entities/room';
import { withRedirect } from '@/shared/lib';
import { Button, Card, CardTitle, TextLink } from '@/shared/ui';
import styles from './RoomSession.module.scss';

const CLOSED_TITLES: Record<RoomClosedReason, string> = {
	'not-found': 'Комната не найдена',
	full: 'Свободных мест нет',
	kicked: 'Вас исключили',
	replaced: 'Игра открыта в другой вкладке',
	unauthorized: 'Сессия истекла',
	failed: 'Не удалось подключиться',
};

interface RoomSessionProps {
	code: string;
	children: ReactNode;
}

export function RoomSession({ code, children }: RoomSessionProps) {
	const { session, retry } = useRoomSession(code);

	if (session.status === 'connecting') {
		return (
			<Card role="status">
				<CardTitle>Подключаемся к комнате…</CardTitle>
			</Card>
		);
	}

	if (session.status === 'closed') {
		return (
			<Card>
				<CardTitle>{CLOSED_TITLES[session.reason]}</CardTitle>
				<p>{session.message}</p>
				{session.canRetry && (
					<Button onClick={retry}>
						{session.reason === 'replaced' ? 'Играть здесь' : 'Попробовать снова'}
					</Button>
				)}
				{session.reason === 'unauthorized' && (
					<TextLink href={withRedirect('/login', `/room/${code}`)}>Войти</TextLink>
				)}
				<TextLink href="/">На главную</TextLink>
			</Card>
		);
	}

	return (
		<div className={styles.room}>
			{session.isReconnecting && (
				<p className={styles.banner} role="status">
					Соединение потеряно — переподключаемся…
				</p>
			)}
			{children}
		</div>
	);
}
