import type { Metadata } from 'next';
import { ReactNode } from 'react';
import { QueryProvider } from '../providers';
import { mainFont } from '../styles/fonts';
import '../styles/globals.scss';

export const metadata: Metadata = {
	title: 'DrawGuess.io',
	description: 'Игра в «Крокодил» с рисованием',
};

export function RootLayout({ children }: { children: ReactNode }) {
	return (
		<html lang="ru" className={mainFont.variable}>
			<body>
				<QueryProvider>{children}</QueryProvider>
			</body>
		</html>
	);
}
