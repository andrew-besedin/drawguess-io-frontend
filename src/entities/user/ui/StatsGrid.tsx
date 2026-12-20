import type { PlayerStats } from '../model/types';
import styles from './StatsGrid.module.scss';

interface StatsGridProps {
	stats: PlayerStats;
	winRate: number;
}

export function StatsGrid({ stats, winRate }: StatsGridProps) {
	const items = [
		{ label: 'Игр сыграно', value: stats.gamesPlayed },
		{ label: `Побед (${winRate}%)`, value: stats.wins },
		{ label: 'Очков всего', value: stats.totalScore },
		{ label: 'Слов угадано', value: stats.wordsGuessed },
		{ label: 'Рисунков', value: stats.wordsDrawn },
	];

	return (
		<dl className={styles.grid}>
			{items.map((item) => (
				<div key={item.label} className={styles.item}>
					<dt className={styles.label}>{item.label}</dt>
					<dd className={styles.value}>{item.value}</dd>
				</div>
			))}
		</dl>
	);
}
