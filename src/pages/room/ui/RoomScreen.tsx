'use client';

import { useSession } from '@/entities/session';
import { GuestLoginForm } from '@/features/guest-login';
import { RoomSession } from '@/widgets/room';
import { withRedirect } from '@/shared/lib';
import { Button, Card, CardTitle, FormFooter, TextLink } from '@/shared/ui';
import { RoomContent } from './RoomContent';

export function RoomScreen({ code }: { code: string }) {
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
				<Card>
					<CardTitle>Вас пригласили в игру</CardTitle>
					<p>Как тебя зовут?</p>
					<GuestLoginForm />
					<FormFooter>
						Есть аккаунт?{' '}
						<TextLink href={withRedirect('/login', `/room/${code}`)}>Войти</TextLink> ·{' '}
						<TextLink href="/register">Зарегистрироваться</TextLink>
					</FormFooter>
				</Card>
			);
		default:
			return (
				<RoomSession key={data.id} code={code}>
					<RoomContent />
				</RoomSession>
			);
	}
}
