import type { Metadata } from 'next';
import { RegisterForm } from '@/features/register';
import { CenteredLayout } from '@/shared/ui';

export const metadata: Metadata = {
	title: 'Регистрация — DrawGuess.io',
};

export function RegisterPage() {
	return (
		<CenteredLayout>
			<RegisterForm />
		</CenteredLayout>
	);
}
