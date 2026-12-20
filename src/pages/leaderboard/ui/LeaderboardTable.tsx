'use client';

import Link from 'next/link';
import { LeaderboardSort, useLeaderboard } from '@/entities/user';
import { Card, CardTitle, TextLink } from '@/shared/ui';
import styles from './LeaderboardPage.module.scss';

const MEDALS: Record<number, string> = { 1: '🥇', 2: '🥈', 3: '🥉' };

const pageHref = (sort: LeaderboardSort, page: number) =>
	`/leaderboard?sort=${sort}&page=${page + 1}`;

interface LeaderboardTableProps {
	sort: LeaderboardSort;
	page: number;
}

export function LeaderboardTable({ sort, page }: LeaderboardTableProps) {
	const { data, isPlaceholderData } = useLeaderboard(sort, page);

	if (!data) {
		return (
			<Card role="status">
				<CardTitle>Загрузка…</CardTitle>
			</Card>
		);
	}

	if (data.status === 'error') {
		return (
			<Card>
				<CardTitle>Не удалось загрузить рейтинг</CardTitle>
				<p role="alert">{data.message}</p>
			</Card>
		);
	}

	if (data.rows.length === 0) {
		return (
			<Card>
				<p>
					{page === 0
						? 'Пока никто не сыграл ни одной игры.'
						: 'На этой странице никого нет.'}
				</p>
				{page > 0 && <TextLink href={pageHref(sort, 0)}>К началу рейтинга</TextLink>}
			</Card>
		);
	}

	return (
		<div className={`${styles.tableWrap} ${isPlaceholderData ? styles.stale : ''}`}>
			<table className={styles.table}>
				<thead>
					<tr>
						<th className={styles.place}>Место</th>
						<th>Игрок</th>
						<th className={sort === 'SCORE' ? styles.sorted : ''}>Очки</th>
						<th className={sort === 'WINS' ? styles.sorted : ''}>Победы</th>
						<th>Игры</th>
					</tr>
				</thead>
				<tbody>
					{data.rows.map((row) => (
						<tr key={row.displayName}>
							<td className={styles.place}>{MEDALS[row.place] ?? row.place}</td>
							<td className={styles.player}>
								<TextLink href={`/users/${encodeURIComponent(row.displayName)}`}>
									{row.displayName}
								</TextLink>
							</td>
							<td className={sort === 'SCORE' ? styles.sorted : ''}>
								{row.stats.totalScore}
							</td>
							<td className={sort === 'WINS' ? styles.sorted : ''}>
								{row.stats.wins}
							</td>
							<td>{row.stats.gamesPlayed}</td>
						</tr>
					))}
				</tbody>
			</table>
			<nav className={styles.pager} aria-label="Страницы рейтинга">
				{data.hasPrevious ? (
					<Link className={styles.pageLink} href={pageHref(sort, page - 1)}>
						← Назад
					</Link>
				) : (
					<span />
				)}
				<span className={styles.pageNumber}>Страница {page + 1}</span>
				{data.hasNext ? (
					<Link className={styles.pageLink} href={pageHref(sort, page + 1)}>
						Дальше →
					</Link>
				) : (
					<span />
				)}
			</nav>
		</div>
	);
}
