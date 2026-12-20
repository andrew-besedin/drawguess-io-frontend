'use client';

import { SubmitEvent, useState } from 'react';
import { Button, Form, FormError, Input } from '@/shared/ui';
import { useGuestLogin } from '../controller/guest-login.controller';

interface GuestLoginFormProps {
	initialDisplayName?: string;
	submitLabel?: string;
	pendingLabel?: string;
	onSuccess?: () => void;
}

export function GuestLoginForm({
	initialDisplayName = '',
	submitLabel = 'Играть как гость',
	pendingLabel = 'Входим…',
	onSuccess,
}: GuestLoginFormProps) {
	const [displayName, setDisplayName] = useState(initialDisplayName);
	const { mutate, isPending, data } = useGuestLogin();

	const error = data?.status === 'error' ? data : null;

	const handleSubmit = (event: SubmitEvent<HTMLFormElement>) => {
		event.preventDefault();
		mutate(displayName, {
			onSuccess: (result) => {
				if (result.status === 'success') {
					onSuccess?.();
				}
			},
		});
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
				{isPending ? pendingLabel : submitLabel}
			</Button>
		</Form>
	);
}
