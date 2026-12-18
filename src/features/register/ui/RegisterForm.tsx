'use client';

import Link from 'next/link';
import { ChangeEvent, FormEvent, useState } from 'react';
import { Button, Input } from '@/shared/ui';
import { useRegister } from '../controller/register.controller';
import type { RegisterField, RegisterForm as RegisterFormValues } from '../model/register-form';
import styles from './RegisterForm.module.scss';

const INITIAL_FORM: RegisterFormValues = { email: '', displayName: '', password: '' };

export function RegisterForm() {
	const [form, setForm] = useState(INITIAL_FORM);
	const { mutate, isPending, data } = useRegister();

	const handleChange = (field: RegisterField) => (event: ChangeEvent<HTMLInputElement>) =>
		setForm((prev) => ({ ...prev, [field]: event.target.value }));

	const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
		event.preventDefault();
		mutate(form);
	};

	if (data?.status === 'success') {
		return (
			<div className={styles.success}>
				<p className={styles.successTitle}>Почти готово!</p>
				<p>
					Мы отправили письмо на <b>{data.email}</b>. Перейдите по ссылке из письма, чтобы
					подтвердить почту, а затем войдите в аккаунт.
				</p>
				<Link href="/login" className={styles.link}>
					Перейти ко входу
				</Link>
			</div>
		);
	}

	const fieldErrors = data?.status === 'error' ? data.fieldErrors : {};
	const formError = data?.status === 'error' ? data.formError : null;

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
			{formError && (
				<p className={styles.formError} role="alert">
					{formError}
				</p>
			)}
			<Button type="submit" disabled={isPending}>
				{isPending ? 'Регистрация…' : 'Зарегистрироваться'}
			</Button>
			<p className={styles.footer}>
				Уже есть аккаунт?{' '}
				<Link href="/login" className={styles.link}>
					Войти
				</Link>
			</p>
		</form>
	);
}
