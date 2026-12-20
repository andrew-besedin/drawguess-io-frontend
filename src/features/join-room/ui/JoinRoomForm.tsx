'use client';

import { useRouter } from 'next/navigation';
import { SubmitEvent, useState } from 'react';
import { Button, Form, FormError, Input } from '@/shared/ui';
import { useJoinRoom } from '../controller/join-room.controller';

export function JoinRoomForm() {
	const router = useRouter();
	const [code, setCode] = useState('');
	const { mutate, isPending, data } = useJoinRoom();

	const isBusy = isPending || data?.status === 'found';
	const error = data?.status === 'error' ? data : null;

	const handleSubmit = (event: SubmitEvent<HTMLFormElement>) => {
		event.preventDefault();
		mutate(code, {
			onSuccess: (result) => {
				if (result.status === 'found') {
					router.push(`/room/${result.code}`);
				}
			},
		});
	};

	return (
		<Form onSubmit={handleSubmit}>
			<Input
				label="Код комнаты"
				placeholder="Код комнаты"
				autoComplete="off"
				autoCapitalize="characters"
				spellCheck={false}
				value={code}
				onChange={(event) => setCode(event.target.value)}
				error={error?.codeError ?? undefined}
				disabled={isBusy}
			/>
			<FormError>{error?.formError}</FormError>
			<Button type="submit" variant="secondary" disabled={isBusy}>
				{isBusy ? 'Ищем комнату…' : 'Присоединиться'}
			</Button>
		</Form>
	);
}
