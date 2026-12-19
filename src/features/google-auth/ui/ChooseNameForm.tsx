'use client';

import { useRouter } from 'next/navigation';
import { SubmitEvent, useState } from 'react';
import {
	Button,
	ButtonLink,
	Card,
	CardTitle,
	Form,
	FormError,
	FormFooter,
	Input,
} from '@/shared/ui';
import { useCompleteGoogleSignup } from '../controller/complete-google-signup.controller';
import { GoogleSignInButton } from './GoogleSignInButton';

export function ChooseNameForm({ suggestedName }: { suggestedName: string }) {
	const router = useRouter();
	const [displayName, setDisplayName] = useState(suggestedName);
	const { mutate, isPending, data } = useCompleteGoogleSignup();

	const isBusy = isPending || data?.status === 'success';

	const handleSubmit = (event: SubmitEvent<HTMLFormElement>) => {
		event.preventDefault();
		mutate(displayName, {
			onSuccess: (result) => {
				if (result.status === 'success') {
					router.replace('/');
				}
			},
		});
	};

	if (data?.status === 'expired') {
		return (
			<Card>
				<CardTitle>Время вышло</CardTitle>
				<p>На выбор имени даётся 10 минут. Начните вход через Google заново.</p>
				<GoogleSignInButton />
			</Card>
		);
	}

	if (data?.status === 'email-taken') {
		return (
			<Card>
				<CardTitle>Почта уже зарегистрирована</CardTitle>
				<p>Аккаунт с этой почтой уже существует. Войдите в него по почте и паролю.</p>
				<ButtonLink href="/login">Войти</ButtonLink>
			</Card>
		);
	}

	const error = data?.status === 'error' ? data : null;

	return (
		<Form onSubmit={handleSubmit}>
			<FormFooter>
				Почти готово! Выберите имя — его увидят другие игроки. Имя из Google не подошло или
				уже занято.
			</FormFooter>
			<Input
				label="Ник"
				placeholder="Твой ник"
				autoComplete="nickname"
				value={displayName}
				onChange={(event) => setDisplayName(event.target.value)}
				error={error?.displayNameError ?? undefined}
				disabled={isBusy}
			/>
			<FormError>{error?.formError}</FormError>
			<Button type="submit" disabled={isBusy}>
				{isBusy ? 'Сохраняем…' : 'Продолжить'}
			</Button>
		</Form>
	);
}
