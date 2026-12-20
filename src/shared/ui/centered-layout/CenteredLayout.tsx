import { ReactNode } from 'react';
import { Logo } from '../logo/Logo';
import styles from './CenteredLayout.module.scss';

interface CenteredLayoutProps {
	title?: string;
	children: ReactNode;
}

export function CenteredLayout({ title, children }: CenteredLayoutProps) {
	return (
		<main className={styles.page}>
			<Logo />
			{title && <h2 className={styles.title}>{title}</h2>}
			{children}
		</main>
	);
}
