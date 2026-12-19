import type { Metadata } from 'next';
import { ResendVerificationForm } from '@/features/resend-verification';
import { AuthLayout } from '@/shared/ui';

export const metadata: Metadata = {
	title: 'Повторное подтверждение почты — DrawGuess.io',
};

export function ResendVerificationPage() {
	return (
		<AuthLayout title="Повторное подтверждение почты">
			<ResendVerificationForm />
		</AuthLayout>
	);
}
