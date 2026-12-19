import { ReactNode } from 'react';
import { Logo } from '../logo/Logo';
import styles from './AuthLayout.module.scss';

interface AuthLayoutProps {
	title?: string;
	children: ReactNode;
}

export function AuthLayout({ title, children }: AuthLayoutProps) {
	return (
		<main className={styles.page}>
			<Logo />
			{title && <h2 className={styles.title}>{title}</h2>}
			{children}
		</main>
	);
}
