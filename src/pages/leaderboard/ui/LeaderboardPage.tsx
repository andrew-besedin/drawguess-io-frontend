import type { Metadata } from 'next';
import Link from 'next/link';
import { Suspense } from 'react';
import { LeaderboardSort } from '@/entities/user';
import { Header } from '@/widgets/header';
import { BackLink, Card, CardTitle } from '@/shared/ui';
import styles from './LeaderboardPage.module.scss';
import { LeaderboardTable } from './LeaderboardTable';

export const metadata: Metadata = {
	title: 'Рейтинг — DrawGuess.io',
};

const TABS: { sort: LeaderboardSort; label: string }[] = [
	{ sort: 'SCORE', label: 'По очкам' },
	{ sort: 'WINS', label: 'По победам' },
];

interface LeaderboardPageProps {
	searchParams: Promise<{ sort?: string | string[]; page?: string | string[] }>;
}

export async function LeaderboardPage({ searchParams }: LeaderboardPageProps) {
	const params = await searchParams;
	const sort: LeaderboardSort = params.sort === 'WINS' ? 'WINS' : 'SCORE';
	const pageNumber = Number(typeof params.page === 'string' ? params.page : 1);
	const page = Number.isInteger(pageNumber) && pageNumber > 1 ? pageNumber - 1 : 0;

	return (
		<>
			<div className={styles.top}>
				<BackLink href="/" label="На главную" />
				<Header />
			</div>
			<main className={styles.page}>
				<h1 className={styles.title}>Рейтинг игроков</h1>
				<nav className={styles.tabs} aria-label="Сортировка">
					{TABS.map((tab) => (
						<Link
							key={tab.sort}
							href={`/leaderboard?sort=${tab.sort}`}
							className={`${styles.tab} ${tab.sort === sort ? styles.activeTab : ''}`}
							aria-current={tab.sort === sort ? 'page' : undefined}
						>
							{tab.label}
						</Link>
					))}
				</nav>
				<Suspense
					key={`${sort}-${page}`}
					fallback={
						<Card role="status">
							<CardTitle>Загрузка…</CardTitle>
						</Card>
					}
				>
					<LeaderboardTable sort={sort} page={page} />
				</Suspense>
			</main>
		</>
	);
}
