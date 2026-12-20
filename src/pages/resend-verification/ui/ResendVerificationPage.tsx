import type { Metadata } from 'next';
import { ResendVerificationForm } from '@/features/resend-verification';
import { CenteredLayout } from '@/shared/ui';

export const metadata: Metadata = {
	title: 'Повторное подтверждение почты — DrawGuess.io',
};

export function ResendVerificationPage() {
	return (
		<CenteredLayout title="Повторное подтверждение почты">
			<ResendVerificationForm />
		</CenteredLayout>
	);
}
