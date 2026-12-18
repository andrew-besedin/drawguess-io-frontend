import type { Metadata } from 'next';
import { RegisterForm } from '@/features/register';
import { Logo } from '@/shared/ui';
import styles from './RegisterPage.module.scss';

export const metadata: Metadata = {
	title: 'Регистрация — DrawGuess.io',
};

export function RegisterPage() {
	return (
		<main className={styles.page}>
			<Logo />
			<RegisterForm />
		</main>
	);
}
