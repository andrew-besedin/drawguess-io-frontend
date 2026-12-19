'use client';

import { SubmitEvent, useState } from 'react';
import { Button, Card, CardTitle, Form, FormError, FormFooter, Input, TextLink } from '@/shared/ui';
import { useResendVerification } from '../controller/resend-verification.controller';

export function ResendVerificationForm() {
	const [email, setEmail] = useState('');
	const { mutate, isPending, data } = useResendVerification();

	const handleSubmit = (event: SubmitEvent<HTMLFormElement>) => {
		event.preventDefault();
		mutate(email);
	};

	if (data?.status === 'sent') {
		return (
			<Card>
				<CardTitle>Проверьте почту</CardTitle>
				<p>
					Если аккаунт с почтой <b>{data.email}</b> существует и ещё не подтверждён, мы
					отправили на неё новое письмо. Новое письмо можно запросить не чаще раза в
					минуту.
				</p>
				<TextLink href="/login">Перейти ко входу</TextLink>
			</Card>
		);
	}

	const error = data?.status === 'error' ? data : null;

	return (
		<Form onSubmit={handleSubmit}>
			<FormFooter>
				Введите почту, указанную при регистрации, и мы отправим новую ссылку.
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
				{isPending ? 'Отправляем…' : 'Отправить письмо'}
			</Button>
			<FormFooter>
				<TextLink href="/login">Вернуться ко входу</TextLink>
			</FormFooter>
		</Form>
	);
}
