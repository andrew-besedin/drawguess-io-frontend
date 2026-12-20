'use client';

import { SubmitEvent, useState } from 'react';
import { Button, Form, FormError, Input } from '@/shared/ui';
import { useGuestLogin } from '../controller/guest-login.controller';

export function GuestLoginForm() {
	const [displayName, setDisplayName] = useState('');
	const { mutate, isPending, data } = useGuestLogin();

	const error = data?.status === 'error' ? data : null;

	const handleSubmit = (event: SubmitEvent<HTMLFormElement>) => {
		event.preventDefault();
		mutate(displayName);
	};

	return (
		<Form onSubmit={handleSubmit}>
			<Input
				label="Ник"
				placeholder="Твой ник"
				autoComplete="nickname"
				value={displayName}
				onChange={(event) => setDisplayName(event.target.value)}
				error={error?.displayNameError ?? undefined}
				disabled={isPending}
			/>
			<FormError>{error?.formError}</FormError>
			<Button type="submit" disabled={isPending}>
				{isPending ? 'Входим…' : 'Играть как гость'}
			</Button>
		</Form>
	);
}
