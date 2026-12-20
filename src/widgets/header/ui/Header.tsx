'use client';

import Image from 'next/image';
import { useSession } from '@/entities/session';
import { LogoutButton } from '@/features/logout';
import { avatarImage } from '@/shared/assets';
import { TextLink } from '@/shared/ui';
import styles from './Header.module.scss';

export function Header() {
	const { data } = useSession();

	if (!data) {
		return <header className={styles.header} />;
	}

	if (data.status === 'user' || data.status === 'guest') {
		return (
			<header className={styles.header}>
				<div className={styles.profile}>
					<Image src={avatarImage} alt="" className={styles.avatar} />
					<span className={styles.name}>{data.displayName}</span>
					{data.status === 'guest' && <span className={styles.note}>(гость)</span>}
				</div>
				{data.status === 'user' ? (
					<LogoutButton />
				) : (
					<TextLink href="/login">Войти</TextLink>
				)}
			</header>
		);
	}

	return (
		<header className={styles.header}>
			<TextLink href="/login">Войти</TextLink>
		</header>
	);
}
