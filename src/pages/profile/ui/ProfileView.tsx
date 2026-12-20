'use client';

import Image from 'next/image';
import { StatsGrid, useUserProfile } from '@/entities/user';
import { avatarImage } from '@/shared/assets';
import { Card, CardTitle, TextLink } from '@/shared/ui';
import styles from './ProfilePage.module.scss';

export function ProfileView({ name }: { name: string }) {
	const { data } = useUserProfile(name);

	if (!data) {
		return (
			<Card role="status">
				<CardTitle>Загрузка…</CardTitle>
			</Card>
		);
	}

	if (data.status === 'not-found') {
		return (
			<Card>
				<CardTitle>Игрок не найден</CardTitle>
				<p>Игрока «{name}» нет. Возможно, в имени опечатка.</p>
				<TextLink href="/leaderboard">К рейтингу</TextLink>
			</Card>
		);
	}

	if (data.status === 'error') {
		return (
			<Card>
				<CardTitle>Не удалось загрузить профиль</CardTitle>
				<p role="alert">{data.message}</p>
			</Card>
		);
	}

	return (
		<div className={styles.profile}>
			<Image src={avatarImage} alt="" className={styles.avatar} />
			<h1 className={styles.name}>{data.displayName}</h1>
			<p className={styles.since}>На сайте с {data.registeredAt}</p>
			<StatsGrid stats={data.stats} winRate={data.winRate} />
			<TextLink href="/leaderboard">Рейтинг игроков</TextLink>
		</div>
	);
}
