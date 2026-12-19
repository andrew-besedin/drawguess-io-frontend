'use client';

import { Button, ButtonLink, Card, CardTitle, TextLink } from '@/shared/ui';
import { useVerifyEmail } from '../controller/verify-email.controller';

export function VerifyEmailStatus({ token }: { token: string | null }) {
	const { data, isFetching, refetch } = useVerifyEmail(token);

	if (!data) {
		return (
			<Card role="status">
				<CardTitle>Подтверждаем почту…</CardTitle>
			</Card>
		);
	}

	switch (data.status) {
		case 'verified':
			return (
				<Card>
					<CardTitle>Почта подтверждена!</CardTitle>
					<p>Теперь можно войти в аккаунт.</p>
					<ButtonLink href="/login">Войти</ButtonLink>
				</Card>
			);
		case 'invalid-link':
			return (
				<Card>
					<CardTitle>Не удалось подтвердить почту</CardTitle>
					<p>{data.message}</p>
					<ButtonLink href="/login">Войти</ButtonLink>
					<TextLink href="/resend-verification">Отправить письмо ещё раз</TextLink>
				</Card>
			);
		default:
			return (
				<Card>
					<CardTitle>Не удалось подтвердить почту</CardTitle>
					<p role="alert">{data.message}</p>
					<Button onClick={() => refetch()} disabled={isFetching}>
						{isFetching ? 'Повторяем…' : 'Повторить'}
					</Button>
				</Card>
			);
	}
}
