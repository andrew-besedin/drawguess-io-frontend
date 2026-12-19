import type { Metadata } from 'next';
import { RegisterForm } from '@/features/register';
import { AuthLayout } from '@/shared/ui';

export const metadata: Metadata = {
	title: 'Регистрация — DrawGuess.io',
};

export function RegisterPage() {
	return (
		<AuthLayout>
			<RegisterForm />
		</AuthLayout>
	);
}
