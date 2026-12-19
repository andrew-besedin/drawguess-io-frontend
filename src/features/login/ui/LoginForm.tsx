'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { ChangeEvent, SubmitEvent, useState } from 'react';
import { Button, Input } from '@/shared/ui';
import { useLogin } from '../controller/login.controller';
import type { LoginField, LoginForm as LoginFormValues } from '../model/login-form';
import styles from './LoginForm.module.scss';

const INITIAL_FORM: LoginFormValues = { email: '', password: '' };

export function LoginForm() {
	const router = useRouter();
	const [form, setForm] = useState(INITIAL_FORM);
	const { mutate, isPending, data } = useLogin();

	const isBusy = isPending || data?.status === 'success';
	const fieldErrors = data?.status === 'error' ? data.fieldErrors : {};
	const formError = data?.status === 'error' ? data.formError : null;

	const handleChange = (field: LoginField) => (event: ChangeEvent<HTMLInputElement>) =>
		setForm((prev) => ({ ...prev, [field]: event.target.value }));

	const handleSubmit = (event: SubmitEvent<HTMLFormElement>) => {
		event.preventDefault();
		mutate(form, {
			onSuccess: (result) => {
				if (result.status === 'success') {
					router.replace('/');
				}
			},
		});
	};

	return (
		<form className={styles.form} onSubmit={handleSubmit} noValidate>
			<Input
				label="Почта"
				placeholder="Почта"
				type="email"
				autoComplete="email"
				value={form.email}
				onChange={handleChange('email')}
				error={fieldErrors.email}
				disabled={isBusy}
			/>
			<Input
				label="Пароль"
				placeholder="Пароль"
				type="password"
				autoComplete="current-password"
				value={form.password}
				onChange={handleChange('password')}
				error={fieldErrors.password}
				disabled={isBusy}
			/>
			{formError && (
				<p className={styles.formError} role="alert">
					{formError}
				</p>
			)}
			<Button type="submit" disabled={isBusy}>
				{isBusy ? 'Входим…' : 'Войти'}
			</Button>
			<p className={styles.footer}>
				Нет аккаунта?{' '}
				<Link href="/register" className={styles.link}>
					Зарегистрироваться
				</Link>
			</p>
		</form>
	);
}
