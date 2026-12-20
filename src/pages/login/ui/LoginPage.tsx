import type { Metadata } from 'next';
import { GoogleAuthError, GoogleSignInButton } from '@/features/google-auth';
import { LoginForm } from '@/features/login';
import { getSafeRedirectPath } from '@/shared/lib';
import { CenteredLayout, Divider } from '@/shared/ui';
import styles from './LoginPage.module.scss';

export const metadata: Metadata = {
	title: 'Вход — DrawGuess.io',
};

interface LoginPageProps {
	searchParams: Promise<{ error?: string | string[]; next?: string | string[] }>;
}

export async function LoginPage({ searchParams }: LoginPageProps) {
	const { error, next } = await searchParams;

	return (
		<CenteredLayout>
			<GoogleAuthError code={typeof error === 'string' ? error : null} />
			<LoginForm redirectTo={getSafeRedirectPath(next)} />
			<div className={styles.alternatives}>
				<Divider>или</Divider>
				<GoogleSignInButton />
			</div>
		</CenteredLayout>
	);
}
