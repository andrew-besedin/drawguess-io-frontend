import type { Metadata } from 'next';
import { ReactNode } from 'react';
import { QueryProvider } from '../providers';
import '../styles/globals.scss';

export const metadata: Metadata = {
	title: 'DrawGuess',
	description: 'Игра в «Крокодил» с рисованием',
};

export function RootLayout({ children }: { children: ReactNode }) {
	return (
		<html lang="ru">
			<body>
				<QueryProvider>{children}</QueryProvider>
			</body>
		</html>
	);
}
