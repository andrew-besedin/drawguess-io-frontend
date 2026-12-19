'use client';

import { ChangeEvent, SubmitEvent, useState } from 'react';
import { Button, Card, CardTitle, Form, FormError, FormFooter, Input, TextLink } from '@/shared/ui';
import { useRegister } from '../controller/register.controller';
import type { RegisterField, RegisterForm as RegisterFormValues } from '../model/register-form';

const INITIAL_FORM: RegisterFormValues = { email: '', displayName: '', password: '' };

export function RegisterForm() {
	const [form, setForm] = useState(INITIAL_FORM);
	const { mutate, isPending, data } = useRegister();

	const handleChange = (field: RegisterField) => (event: ChangeEvent<HTMLInputElement>) =>
		setForm((prev) => ({ ...prev, [field]: event.target.value }));

	const handleSubmit = (event: SubmitEvent<HTMLFormElement>) => {
		event.preventDefault();
		mutate(form);
	};

	if (data?.status === 'success') {
		return (
			<Card>
				<CardTitle>Почти готово!</CardTitle>
				<p>
					Мы отправили письмо на <b>{data.email}</b>. Перейдите по ссылке из письма, чтобы
					подтвердить почту, а затем войдите в аккаунт.
				</p>
				<TextLink href="/login">Перейти ко входу</TextLink>
			</Card>
		);
	}

	const fieldErrors = data?.status === 'error' ? data.fieldErrors : {};
	const formError = data?.status === 'error' ? data.formError : null;

	return (
		<Form onSubmit={handleSubmit}>
			<Input
				label="Почта"
				placeholder="Почта"
				type="email"
				autoComplete="email"
				value={form.email}
				onChange={handleChange('email')}
				error={fieldErrors.email}
				disabled={isPending}
			/>
			<Input
				label="Ник"
				placeholder="Твой ник"
				autoComplete="nickname"
				value={form.displayName}
				onChange={handleChange('displayName')}
				error={fieldErrors.displayName}
				disabled={isPending}
			/>
			<Input
				label="Пароль"
				placeholder="Пароль"
				type="password"
				autoComplete="new-password"
				value={form.password}
				onChange={handleChange('password')}
				error={fieldErrors.password}
				disabled={isPending}
			/>
			<FormError>{formError}</FormError>
			<Button type="submit" disabled={isPending}>
				{isPending ? 'Регистрация…' : 'Зарегистрироваться'}
			</Button>
			<FormFooter>
				Уже есть аккаунт? <TextLink href="/login">Войти</TextLink>
			</FormFooter>
		</Form>
	);
}
