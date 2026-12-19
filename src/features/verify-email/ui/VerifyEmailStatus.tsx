'use client';

import { Button, ButtonLink, Card } from '@/shared/ui';
import { useVerifyEmail } from '../controller/verify-email.controller';
import styles from './VerifyEmailStatus.module.scss';

export function VerifyEmailStatus({ token }: { token: string | null }) {
	const { data, isFetching, refetch } = useVerifyEmail(token);

	if (!data) {
		return (
			<Card role="status">
				<p className={styles.title}>Подтверждаем почту…</p>
			</Card>
		);
	}

	switch (data.status) {
		case 'verified':
			return (
				<Card>
					<p className={styles.title}>Почта подтверждена!</p>
					<p>Теперь можно войти в аккаунт.</p>
					<ButtonLink href="/login">Войти</ButtonLink>
				</Card>
			);
		case 'invalid-link':
			return (
				<Card>
					<p className={styles.title}>Не удалось подтвердить почту</p>
					<p>{data.message}</p>
					<ButtonLink href="/login">Войти</ButtonLink>
				</Card>
			);
		default:
			return (
				<Card>
					<p className={styles.title}>Не удалось подтвердить почту</p>
					<p role="alert">{data.message}</p>
					<Button onClick={() => refetch()} disabled={isFetching}>
						{isFetching ? 'Повторяем…' : 'Повторить'}
					</Button>
				</Card>
			);
	}
}
