'use client';

import { ChangeEvent, SubmitEvent, useState } from 'react';
import { Button, ButtonLink, Card, CardTitle, Form, FormError, Input } from '@/shared/ui';
import { useConfirmPasswordReset } from '../controller/confirm-password-reset.controller';
import type {
	ResetPasswordField,
	ResetPasswordForm as ResetPasswordFormValues,
} from '../model/reset-password-form';

const INITIAL_FORM: ResetPasswordFormValues = { password: '', passwordRepeat: '' };

export function ResetPasswordForm({ token }: { token: string | null }) {
	const [form, setForm] = useState(INITIAL_FORM);
	const { mutate, isPending, data } = useConfirmPasswordReset(token);

	const handleChange = (field: ResetPasswordField) => (event: ChangeEvent<HTMLInputElement>) =>
		setForm((prev) => ({ ...prev, [field]: event.target.value }));

	const handleSubmit = (event: SubmitEvent<HTMLFormElement>) => {
		event.preventDefault();
		mutate(form);
	};

	if (data?.status === 'success') {
		return (
			<Card>
				<CardTitle>Пароль изменён</CardTitle>
				<p>Теперь войдите в аккаунт с новым паролем.</p>
				<ButtonLink href="/login">Войти</ButtonLink>
			</Card>
		);
	}

	if (data?.status === 'invalid-link') {
		return (
			<Card>
				<CardTitle>Ссылка недействительна</CardTitle>
				<p>Ссылка устарела или уже использована. Запросите новую — она действует 1 час.</p>
				<ButtonLink href="/forgot-password">Запросить новую ссылку</ButtonLink>
			</Card>
		);
	}

	const error = data?.status === 'error' ? data : null;

	return (
		<Form onSubmit={handleSubmit}>
			<Input
				label="Новый пароль"
				placeholder="Новый пароль"
				type="password"
				autoComplete="new-password"
				value={form.password}
				onChange={handleChange('password')}
				error={error?.fieldErrors.password}
				disabled={isPending}
			/>
			<Input
				label="Повторите пароль"
				placeholder="Повторите пароль"
				type="password"
				autoComplete="new-password"
				value={form.passwordRepeat}
				onChange={handleChange('passwordRepeat')}
				error={error?.fieldErrors.passwordRepeat}
				disabled={isPending}
			/>
			<FormError>{error?.formError}</FormError>
			<Button type="submit" disabled={isPending}>
				{isPending ? 'Сохраняем…' : 'Сохранить пароль'}
			</Button>
		</Form>
	);
}
