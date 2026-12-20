'use client';

import { useSession } from '@/entities/session';
import { CreateRoomButton } from '@/features/create-room';
import { GuestLoginForm } from '@/features/guest-login';
import { JoinRoomForm } from '@/features/join-room';
import { Button, Card, CardTitle, Divider, FormFooter, TextLink } from '@/shared/ui';
import { GuestName } from './GuestName';
import styles from './HomePage.module.scss';

export function HomeActions() {
	const { data, isFetching, refetch } = useSession();

	if (!data) {
		return (
			<Card role="status">
				<CardTitle>Загрузка…</CardTitle>
			</Card>
		);
	}

	switch (data.status) {
		case 'unavailable':
			return (
				<Card>
					<CardTitle>Не удалось загрузить</CardTitle>
					<p role="alert">{data.message}</p>
					<Button onClick={() => refetch()} disabled={isFetching}>
						{isFetching ? 'Повторяем…' : 'Повторить'}
					</Button>
				</Card>
			);
		case 'anonymous':
			return (
				<div className={styles.actions}>
					<p className={styles.prompt}>Как тебя зовут?</p>
					<GuestLoginForm />
					<FormFooter>
						Есть аккаунт? <TextLink href="/login">Войти</TextLink> ·{' '}
						<TextLink href="/register">Зарегистрироваться</TextLink>
					</FormFooter>
				</div>
			);
		default:
			return (
				<div className={styles.actions}>
					{data.status === 'guest' && (
						<>
							<GuestName displayName={data.displayName} />
							<Divider>и</Divider>
						</>
					)}
					<CreateRoomButton />
					<Divider>или</Divider>
					<JoinRoomForm />
				</div>
			);
	}
}
