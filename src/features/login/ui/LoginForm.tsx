'use client';

import { useRouter } from 'next/navigation';
import { ChangeEvent, SubmitEvent, useState } from 'react';
import { Button, Form, FormError, FormFooter, Input, TextLink } from '@/shared/ui';
import { useLogin } from '../controller/login.controller';
import type { LoginField, LoginForm as LoginFormValues } from '../model/login-form';

const INITIAL_FORM: LoginFormValues = { email: '', password: '' };

export function LoginForm({ redirectTo }: { redirectTo: string | null }) {
	const router = useRouter();
	const [form, setForm] = useState(INITIAL_FORM);
	const { mutate, isPending, data } = useLogin();

	const isBusy = isPending || data?.status === 'success';
	const error = data?.status === 'error' ? data : null;

	const handleChange = (field: LoginField) => (event: ChangeEvent<HTMLInputElement>) =>
		setForm((prev) => ({ ...prev, [field]: event.target.value }));

	const handleSubmit = (event: SubmitEvent<HTMLFormElement>) => {
		event.preventDefault();
		mutate(form, {
			onSuccess: (result) => {
				if (result.status === 'success') {
					router.replace(redirectTo ?? '/');
				}
			},
		});
	};

	return (
		<Form onSubmit={handleSubmit}>
			<Input
				label="Почта"
				placeholder="Почта"
				type="email"
				autoComplete="email"
				value={form.email}
				onChange={handleChange('email')}
				error={error?.fieldErrors.email}
				disabled={isBusy}
			/>
			<Input
				label="Пароль"
				placeholder="Пароль"
				type="password"
				autoComplete="current-password"
				value={form.password}
				onChange={handleChange('password')}
				error={error?.fieldErrors.password}
				disabled={isBusy}
			/>
			<FormError>{error?.formError}</FormError>
			{error?.canResendVerification && (
				<FormFooter>
					<TextLink href="/resend-verification">Отправить письмо ещё раз</TextLink>
				</FormFooter>
			)}
			<Button type="submit" disabled={isBusy}>
				{isBusy ? 'Входим…' : 'Войти'}
			</Button>
			<FormFooter>
				<TextLink href="/forgot-password">Забыли пароль?</TextLink>
			</FormFooter>
			<FormFooter>
				Нет аккаунта? <TextLink href="/register">Зарегистрироваться</TextLink>
			</FormFooter>
		</Form>
	);
}
