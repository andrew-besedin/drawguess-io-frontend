import type { Metadata } from 'next';
import { Header } from '@/widgets/header';
import { BackLink } from '@/shared/ui';
import styles from './ProfilePage.module.scss';
import { ProfileView } from './ProfileView';

interface ProfilePageProps {
	params: Promise<{ name: string }>;
}

function decodeName(raw: string) {
	try {
		return decodeURIComponent(raw);
	} catch {
		return raw;
	}
}

export async function generateMetadata({ params }: ProfilePageProps): Promise<Metadata> {
	const { name } = await params;

	return { title: `${decodeName(name)} — DrawGuess.io` };
}

export async function ProfilePage({ params }: ProfilePageProps) {
	const { name } = await params;

	return (
		<>
			<div className={styles.top}>
				<BackLink href="/" label="На главную" />
				<Header />
			</div>
			<main className={styles.page}>
				<ProfileView name={decodeName(name)} />
			</main>
		</>
	);
}
