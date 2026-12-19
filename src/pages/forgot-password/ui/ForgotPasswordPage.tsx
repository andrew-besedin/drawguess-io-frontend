import type { Metadata } from 'next';
import { ForgotPasswordForm } from '@/features/password-reset';
import { AuthLayout } from '@/shared/ui';

export const metadata: Metadata = {
	title: 'Восстановление пароля — DrawGuess.io',
};

export function ForgotPasswordPage() {
	return (
		<AuthLayout title="Восстановление пароля">
			<ForgotPasswordForm />
		</AuthLayout>
	);
}
