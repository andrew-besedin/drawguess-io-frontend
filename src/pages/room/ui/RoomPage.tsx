import type { Metadata } from 'next';
import { Header } from '@/widgets/header';
import { BackLink } from '@/shared/ui';
import { RoomScreen } from './RoomScreen';
import styles from './RoomPage.module.scss';

export const metadata: Metadata = {
	title: 'Комната — DrawGuess.io',
};

interface RoomPageProps {
	params: Promise<{ code: string }>;
}

export async function RoomPage({ params }: RoomPageProps) {
	const { code } = await params;

	return (
		<>
			<div className={styles.top}>
				<BackLink href="/" label="Выйти из комнаты" />
				<Header />
			</div>
			<main className={styles.page}>
				<RoomScreen code={code.toUpperCase()} />
			</main>
		</>
	);
}
