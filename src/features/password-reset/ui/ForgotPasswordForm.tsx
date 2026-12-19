'use client';

import { SubmitEvent, useState } from 'react';
import { Button, Card, CardTitle, Form, FormError, FormFooter, Input, TextLink } from '@/shared/ui';
import { useRequestPasswordReset } from '../controller/request-password-reset.controller';

export function ForgotPasswordForm() {
	const [email, setEmail] = useState('');
	const { mutate, isPending, data } = useRequestPasswordReset();

	const handleSubmit = (event: SubmitEvent<HTMLFormElement>) => {
		event.preventDefault();
		mutate(email);
	};

	if (data?.status === 'sent') {
		return (
			<Card>
				<CardTitle>Проверьте почту</CardTitle>
				<p>
					Если аккаунт с почтой <b>{data.email}</b> существует, мы отправили на неё ссылку
					для сброса пароля. Ссылка действует 1 час.
				</p>
				<TextLink href="/login">Вернуться ко входу</TextLink>
			</Card>
		);
	}

	const error = data?.status === 'error' ? data : null;

	return (
		<Form onSubmit={handleSubmit}>
			<FormFooter>
				Введите почту от аккаунта, и мы пришлём ссылку для сброса пароля.
			</FormFooter>
			<Input
				label="Почта"
				placeholder="Почта"
				type="email"
				autoComplete="email"
				value={email}
				onChange={(event) => setEmail(event.target.value)}
				error={error?.emailError ?? undefined}
				disabled={isPending}
			/>
			<FormError>{error?.formError}</FormError>
			<Button type="submit" disabled={isPending}>
				{isPending ? 'Отправляем…' : 'Отправить ссылку'}
			</Button>
			<FormFooter>
				<TextLink href="/login">Вернуться ко входу</TextLink>
			</FormFooter>
		</Form>
	);
}
