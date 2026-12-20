import type { Metadata } from 'next';
import { VerifyEmailStatus } from '@/features/verify-email';
import { CenteredLayout } from '@/shared/ui';

export const metadata: Metadata = {
	title: 'Подтверждение почты — DrawGuess.io',
};

interface VerifyEmailPageProps {
	searchParams: Promise<{ token?: string | string[] }>;
}

export async function VerifyEmailPage({ searchParams }: VerifyEmailPageProps) {
	const { token } = await searchParams;

	return (
		<CenteredLayout>
			<VerifyEmailStatus token={typeof token === 'string' ? token : null} />
		</CenteredLayout>
	);
}
