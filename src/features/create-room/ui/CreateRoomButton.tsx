'use client';

import { useRouter } from 'next/navigation';
import { Button, FormError } from '@/shared/ui';
import { useCreateRoom } from '../controller/create-room.controller';

export function CreateRoomButton() {
	const router = useRouter();
	const { mutate, isPending, data } = useCreateRoom();

	const isBusy = isPending || data?.status === 'created';

	const handleClick = () =>
		mutate(undefined, {
			onSuccess: (result) => {
				if (result.status === 'created') {
					router.push(`/room/${result.code}`);
				}
			},
		});

	return (
		<>
			<Button onClick={handleClick} disabled={isBusy}>
				{isBusy ? 'Создаём комнату…' : 'Создать комнату'}
			</Button>
			<FormError>{data?.status === 'error' ? data.message : null}</FormError>
		</>
	);
}
