import type { Metadata } from 'next';
import { GoogleAuthError, GoogleSignInButton } from '@/features/google-auth';
import { LoginForm } from '@/features/login';
import { Logo } from '@/shared/ui';
import styles from './LoginPage.module.scss';

export const metadata: Metadata = {
	title: 'Вход — DrawGuess.io',
};

interface LoginPageProps {
	searchParams: Promise<{ error?: string | string[] }>;
}

export async function LoginPage({ searchParams }: LoginPageProps) {
	const { error } = await searchParams;

	return (
		<main className={styles.page}>
			<Logo />
			<GoogleAuthError code={typeof error === 'string' ? error : null} />
			<LoginForm />
			<div className={styles.alternatives}>
				<p className={styles.divider}>или</p>
				<GoogleSignInButton />
			</div>
		</main>
	);
}
