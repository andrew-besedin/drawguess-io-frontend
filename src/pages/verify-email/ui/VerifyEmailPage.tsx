import type { Metadata } from 'next';
import { VerifyEmailStatus } from '@/features/verify-email';
import { Logo } from '@/shared/ui';
import styles from './VerifyEmailPage.module.scss';

export const metadata: Metadata = {
	title: 'Подтверждение почты — DrawGuess.io',
};

interface VerifyEmailPageProps {
	searchParams: Promise<{ token?: string | string[] }>;
}

export async function VerifyEmailPage({ searchParams }: VerifyEmailPageProps) {
	const { token } = await searchParams;

	return (
		<main className={styles.page}>
			<Logo />
			<VerifyEmailStatus token={typeof token === 'string' ? token : null} />
		</main>
	);
}
