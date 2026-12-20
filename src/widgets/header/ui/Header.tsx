'use client';

import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { useSession } from '@/entities/session';
import { LogoutButton } from '@/features/logout';
import { avatarImage } from '@/shared/assets';
import { withRedirect } from '@/shared/lib';
import { TextLink } from '@/shared/ui';
import styles from './Header.module.scss';

export function Header() {
	const { data } = useSession();
	const pathname = usePathname();
	const loginHref = withRedirect('/login', pathname === '/' ? null : pathname);
	const leaderboardLink = <TextLink href="/leaderboard">Рейтинг</TextLink>;

	if (!data) {
		return <header className={styles.header}>{leaderboardLink}</header>;
	}

	if (data.status === 'user' || data.status === 'guest') {
		return (
			<header className={styles.header}>
				{leaderboardLink}
				<div className={styles.profile}>
					<Image src={avatarImage} alt="" className={styles.avatar} />
					{data.status === 'user' ? (
						<TextLink
							href={`/users/${encodeURIComponent(data.displayName)}`}
							className={styles.name}
						>
							{data.displayName}
						</TextLink>
					) : (
						<>
							<span className={styles.name}>{data.displayName}</span>
							<span className={styles.note}>(гость)</span>
						</>
					)}
				</div>
				{data.status === 'user' ? (
					<LogoutButton />
				) : (
					<TextLink href={loginHref}>Войти</TextLink>
				)}
			</header>
		);
	}

	return (
		<header className={styles.header}>
			{leaderboardLink}
			<TextLink href={loginHref}>Войти</TextLink>
		</header>
	);
}
