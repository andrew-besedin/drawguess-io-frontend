import type { Metadata } from 'next';
import { Header } from '@/widgets/header';
import { CenteredLayout } from '@/shared/ui';
import { HomeActions } from './HomeActions';

export const metadata: Metadata = {
	title: 'DrawGuess.io — рисуй и угадывай',
};

export function HomePage() {
	return (
		<>
			<Header />
			<CenteredLayout>
				<HomeActions />
			</CenteredLayout>
		</>
	);
}
