import type { Metadata } from 'next';
import { ResetPasswordForm } from '@/features/password-reset';
import { CenteredLayout } from '@/shared/ui';

export const metadata: Metadata = {
	title: 'Новый пароль — DrawGuess.io',
};

interface ResetPasswordPageProps {
	searchParams: Promise<{ token?: string | string[] }>;
}

export async function ResetPasswordPage({ searchParams }: ResetPasswordPageProps) {
	const { token } = await searchParams;

	return (
		<CenteredLayout title="Новый пароль">
			<ResetPasswordForm token={typeof token === 'string' ? token : null} />
		</CenteredLayout>
	);
}
