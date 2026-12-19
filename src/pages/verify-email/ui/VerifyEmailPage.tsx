import type { Metadata } from 'next';
import { VerifyEmailStatus } from '@/features/verify-email';
import { AuthLayout } from '@/shared/ui';

export const metadata: Metadata = {
	title: 'Подтверждение почты — DrawGuess.io',
};

interface VerifyEmailPageProps {
	searchParams: Promise<{ token?: string | string[] }>;
}

export async function VerifyEmailPage({ searchParams }: VerifyEmailPageProps) {
	const { token } = await searchParams;

	return (
		<AuthLayout>
			<VerifyEmailStatus token={typeof token === 'string' ? token : null} />
		</AuthLayout>
	);
}
