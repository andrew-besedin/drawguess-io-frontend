import type { Metadata } from 'next';
import { ForgotPasswordForm } from '@/features/password-reset';
import { CenteredLayout } from '@/shared/ui';

export const metadata: Metadata = {
	title: 'Восстановление пароля — DrawGuess.io',
};

export function ForgotPasswordPage() {
	return (
		<CenteredLayout title="Восстановление пароля">
			<ForgotPasswordForm />
		</CenteredLayout>
	);
}
