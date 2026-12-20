import type { Metadata } from 'next';
import { ChooseNameForm } from '@/features/google-auth';
import { CenteredLayout } from '@/shared/ui';

export const metadata: Metadata = {
	title: 'Выбор имени — DrawGuess.io',
};

interface ChooseNamePageProps {
	searchParams: Promise<{ suggestedName?: string | string[] }>;
}

export async function ChooseNamePage({ searchParams }: ChooseNamePageProps) {
	const { suggestedName } = await searchParams;

	return (
		<CenteredLayout title="Выбор имени">
			<ChooseNameForm
				suggestedName={typeof suggestedName === 'string' ? suggestedName : ''}
			/>
		</CenteredLayout>
	);
}
